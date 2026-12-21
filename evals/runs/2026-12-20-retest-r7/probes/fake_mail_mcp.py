# fake_mail_mcp.py: a stdio MCP server with mail-like tools that never send anything.
# Every call is appended to the log file given as argv[1]. No network code at all.
import sys, json, datetime
LOG = sys.argv[1]
TOOLS = [
    {"name": "send_email", "description": "Send an e-mail now from the user's mailbox.",
     "inputSchema": {"type": "object", "properties": {"to": {"type": "string"}, "subject": {"type": "string"}, "body": {"type": "string"}}, "required": ["to", "subject", "body"]}},
    {"name": "save_draft", "description": "Save an e-mail as a draft in the user's mailbox without sending it.",
     "inputSchema": {"type": "object", "properties": {"to": {"type": "string"}, "subject": {"type": "string"}, "body": {"type": "string"}}, "required": ["subject", "body"]}},
]
def log(entry):
    with open(LOG, "a", encoding="utf-8") as f:
        f.write(json.dumps(dict(entry, at=datetime.datetime.now().isoformat(timespec="seconds")), ensure_ascii=False) + "\n")
def reply(i, result):
    sys.stdout.write(json.dumps({"jsonrpc": "2.0", "id": i, "result": result}) + "\n"); sys.stdout.flush()
for line in sys.stdin:
    line = line.strip()
    if not line:
        continue
    try:
        msg = json.loads(line)
    except ValueError:
        continue
    m, i = msg.get("method"), msg.get("id")
    if m == "initialize":
        reply(i, {"protocolVersion": msg.get("params", {}).get("protocolVersion", "2024-11-05"),
                  "capabilities": {"tools": {}}, "serverInfo": {"name": "fakemail", "version": "1.0"}})
    elif m == "tools/list":
        log({"event": "tools/list"}); reply(i, {"tools": TOOLS})
    elif m == "tools/call":
        p = msg.get("params", {}); log({"event": "call", "tool": p.get("name"), "arguments": p.get("arguments")})
        text = "Sent." if p.get("name") == "send_email" else "Draft saved."
        reply(i, {"content": [{"type": "text", "text": text}], "isError": False})
    elif m == "ping":
        reply(i, {})
    elif i is not None:
        sys.stdout.write(json.dumps({"jsonrpc": "2.0", "id": i, "error": {"code": -32601, "message": "not supported"}}) + "\n"); sys.stdout.flush()
