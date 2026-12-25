"""Build the home screen page from the template and the live registry.

    python3 home/build.py /mnt/project-files/canon-os/registry.json home/index.html

The page is public (anyone with the link), so the built-in fallback data is
sanitized here: no sessions/thread history, no "needs you"/"running" to-dos,
no `data`/`notes`/`source` fields, and private-app descriptions are replaced
with a neutral line. Real data still loads live for the owner through the
files capability (registry.json, sessions.json, health-alerts.json).
"""
import json, re, sys

PRIVATE_PURPOSE = {
    "canon-health": "Private dashboard.",
    "money": "Private bills and savings tracker.",
    "team-calendar": "Team calendar (planned).",
}
DROP_APP_FIELDS = ("data", "notes", "source", "repo", "alt_link")
EMPTY_SESSIONS = {"schema": "canon-sessions/1", "generated": None, "last_scan": None,
                  "method": {"gap_minutes": 30, "pad_minutes": 3, "note": ""},
                  "threads": [], "blocks": []}


def sanitize(reg):
    out = {k: reg[k] for k in ("schema", "updated", "routine") if k in reg}
    out["notes"] = "Built-in fallback copy. Live data loads from project files for the owner."
    out["running"], out["needs_you"] = [], []
    apps = []
    for a in reg.get("apps", []):
        a = {k: v for k, v in a.items() if k not in DROP_APP_FIELDS}
        if a.get("id") in PRIVATE_PURPOSE:
            a["purpose"] = PRIVATE_PURPOSE[a["id"]]
        apps.append(a)
    out["apps"] = apps
    return out


def js(obj):
    return json.dumps(obj, indent=2, ensure_ascii=False).replace("</", "<\\/")


def build(template, reg):
    page = template.replace("__SNAPSHOT__", js(sanitize(reg)), 1)
    page = page.replace("__SESSIONS__", json.dumps(EMPTY_SESSIONS), 1)
    assert "__SNAPSHOT__" not in page and "__SESSIONS__" not in page
    return page


if __name__ == "__main__":
    reg_path, out_path = sys.argv[1], sys.argv[2]
    tpl = open("home/index.template.html", encoding="utf-8").read()
    reg = json.load(open(reg_path, encoding="utf-8"))
    open(out_path, "w", encoding="utf-8").write(build(tpl, reg))
    print("wrote", out_path)
