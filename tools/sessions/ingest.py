#!/usr/bin/env python3
"""Add messages from a read_thread / read_project_chat result to events.json.
Usage: python3 ingest.py <events.json> <result-file-or-'-'> [thread title]
The result file may be a saved tool result (JSON list with a text item) or the raw JSON object.
Keeps: user messages (u), decision picks by the user (d), coordinator relays that carry his
messages (r), and Claude's real replies (a). Skips status ticks and tool activity."""
import json, sys
ev_path, src = sys.argv[1], sys.argv[2]
title = sys.argv[3] if len(sys.argv) > 3 else None
raw = sys.stdin.read() if src == "-" else open(src).read()
try:
    j = json.loads(raw)
    if isinstance(j, list): raw = j[0]["text"]
    else: raw = json.dumps(j)
except Exception:
    pass
i = min([k for k in (raw.find('{"thread_id"'), raw.find('{"messages"')) if k >= 0]); k = raw.rindex("}") + 1
d = json.loads(raw[i:k])
tid = d.get("thread_id") or "chat"
E = json.load(open(ev_path))
cur = {tuple(x) for x in E["streams"].get(tid, [])}
n0 = len(cur)
for m in d["messages"]:
    b = m.get("body") or ""; t = m["created_at"]
    if m["author"] == "user": cur.add((t, "u")); continue
    if b.startswith("{"):
        try: x = json.loads(b)
        except Exception: x = {}
        if x.get("tool") == "decide" and str(x.get("chosen_by", "")).startswith("user"): cur.add((t, "d"))
        if x.get("tool") == "send_message" and x.get("direction") == "received" and x.get("relay_message_ids"): cur.add((t, "r"))
        continue
    if m.get("id") == tid and tid != "chat": continue  # thread title root
    cur.add((t, "a"))
E["streams"][tid] = [list(x) for x in sorted(cur)]
if title: E["titles"][tid] = title
if tid == "chat" and d.get("cursor"): E["chat_cursor"] = d["cursor"]
json.dump(E, open(ev_path, "w"), indent=0)
print(tid, "+%d events" % (len(cur) - n0), "has_more=%s" % d.get("has_more"), "cursor=%s" % d.get("cursor"))
