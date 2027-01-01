// Opens a local page in headless Chrome or Edge, through the DevTools protocol and Node's own
// WebSocket. Shared by test_petition.js and test_us_letter.js. No dependencies.
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawn } = require("child_process");

function findBrowser() {
  const candidates = [process.env.CHROME_PATH,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium", "/usr/bin/chromium-browser",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"];
  return candidates.find((p) => p && fs.existsSync(p));
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const START_LIMIT = 90000; // ms for the browser to start; the first start on a new GitHub runner image took more than 20 s
const REPLY_LIMIT = 15000; // ms for the browser to answer one command
const BROWSER_LIMIT = 150000; // ms the browser may run in total; keep it below TEST_LIMIT
const TEST_LIMIT = 160000; // ms for one browser test; the three of them must fit in the job's 10 minutes

// A browser left running keeps Node alive, so a failed test would never end. That's why startup,
// each command and the whole browser run have a limit, and the browser is stopped after a failure too.
async function openBrowser(exe) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "dilekce-browser-"));
  const proc = spawn(exe, ["--headless=new", "--remote-debugging-port=0", "--user-data-dir=" + profile, "--no-first-run",
    "--no-default-browser-check", "--disable-extensions", "--disable-background-networking", "--disable-sync",
    // GitHub's Ubuntu 24.04 runners block Chrome's sandbox; the page under test is our own local file.
    ...(process.env.CI ? ["--no-sandbox"] : []), "about:blank"],
    { stdio: "ignore" });
  let gone = ""; // why the browser is no longer running
  const exited = new Promise((res) => {
    proc.once("exit", (code, signal) => { gone = gone || "the browser stopped (" + (signal || "exit code " + code) + ")"; res(); });
    proc.once("error", (e) => { gone = gone || "the browser couldn't start: " + e.message; res(); });
  });
  const limit = setTimeout(() => { gone = gone || "the browser was stopped after " + BROWSER_LIMIT / 1000 + " s"; proc.kill("SIGKILL"); }, BROWSER_LIMIT);
  let ws;
  const close = async () => {
    // Ask politely, without waiting for the answer; then stop it for certain.
    try { ws.send(JSON.stringify({ id: 0, method: "Browser.close" })); } catch (e) { /* not connected */ }
    await Promise.race([exited, sleep(2000)]);
    clearTimeout(limit);
    proc.kill("SIGKILL"); // does nothing if it has already stopped
    await Promise.race([exited, sleep(2000)]);
    try { ws.close(); } catch (e) { /* not connected */ }
    proc.unref();
    try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch (e) { /* the browser may still hold a file */ }
  };
  try {
    // The port file can exist before its text is written, and the port can open before the first page exists: poll for both.
    const portFile = path.join(profile, "DevToolsActivePort");
    const deadline = Date.now() + START_LIMIT;
    let page, last = "no page yet";
    while (!page) {
      if (gone) throw new Error(gone + " before it was ready");
      if (Date.now() > deadline) throw new Error("the browser wasn't ready within " + START_LIMIT / 1000 + " s (last problem: " + last + ")");
      try {
        const port = (/^(\d+)\n/.exec(fs.readFileSync(portFile, "utf8")) || [])[1];
        if (!port) throw new Error("the port file is still empty");
        const list = await fetch(`http://127.0.0.1:${port}/json/list`, { signal: AbortSignal.timeout(2000) });
        page = (await list.json()).find((t) => t.type === "page");
      } catch (e) { last = e.message; }
      if (!page) await sleep(100);
    }
    ws = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((res, rej) => {
      const timer = setTimeout(() => rej(new Error("no DevTools connection within " + REPLY_LIMIT / 1000 + " s")), REPLY_LIMIT);
      ws.onopen = () => { clearTimeout(timer); res(); };
      ws.onerror = () => { clearTimeout(timer); rej(new Error("the DevTools connection failed")); };
    });
  } catch (e) {
    await close();
    throw e;
  }
  let id = 0;
  const waiting = new Map();
  const events = [];
  ws.onmessage = (m) => {
    const msg = JSON.parse(m.data);
    if (msg.id && waiting.has(msg.id)) { waiting.get(msg.id)(msg); waiting.delete(msg.id); } else if (msg.method) events.push(msg);
  };
  ws.onclose = async () => {
    await Promise.race([exited, sleep(500)]); // so the message can say why the browser stopped
    for (const answer of waiting.values()) answer(null);
    waiting.clear();
  };
  const send = (method, params = {}) => new Promise((res, rej) => {
    const n = ++id;
    const timer = setTimeout(() => { waiting.delete(n); rej(new Error("no answer from the browser to " + method + " within " + REPLY_LIMIT / 1000 + " s")); }, REPLY_LIMIT);
    waiting.set(n, (msg) => { clearTimeout(timer); if (msg) res(msg); else rej(new Error((gone || "the connection closed") + " during " + method)); });
    if (ws.readyState !== WebSocket.OPEN) { waiting.get(n)(null); waiting.delete(n); return; }
    ws.send(JSON.stringify({ id: n, method, params }));
  });
  const evaluate = async (expression) => {
    const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (r.error) throw new Error("Runtime.evaluate: " + r.error.message);
    if (r.result.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails));
    return r.result.result.value;
  };
  return { send, evaluate, events, close };
}

module.exports = { findBrowser, openBrowser, sleep, TEST_LIMIT };
