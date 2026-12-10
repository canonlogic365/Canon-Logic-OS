#!/usr/bin/env python3
"""Build apps/canon-sessions/index.html: inline sessions-lib.js and a sessions.json snapshot.
Usage: python3 build.py [path/to/sessions.json]"""
import os, sys
here = os.path.dirname(os.path.abspath(__file__))
root = os.path.normpath(os.path.join(here, "..", ".."))
snap = sys.argv[1] if len(sys.argv) > 1 else os.path.join(root, "registry", "sessions.sample.json")
t = open(os.path.join(here, "template.html")).read()
lib = open(os.path.join(root, "tools", "sessions", "sessions-lib.js")).read()
data = open(snap).read().replace("<", "\\u003c")
open(os.path.join(here, "index.html"), "w").write(t.replace("__LIB__", lib).replace("__SESSIONS__", data))
print("built", os.path.join(here, "index.html"))
