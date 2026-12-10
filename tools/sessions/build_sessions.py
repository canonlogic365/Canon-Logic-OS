#!/usr/bin/env python3
"""Build canon-os/sessions.json from events.json + reviews.json + states.json.

Usage: python3 build_sessions.py <dir>
<dir> holds events.json, reviews.json and states.json (thread id -> state).
Writes <dir>/../sessions.json (the file the Command Deck and Canon Sessions read).

How time is estimated (shown on the dashboard too):
- Messages less than GAP_MIN minutes apart belong to one sitting.
- Each sitting gets PAD_MIN extra minutes for reading the last reply.
- A sitting with no message from Jonathon (scheduled runs) is Claude solo time.
- The first message of a thread that he wrote in the project chat is a copy,
  so it counts for that thread but not twice in the totals (dup).
"""
import json, os, sys, datetime as dt

GAP_MIN = 30
PAD_MIN = 3
PROJECT = "chan_01C9TchHHEamrTtkGuQPB5Bw"


def ts(s):
    return int(dt.datetime.fromisoformat(s.replace("Z", "+00:00")).timestamp())


def main(d):
    E = json.load(open(os.path.join(d, "events.json")))
    R = json.load(open(os.path.join(d, "reviews.json")))
    S = json.load(open(os.path.join(d, "states.json")))
    blocks = []
    for tid, ev in E["streams"].items():
        ev = sorted({(ts(t), k) for t, k in ev})
        cur = None
        for i, (x, k) in enumerate(ev):
            if cur and x - cur["e"] <= GAP_MIN * 60:
                cur["e"] = x
            else:
                cur = {"t": tid, "s": x, "e": x, "in": 0, "dup": 0, "out": 0}
                blocks.append(cur)
            if k in ("u", "d", "r"):
                cur["in"] += 1
                if k == "r" or (i == 0 and k == "u" and tid != "chat"):
                    cur["dup"] += 1
            else:
                cur["out"] += 1
    for b in blocks:
        b["e"] += PAD_MIN * 60
    threads = []
    for tid, title in E["titles"].items():
        if tid not in E["streams"]:
            continue
        link = ("https://claude.ai/code/project/%s" % PROJECT) if tid == "chat" else \
               ("https://claude.ai/code/project/%s?thread=%s" % (PROJECT, tid))
        threads.append({"id": tid, "title": title, "state": S.get(tid, "chat" if tid == "chat" else "unknown"),
                        "link": link, "review": R.get(tid)})
    out = {
        "schema": "canon-sessions/1",
        "generated": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "last_scan": E.get("last_scan"),
        "method": {"gap_minutes": GAP_MIN, "pad_minutes": PAD_MIN,
                   "note": "Estimated from message times, not screen time. Messages under %d min apart count as one sitting, plus %d min to read the last reply. Sittings with no message from you (scheduled runs) count as Claude solo time." % (GAP_MIN, PAD_MIN)},
        "threads": threads,
        "blocks": sorted(blocks, key=lambda b: b["s"]),
    }
    p = os.path.join(d, "..", "sessions.json")
    json.dump(out, open(p, "w"), separators=(",", ":"))
    print("wrote", os.path.normpath(p), len(blocks), "sittings,", len(threads), "threads")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else ".")
