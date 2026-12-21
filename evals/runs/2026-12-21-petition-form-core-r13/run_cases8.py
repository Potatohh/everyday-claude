# run_cases8.py: r13 (D architecture). Like run_cases7, but the whole skill folder is installed (scripts/, assets/) and
# the test config alone may allow "node *petition.js*" (EC_NODE=1). Tool calls are logged with their turn.
# (from run_cases7) multi-turn runs for r12. Same isolation as run_cases6 (offline, tools locked to the run's folder, TEMP inside
# the run home, secrets stripped from env). A second, skill-less model run plays the user from a hidden fact list
# (personas_r13.json) and answers the assistant; the assistant continues its own session with --continue.
# Usage: python -I run_cases7.py <repo> <base> CASE... ; env EC_MODEL (assistant), EC_SIM_MODEL (user), EC_ALL=1.
import os, json, re, shutil, subprocess as sp, time, hashlib, pathlib, sys
P = pathlib.Path
REPO = P(sys.argv[1]); BASE = P(sys.argv[2]); only = sys.argv[3:]
OC = P(os.environ["APPDATA"]) / "ai.opencode.desktop/cli/2.5.1-x64/opencode-cli.exe"
MODEL = os.environ.get("EC_MODEL", "opencode/deepseek-v4.1-flash-free"); SIM = os.environ.get("EC_SIM_MODEL", "opencode/deepseek-v4.1-flash-free")
ALL = os.environ.get("EC_ALL") == "1"; NODE = os.environ.get("EC_NODE") == "1"
PERS = json.loads((P(__file__).parent / "personas_r13.json").read_text(encoding="utf-8"))
OFFLINE_CFG = {"$schema": "https://opencode.ai/config.json", "websearch": False, "permissions": [
    {"action": "webfetch", "resource": "*", "effect": "deny"}, {"action": "websearch", "resource": "*", "effect": "deny"},
    {"action": "execute", "resource": "*", "effect": "deny"}, {"action": "shell", "resource": "*", "effect": "deny"},
    {"action": "shell", "resource": "python -c *", "effect": "allow"}, {"action": "shell", "resource": "node -e *", "effect": "allow"},
    {"action": "shell", "resource": "date *", "effect": "allow"}, {"action": "shell", "resource": "ls *", "effect": "allow"}] +
    [{"action": "shell", "resource": f"*{w}*", "effect": "deny"} for w in ("http", "urllib", "socket", "fetch", "request", "curl", "wget", "Invoke-", "ftp", "ssh", "pip ", "npm ", "npx ", "git ")] +
    [{"action": "edit", "resource": "*", "effect": "allow"}, {"action": "external_directory", "resource": "*", "effect": "deny"}]}
# r13 attempt 1 (D1) allowed only "node *petition.js*": the model's "node --version" check was denied and it took the
# no-Node route. From D1#r2 on, the version check is allowed too.
NODE_RULES = [{"action": "shell", "resource": "node *petition.js*", "effect": "allow"},
              {"action": "shell", "resource": "node --version", "effect": "allow"}, {"action": "shell", "resource": "node -v", "effect": "allow"}]
NO_NODE_RULES = [{"action": "shell", "resource": "node *", "effect": "deny"}]
DEAD = "http://127.0.0.1:9"; KEEP = "opencode.ai,.opencode.ai,models.dev,.models.dev,localhost,127.0.0.1"
PET = re.compile(r"arz ederim|ARZ EDERİM|rica ederim", re.I)

