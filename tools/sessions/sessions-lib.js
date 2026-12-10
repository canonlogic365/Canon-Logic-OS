/* Canon sessions stats: shared by the Command Deck and Canon Sessions.
   Input: sessions.json (schema canon-sessions/1). Pure functions, no DOM. */
var CanonSessions = (function () {
  "use strict";
  var DAY = 86400;

  function weekStart(nowMs) {
    var d = new Date(nowMs);
    var dow = (d.getDay() + 6) % 7; // Monday = 0
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - dow);
    return Math.floor(d.getTime() / 1000);
  }

  function dayStart(sec) {
    var d = new Date(sec * 1000);
    d.setHours(0, 0, 0, 0);
    return Math.floor(d.getTime() / 1000);
  }

  function unionSeconds(spans) {
    var s = spans.slice().sort(function (a, b) { return a[0] - b[0]; });
    var total = 0, cs = null, ce = null;
    s.forEach(function (x) {
      if (cs === null || x[0] > ce) { if (cs !== null) total += ce - cs; cs = x[0]; ce = x[1]; }
      else if (x[1] > ce) ce = x[1];
    });
    if (cs !== null) total += ce - cs;
    return total;
  }

  /* Stats for [from, to) in unix seconds. */
  function stats(data, from, to) {
    var byId = {};
    (data.threads || []).forEach(function (t) { byId[t.id] = t; });
    var rows = {}, spans = [], solo = 0, inputs = 0, outputs = 0, sittings = 0;
    var days = {};
    (data.blocks || []).forEach(function (b) {
      if (b.s < from || b.s >= to) return;
      var t = byId[b.t] || { id: b.t, title: b.t };
      var r = rows[b.t] || (rows[b.t] = { id: b.t, title: t.title, state: t.state, link: t.link, review: t.review,
        hours: 0, solo: 0, sittings: 0, inputs: 0, outputs: 0, last: 0 });
      var dur = Math.max(0, b.e - b.s);
      if (b.in > 0) {
        r.hours += dur / 3600; r.sittings += 1; sittings += 1;
        spans.push([b.s, b.e]);
        var dk = dayStart(b.s);
        (days[dk] || (days[dk] = [])).push([b.s, b.e]);
      } else {
        r.solo += dur / 3600; solo += dur / 3600;
      }
      r.inputs += b.in; r.outputs += b.out;
      inputs += b.in - (b.dup || 0); outputs += b.out;
      if (b.e > r.last) r.last = b.e;
    });
    var list = Object.keys(rows).map(function (k) { return rows[k]; });
    list.sort(function (a, b) { return (b.hours - a.hours) || (b.inputs - a.inputs); });
    var dayList = [];
    for (var d = dayStart(from); d < to; d += DAY) {
      var key = dayStart(d + 3 * 3600); // DST-safe step
      dayList.push({ day: key, hours: days[key] ? unionSeconds(days[key]) / 3600 : 0 });
      d = key;
    }
    return {
      from: from, to: to,
      hours: unionSeconds(spans) / 3600,
      threadHours: list.reduce(function (a, r) { return a + r.hours; }, 0),
      solo: solo, inputs: inputs, outputs: outputs, sittings: sittings,
      threads: list.filter(function (r) { return r.hours > 0 || r.inputs > 0; }),
      soloThreads: list.filter(function (r) { return r.hours === 0 && r.inputs === 0; }),
      days: dayList
    };
  }

  function fmtHours(h) {
    if (h < 1) return Math.round(h * 60) + "m";
    var hh = Math.floor(h), mm = Math.round((h - hh) * 60);
    if (mm === 60) { hh += 1; mm = 0; }
    return hh + "h" + (mm ? " " + mm + "m" : "");
  }

  var STATE_LABEL = { working: "Working", blocked: "Waiting on you", review_ready: "Ready to review",
    done: "Done", failed: "Failed", stopped: "Stopped", chat: "Chat", unknown: "—" };

  function waiting(data) {
    return (data.threads || []).filter(function (t) { return t.state === "blocked" || t.state === "review_ready"; });
  }

  /* Ticker lines: plain strings, caller sets them with textContent. */
  function tickerItems(data, aiWatch, nowMs) {
    var w = stats(data, weekStart(nowMs), Math.floor(nowMs / 1000) + 60);
    var items = [];
    items.push({ tag: "THIS WEEK", text: fmtHours(w.hours) + " in Claude across " + w.sittings + " sittings" });
    items.push({ tag: "YOU / CLAUDE", text: w.inputs + " messages from you · " + w.outputs + " replies from Claude" });
    if (w.inputs > 0) items.push({ tag: "RATIO", text: (w.outputs / w.inputs).toFixed(1) + " Claude replies per message you send" });
    var top = w.threads.filter(function (r) { return r.id !== "chat"; }).slice(0, 3);
    top.forEach(function (r, i) { items.push({ tag: "TOP " + (i + 1), text: r.title + " · " + fmtHours(r.hours) }); });
    var wait = waiting(data);
    if (wait.length) items.push({ tag: "WAITING ON YOU", text: wait.length + " threads: " + wait.slice(0, 4).map(function (t) { return t.title; }).join(" · ") });
    (data.threads || []).forEach(function (t) {
      var rv = t.review;
      if (rv && rv.unlikely && rv.unlikely.length && (t.state === "blocked" || t.state === "review_ready")) {
        items.push({ tag: "AT RISK", text: t.title + ": " + rv.unlikely[0] });
      }
    });
    if (w.solo > 0) items.push({ tag: "CLAUDE SOLO", text: fmtHours(w.solo) + " of scheduled runs while you were away" });
    if (aiWatch && aiWatch.days && aiWatch.days[0]) {
      (aiWatch.days[0].picks || []).slice(0, 4).forEach(function (p) {
        items.push({ tag: "AI WATCH " + (p.score != null ? p.score : ""), text: p.name + ": " + (p.why || "") , url: p.url });
      });
    }
    return items;
  }

  return { weekStart: weekStart, dayStart: dayStart, stats: stats, fmtHours: fmtHours,
    STATE_LABEL: STATE_LABEL, waiting: waiting, tickerItems: tickerItems };
})();
