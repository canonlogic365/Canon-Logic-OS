/* Command Deck v0.9: This week panel, ticker, desktop mode. Needs CanonSessions (sessions-lib.js). */
(function () {
  "use strict";
  var HOTKEY = "Alt+Shift+C";
  var sessions = null, aiWatch = null;

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function safe(u) { return typeof u === "string" && u.indexOf("https://") === 0 ? u : null; }

  function renderWeek() {
    var panel = document.getElementById("weekPanel");
    if (!sessions || !panel) return;
    var now = Date.now(), ws = CanonSessions.weekStart(now), F = CanonSessions.fmtHours;
    var s = CanonSessions.stats(sessions, ws, ws + 7 * 86400);
    panel.hidden = false;
    document.getElementById("weekHours").textContent = F(s.hours);
    document.getElementById("weekHoursSub").textContent = "your time across " + s.threads.length + " threads · " + s.sittings + " sittings";
    var gen = sessions.generated ? new Date(sessions.generated) : null;
    document.getElementById("weekRange").textContent = "Monday to now · data from " +
      (gen ? gen.toLocaleString([], { weekday: "short", hour: "numeric", minute: "2-digit" }) : "—");
    var k = document.getElementById("weekKpis"); k.textContent = "";
    [[String(s.inputs), "from you"], [String(s.outputs), "from Claude"], [s.inputs ? (s.outputs / s.inputs).toFixed(1) : "—", "replies per msg"]]
      .forEach(function (x) { var d = el("div", "week-kpi"); d.appendChild(el("b", null, x[0])); d.appendChild(el("span", null, x[1])); k.appendChild(d); });
    // day bars
    var svg = document.getElementById("weekDays"), NS = "http://www.w3.org/2000/svg";
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var max = s.days.reduce(function (a, d) { return Math.max(a, d.hours); }, 0.5), slot = 420 / 7;
    var today = CanonSessions.dayStart(Math.floor(now / 1000));
    s.days.forEach(function (d, i) {
      var h = 58 * d.hours / max, x = i * slot + 12, w = slot - 24;
      var r = document.createElementNS(NS, "rect");
      r.setAttribute("x", x); r.setAttribute("y", 66 - h); r.setAttribute("width", w); r.setAttribute("height", Math.max(h, 2)); r.setAttribute("rx", 3);
      r.setAttribute("fill", d.hours ? "var(--accent)" : "var(--border)");
      if (d.day === today) r.setAttribute("stroke", "var(--warm)");
      var tt = document.createElementNS(NS, "title"); tt.textContent = F(d.hours); r.appendChild(tt);
      svg.appendChild(r);
      var t = document.createElementNS(NS, "text"); t.setAttribute("x", x + w / 2); t.setAttribute("y", 82); t.setAttribute("text-anchor", "middle");
      t.textContent = new Date(d.day * 1000).toLocaleDateString([], { weekday: "short" }); svg.appendChild(t);
    });
    // top threads
    var list = document.getElementById("weekList"); list.textContent = "";
    var rows = s.threads.slice(0, 6), mx = rows.reduce(function (a, r) { return Math.max(a, r.hours); }, 0.01);
    rows.forEach(function (r) {
      var li = el("li"), u = safe(r.link), a = el(u ? "a" : "div", "week-row");
      if (u) { a.href = u; a.target = "_blank"; a.rel = "noopener"; }
      a.appendChild(el("span", "dot " + (r.state || "")));
      var nm = el("span", "nm", r.title); nm.appendChild(el("small", null, (CanonSessions.STATE_LABEL[r.state] || "") + " · " + r.inputs + " in / " + r.outputs + " out")); a.appendChild(nm);
      var bar = el("span", "bar"), fill = el("i"); fill.style.width = Math.round(100 * r.hours / mx) + "%"; bar.appendChild(fill); a.appendChild(bar);
      a.appendChild(el("span", "h", F(r.hours)));
      li.appendChild(a); list.appendChild(li);
    });
    if (!rows.length) list.appendChild(el("li", "week-note", "No sittings yet this week."));
    document.getElementById("weekNote").textContent = "Estimated from message times (30 min gap = new sitting). Not screen time.";
  }

  function renderTicker() {
    var bar = document.getElementById("ticker"), track = document.getElementById("tickerTrack");
    if (!bar || !sessions) return;
    var items = CanonSessions.tickerItems(sessions, aiWatch, Date.now());
    if (!items.length) { bar.hidden = true; return; }
    track.textContent = "";
    var len = 0;
    for (var pass = 0; pass < 2; pass++) {
      items.forEach(function (it) {
        var u = safe(it.url), n = el(u ? "a" : "span", "tick" + (/WAITING|AT RISK/.test(it.tag) ? " warn" : ""));
        if (u) { n.href = u; n.target = "_blank"; n.rel = "noopener"; }
        if (pass) { n.setAttribute("aria-hidden", "true"); n.tabIndex = -1; }
        n.appendChild(el("b", null, it.tag)); n.appendChild(document.createTextNode(it.text));
        track.appendChild(n);
        if (!pass) len += it.tag.length + it.text.length;
      });
    }
    track.style.setProperty("--ticker-dur", Math.max(40, Math.round(len / 9)) + "s");
    bar.hidden = false;
    document.body.classList.add("has-ticker");
  }

  function setSessions(d) { if (d && Array.isArray(d.blocks)) { sessions = d; renderWeek(); renderTicker(); } }

  try { setSessions(JSON.parse(document.getElementById("sessionsSnapshot").textContent)); } catch (e) {}

  (async function loadLive() {
    var files = null;
    try { files = window.claude && claude.use ? await claude.use("files") : null; } catch (e) {}
    if (!files) return;
    async function read(name) {
      for (var p of ["canon-os/" + name, "/canon-os/" + name]) {
        try { var r = await files.read(p); return JSON.parse(new TextDecoder().decode(r.bytes)); }
        catch (e) { if (e && e.code === "not_granted") return null; }
      }
      return null;
    }
    var w = await read("ai-watch.json"); if (w) aiWatch = w;
    var s = await read("sessions.json"); if (s) setSessions(s); else renderTicker();
  })();
  setInterval(function () { renderWeek(); }, 5 * 60000);

  /* ---------- Desktop mode (installed app on the NucBox) ---------- */
  function drawIcon() {
    var c = document.createElement("canvas"); c.width = c.height = 256;
    var g = c.getContext("2d");
    g.fillStyle = "#131517"; g.beginPath(); g.roundRect ? g.roundRect(0, 0, 256, 256, 48) : g.rect(0, 0, 256, 256); g.fill();
    g.strokeStyle = "#6FC2A8"; g.lineWidth = 18; g.lineJoin = "round"; g.beginPath();
    for (var i = 0; i < 6; i++) { var a = Math.PI / 3 * i - Math.PI / 2, x = 128 + 82 * Math.cos(a), y = 128 + 82 * Math.sin(a); i ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.closePath(); g.stroke();
    g.fillStyle = "#E3A857"; g.beginPath(); g.arc(128, 128, 26, 0, Math.PI * 2); g.fill();
    return c.toDataURL("image/png");
  }
  function drawTray() {
    var c = document.createElement("canvas"); c.width = c.height = 64;
    var g = c.getContext("2d"); g.strokeStyle = "#6FC2A8"; g.lineWidth = 7; g.lineJoin = "round"; g.beginPath();
    for (var i = 0; i < 6; i++) { var a = Math.PI / 3 * i - Math.PI / 2, x = 32 + 24 * Math.cos(a), y = 32 + 24 * Math.sin(a); i ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.closePath(); g.stroke(); g.fillStyle = "#E3A857"; g.beginPath(); g.arc(32, 32, 8, 0, Math.PI * 2); g.fill();
    return c.toDataURL("image/png");
  }

  (async function desktopMode() {
    var btn = document.getElementById("deskBtn");
    var desktop = null;
    try { desktop = window.claude && claude.use ? await claude.use("desktop") : null; } catch (e) { desktop = null; }
    if (!desktop || !btn) return;

    if (!desktop.window || !desktop.globalShortcut) {
      // Browser / Claude panel: offer install or open.
      var st = "unavailable";
      try { st = await desktop.install.state(); } catch (e) {}
      if (st === "available" || (st === "installed" && desktop.install.open)) {
        btn.textContent = st === "installed" ? "Open desktop app" : "Install as desktop app";
        btn.title = "Gives the Command Deck its own window, a tray icon and the " + HOTKEY + " hotkey";
        btn.hidden = false;
        btn.onclick = function () {
          var call = st === "installed" ? desktop.install.open() : desktop.install.request();
          call.then(function (r) { if (r === "installed") { btn.textContent = "Installed: open it from Start"; } }).catch(function () {});
        };
      }
      return;
    }

    // Inside the installed app.
    desktop.app.dock.setIcon(drawIcon()).catch(function () {});
    var hidden = false;
    async function show() { hidden = false; try { await desktop.window.show(); } catch (e) {} }
    async function hide() { hidden = true; try { await desktop.window.hide(); } catch (e) {} }
    async function toggle() { if (hidden || !document.hasFocus()) await show(); else await hide(); }

    btn.textContent = "⤓ Back to desktop";
    btn.title = "Hide the deck. Bring it back with " + HOTKEY + " or the tray icon.";
    btn.hidden = false;
    btn.onclick = hide;
    document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") hidden = false; });

    var armed = false;
    async function arm() {
      if (armed) return true;
      var ok = false;
      try { ok = await desktop.globalShortcut.register(HOTKEY, toggle); } catch (e) { ok = false; }
      try { await desktop.tray.set({ icon: drawTray(), iconIsTemplate: false, title: "Canon", toolTip: "Command Deck · " + HOTKEY + " to show or hide", click: toggle }); } catch (e) {}
      armed = ok;
      return ok;
    }
    var states = {};
    try { states = await desktop.permissions.state(); } catch (e) {}
    if (states.shortcuts === "granted") {
      await arm();
    } else if (states.shortcuts === "prompt") {
      // Permission prompts must come from a click.
      var setup = el("button", "btn-ghost btn-desk", "Turn on " + HOTKEY);
      setup.type = "button";
      btn.parentNode.insertBefore(setup, btn);
      setup.onclick = async function () {
        try { await desktop.permissions.request(["shortcuts", "menu-bar"]); } catch (e) {}
        if (await arm()) setup.remove(); else setup.textContent = "Hotkey not allowed";
      };
    }
  })();
})();