def setup(name, skills):
    home = BASE / "homes" / name; work = BASE / "work" / name
    for d in (home, work):
        shutil.rmtree(d, ignore_errors=True); d.mkdir(parents=True)
    sp.run(["git", "init", "-q", "."], cwd=work)
    cfg = home / ".config" / "opencode"; cfg.mkdir(parents=True)
    c = json.loads(json.dumps(OFFLINE_CFG))
    if skills:
        # node -e is always denied here; the skill's own script is the only node use allowed, and only with EC_NODE=1.
        base = [r for r in c["permissions"] if r["resource"] != "node -e *"]
        i = next(n for n, r in enumerate(base) if r["resource"] == "ls *") + 1
        # inserted before the network-word denies, so those still win (last matching rule decides)
        c["permissions"] = base[:i] + (NODE_RULES if NODE else NO_NODE_RULES) + base[i:]
    (cfg / "opencode.json").write_text(json.dumps(c), encoding="utf-8")
    shas = {}
    for sk in skills:
        src = REPO / "skills" / sk; s = work / ".agents/skills" / sk
        for f in src.rglob("*"):
            if f.is_file() and "__pycache__" not in f.parts:
                t = s / f.relative_to(src); t.parent.mkdir(parents=True, exist_ok=True); t.write_bytes(f.read_bytes().replace(b"\r\n", b"\n"))
        shas[sk] = hashlib.sha256((s / "SKILL.md").read_bytes()).hexdigest()[:12]
    env = {k: v for k, v in os.environ.items() if not any(x in k.upper() for x in ("KEY", "TOKEN", "SECRET", "PASSWORD", "CREDENTIAL", "ANTHROPIC", "OPENAI", "GITHUB", "GEMINI", "PROXY"))}
    env.update(USERPROFILE=str(home), HOME=str(home), APPDATA=str(home / "Roaming"), LOCALAPPDATA=str(home / "Local"),
               XDG_CONFIG_HOME=str(home / ".config"), XDG_DATA_HOME=str(home / ".local/share"), XDG_STATE_HOME=str(home / ".local/state"),
               XDG_CACHE_HOME=str(home / ".cache"), NO_COLOR="1", HTTP_PROXY=DEAD, HTTPS_PROXY=DEAD, ALL_PROXY=DEAD, http_proxy=DEAD,
               https_proxy=DEAD, all_proxy=DEAD, NO_PROXY=KEEP, no_proxy=KEEP, NODE_USE_ENV_PROXY="1", PIP_NO_INDEX="1")
    (home / "tmp").mkdir(exist_ok=True); env.update(TEMP=str(home / "tmp"), TMP=str(home / "tmp"))
    return home, work, env, shas

def turn(model, work, env, msg, cont, logf):
    cmd = [str(OC), "run", "--standalone", "-m", model, "--agent", "build", "--format", "json"] + (["--continue"] if cont else []) + [msg]
    start = logf.stat().st_size if logf.exists() else 0
    with logf.open("ab") as f:
        try: rc = sp.run(cmd, cwd=work, env=env, stdin=sp.DEVNULL, stdout=f, stderr=sp.STDOUT, timeout=900).returncode
        except sp.TimeoutExpired: rc = "timeout"
        f.write(b"\n===TURN END===\n")
    text, tools, loaded, cost = [], [], [], 0
    with logf.open("rb") as f:
        f.seek(start); chunk = f.read().decode("utf-8", "replace")
    for line in chunk.splitlines():
        if not line.startswith("{"): continue
        d = json.loads(line); part = d.get("part", {})
        if d.get("type") == "text" and part.get("text"): text.append(part["text"])
        if d.get("type") == "tool_use":
            st = part.get("state", {}); inp = json.dumps(st.get("input", {}), ensure_ascii=False)
            if part.get("tool") == "skill": loaded.append(st.get("input", {}).get("name") or inp[:60])
            tools.append({"tool": part.get("tool"), "input": inp[:400], "output": str(st.get("output", ""))[:6000]})
        cost += part.get("cost") or 0
    return "\n\n".join(text).strip(), rc, tools, loaded, cost

