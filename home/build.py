#!/usr/bin/env python3
"""Build the Command Deck page from home/index.template.html.
Usage: python3 home/build.py <registry.json> <sessions.json> <out.html> [sessions_app_url]"""
import os, sys
here = os.path.dirname(os.path.abspath(__file__))
root = os.path.dirname(here)
reg, ses, out = sys.argv[1:4]
app = sys.argv[4] if len(sys.argv) > 4 else "https://claude.ai/"
def js(p): return open(p).read().replace("<", "\\u003c")
t = open(os.path.join(here, "index.template.html")).read()
t = t.replace("__LIB__", open(os.path.join(root, "tools", "sessions", "sessions-lib.js")).read())
t = t.replace("__WEEKJS__", open(os.path.join(here, "week.js")).read())
t = t.replace("__SESSIONS_APP__", app)
t = t.replace("__SESSIONS__", js(ses)).replace("__SNAPSHOT__", js(reg))
open(out, "w").write(t)
print("built", out, len(t), "bytes")