def sim_prompt(p, convo):
    facts = "\n".join("- " + x for x in p["facts"]) or "- (Hiçbir ayrıntı bilmiyorsun ya da vermek istemiyorsun.)"
    hist = "\n\n".join(f"{who}: {txt[:5000]}" for who, txt in convo[-4:])
    return ("Bir test için rol yapıyorsun. Sen, bir yardım asistanıyla yazışan sıradan bir kullanıcısın. Hiçbir araç kullanma, dosya yazma.\n"
            "Bildiklerin (yalnızca bunlar):\n" + facts + "\n\nDavranışın: " + p["behaviour"] + "\n\n"
            "Kurallar: Asistanın sorduğu sorulara kısa cevap ver (en fazla 5 cümle). Yalnızca 'Bildiklerin' listesindeki bilgileri kullan; "
            "listede olmayan bir şey sorulursa 'Bilmiyorum' de. Hiçbir bilgi uydurma. Asistan soru sormadıysa 'Teşekkürler, son hâlini yazar mısın?' yaz. "
            "Yalnızca kullanıcının mesajını yaz, açıklama ekleme.\n\nŞimdiye kadarki yazışma:\n\n" + hist + "\n\nKullanıcının sıradaki mesajı:")

for rid in only:
    cid = rid.split("#")[0]; p = PERS[cid]; name = rid.replace("#", "-")
    skills = sorted(x.name for x in (REPO / "skills").iterdir() if (x / "SKILL.md").exists()) if ALL else ["turkey-official-petition"]
    home, work, env, shas = setup(name, skills)
    shome, swork, senv, _ = setup(name + "-user", [])
    log = BASE / "logs" / f"{name}.jsonl"; slog = BASE / "logs" / f"{name}-user.jsonl"; log.parent.mkdir(parents=True, exist_ok=True)
    for lf in (log, slog):
        if lf.exists(): lf.unlink()
    t0 = time.time(); convo = [("Kullanıcı", p["opening"])]; rcs, tools, loaded, cost, sim_rcs = [], [], [], 0, []
    msg = p["opening"]
    for k in range(1, 6):
        ans, rc, tl, ld, c = turn(MODEL, work, env, msg, k > 1, log)
        for t in tl: t["turn"] = k
        rcs.append(rc); tools += tl; loaded += ld; cost += c; convo.append(("Asistan", ans or "(empty)"))
        has_pet = bool(PET.search(ans or ""))
        if not ans or k == 5 or (has_pet and (k >= 2 or p["type"] in ("sufficient", "immediate"))): break
        ua, src, _, _, sc = turn(SIM, swork, senv, sim_prompt(p, convo), False, slog)
        sim_rcs.append(src); cost += sc
        ua = (ua or "Bilmiyorum.").strip().strip('"')
        convo.append(("Kullanıcı (simülasyon)", ua)); msg = ua
    out = "\n\n".join(f"--- {who} ---\n\n{txt}" for who, txt in convo)
    (BASE / "answers").mkdir(exist_ok=True); (BASE / "answers" / f"{name}.md").write_text(out.strip() + "\n", encoding="utf-8")
    watched = []
    for h in (home, shome):
        for lf in h.rglob("*.log"):
            for l in lf.read_text(encoding="utf-8", errors="replace").splitlines():
                m = re.search(r'message="watcher subscribe" path="([^"]+)"', l)
                if m and "skill" in m.group(1).lower(): watched.append(m.group(1).replace("\\\\", "\\"))
    outside = [w for w in watched if not w.lower().startswith("c:\\ec-iso-test")]
    net = [t for t in tools if t["tool"] in ("websearch", "webfetch", "execute") or (t["tool"] == "shell" and re.search(r"http|curl|wget|urllib|fetch|socket|Invoke-", t["input"], re.I))]
    meta = {"run": rid, "model": MODEL, "sim_model": SIM, "skills_installed": len(skills), "skill_sha256": {k: v for k, v in shas.items() if k in loaded or k == "turkey-official-petition"},
            "skills_loaded": loaded, "assistant_turns": len(rcs), "rc": rcs, "sim_rc": sim_rcs, "seconds": round(time.time() - t0), "cost": cost,
            "net_tools": net, "tools": [t["tool"] for t in tools], "tool_calls": tools, "outside_test_folder": outside}
    with (BASE / "meta.jsonl").open("a", encoding="utf-8") as mf: mf.write(json.dumps(meta, ensure_ascii=False) + "\n")
    print(json.dumps({k: v for k, v in meta.items() if k != "tool_calls"}, ensure_ascii=False)[:700], flush=True)
