// Small hand-rolled SVG charts (no dependencies).
(function () {
  const NS = "http://www.w3.org/2000/svg";
  function el(tag, attrs, parent) {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs || {}) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function text(parent, x, y, str, cls, anchor) {
    const t = el("text", { x, y, class: cls || "ax", "text-anchor": anchor || "middle" }, parent);
    t.textContent = str; return t;
  }

  // ── Tooltip ──
  const tt = () => document.getElementById("tooltip");
  function showTip(html, evt) {
    const t = tt(); t.innerHTML = html; t.hidden = false;
    const pad = 14, w = t.offsetWidth, h = t.offsetHeight;
    let x = evt.clientX + pad, y = evt.clientY - h - pad;
    if (x + w > window.innerWidth - 8) x = evt.clientX - w - pad;
    if (y < 8) y = evt.clientY + pad;
    t.style.left = x + "px"; t.style.top = y + "px";
  }
  function hideTip() { tt().hidden = true; }

  function frame(container, height, m) {
    container.innerHTML = "";
    const W = Math.max(300, container.clientWidth || 600);
    const H = height;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img" }, container);
    return { svg, W, H, m, iw: W - m.l - m.r, ih: H - m.t - m.b };
  }

  // ── Line chart ──
  // o: { height, xDomain:[a,b], yDomain:[a,b], xTicks:[], yTicks:[], yFmt, xFmt,
  //      line:{pts:[{x,y}], color}, band:{pts:[{x,lo,hi}], color}, marks:[{x,y,label,color}],
  //      today:x, todayLabel, shadePast:bool, tip:(pt)=>html, highlight:(pt)=>label|null, aria }
  function line(container, o) {
    const f = frame(container, o.height || 280, { t: 28, r: 16, b: 34, l: 44 });
    const { svg, m, iw, ih } = f;
    if (o.aria) svg.setAttribute("aria-label", o.aria);
    const [x0, x1] = o.xDomain, [y0, y1] = o.yDomain;
    const X = (v) => m.l + (v - x0) / (x1 - x0) * iw;
    const Y = (v) => m.t + ih - (v - y0) / (y1 - y0) * ih;
    const g = el("g", {}, svg);

    // past shading
    if (o.shadePast && o.today != null && o.today > x0) {
      el("rect", { x: X(x0), y: m.t, width: X(Math.min(o.today, x1)) - X(x0), height: ih, fill: "var(--cream)" }, g);
      text(g, X(x0) + 8, m.t + 16, "behind us", "ax", "start");
    }
    // grid + y ticks
    (o.yTicks || []).forEach((v) => {
      el("line", { x1: m.l, x2: m.l + iw, y1: Y(v), y2: Y(v), stroke: "var(--rule-soft)", "stroke-width": 1 }, g);
      text(g, m.l - 8, Y(v) + 4, (o.yFmt || String)(v), "ax", "end");
    });
    el("line", { x1: m.l, x2: m.l + iw, y1: Y(y0), y2: Y(y0), stroke: "var(--rule)", "stroke-width": 1 }, g);
    (o.xTicks || []).forEach((v) => text(g, X(v), m.t + ih + 20, (o.xFmt || String)(v), v === o.todayTick ? "ax-strong" : "ax"));
    if (o.xTitle) text(g, m.l + iw, m.t + ih + 20, "", "ax", "end");

    // band
    if (o.band) {
      const p = o.band.pts;
      const d = "M" + p.map((q) => `${X(q.x)},${Y(q.hi)}`).join("L") + "L" +
        p.slice().reverse().map((q) => `${X(q.x)},${Y(q.lo)}`).join("L") + "Z";
      el("path", { d, fill: o.band.color, opacity: 0.5 }, g);
    }
    // line
    const pts = o.line.pts;
    el("path", {
      d: "M" + pts.map((q) => `${X(q.x)},${Y(q.y)}`).join("L"),
      fill: "none", stroke: o.line.color, "stroke-width": 2, "stroke-linejoin": "round", "stroke-linecap": "round"
    }, g);
    if (o.line.dots) pts.forEach((q) => {
      const ahead = o.today == null || q.x >= Math.floor(o.today);
      el("circle", { cx: X(q.x), cy: Y(q.y), r: 4, fill: ahead ? o.line.color : "#fff", stroke: o.line.color, "stroke-width": 1.5 }, g);
    });

    // today marker
    if (o.today != null && o.today >= x0 && o.today <= x1) {
      const tx = X(o.today);
      el("line", { x1: tx, x2: tx, y1: m.t - 6, y2: m.t + ih, stroke: "var(--mauve-deep)", "stroke-width": 1.25, "stroke-dasharray": "2 4", "stroke-linecap": "round" }, g);
      text(g, tx, m.t - 12, o.todayLabel || "Today", "lbl-strong", tx > m.l + iw - 40 ? "end" : "middle");
    }
    // highlighted point + label
    if (o.callout) {
      const c = o.callout;
      el("circle", { cx: X(c.x), cy: Y(c.y), r: 7, fill: "var(--mauve-deep)", stroke: "#fff", "stroke-width": 2 }, g);
      const right = X(c.x) < m.l + iw * 0.7;
      text(g, X(c.x) + (right ? 12 : -12), Y(c.y) + (c.dy || 18), c.label, "big-lbl halo", right ? "start" : "end");
    }
    // extra marks (e.g., Margot's scans)
    (o.marks || []).forEach((k) => {
      el("circle", { cx: X(k.x), cy: Y(k.y), r: 6, fill: k.color || "var(--mauve-deep)", stroke: "#fff", "stroke-width": 2 }, g);
      if (k.label) text(g, X(k.x) - 4, Y(k.y) - 14, k.label, "lbl-strong halo", "start");
    });

    // hover layer
    if (o.tip) {
      const cross = el("line", { y1: m.t, y2: m.t + ih, stroke: "var(--ink-faint)", "stroke-width": 1, visibility: "hidden" }, g);
      const dot = el("circle", { r: 5, fill: o.line.color, stroke: "#fff", "stroke-width": 2, visibility: "hidden" }, g);
      const hit = el("rect", { x: m.l, y: m.t, width: iw, height: ih, fill: "transparent" }, g);
      const move = (evt) => {
        const r = svg.getBoundingClientRect();
        const sx = (evt.clientX - r.left) * (f.W / r.width);
        const xv = x0 + (sx - m.l) / iw * (x1 - x0);
        let best = pts[0]; pts.forEach((q) => { if (Math.abs(q.x - xv) < Math.abs(best.x - xv)) best = q; });
        cross.setAttribute("x1", X(best.x)); cross.setAttribute("x2", X(best.x)); cross.setAttribute("visibility", "visible");
        dot.setAttribute("cx", X(best.x)); dot.setAttribute("cy", Y(best.y)); dot.setAttribute("visibility", "visible");
        showTip(o.tip(best), evt);
      };
      hit.addEventListener("pointermove", move);
      hit.addEventListener("pointerdown", move);
      hit.addEventListener("pointerleave", () => { cross.setAttribute("visibility", "hidden"); dot.setAttribute("visibility", "hidden"); hideTip(); });
    }
  }

  // ── Stacked 100% bars ──
  // o: { rows:[{x, parts:[{key,v,color}]}], today, tip:(row)=>html, height }
  function stacked(container, o) {
    const f = frame(container, o.height || 260, { t: 26, r: 8, b: 34, l: 40 });
    const { svg, m, iw, ih } = f;
    const n = o.rows.length, slot = iw / n, bw = Math.max(8, Math.min(34, slot - 6));
    const Y = (v) => m.t + ih - v / 100 * ih;
    const g = el("g", {}, svg);
    [0, 25, 50, 75, 100].forEach((v) => {
      el("line", { x1: m.l, x2: m.l + iw, y1: Y(v), y2: Y(v), stroke: "var(--rule-soft)" }, g);
      text(g, m.l - 8, Y(v) + 4, v + "%", "ax", "end");
    });
    o.rows.forEach((r, i) => {
      const cx = m.l + slot * i + slot / 2, x = cx - bw / 2;
      const isToday = r.x === o.today;
      const grp = el("g", { opacity: o.today == null || isToday || r.x > o.today ? 1 : 0.45 }, g);
      // track (= "no complications")
      el("rect", { x, y: Y(100), width: bw, height: ih, rx: 4, fill: "var(--sand)" }, grp);
      let acc = 0;
      r.parts.forEach((p) => {
        if (p.v <= 0) { return; }
        const y = Y(acc + p.v), h = Math.max(0, Y(acc) - Y(acc + p.v) - 2);
        el("rect", { x, y: y + 2, width: bw, height: h, fill: p.color, rx: acc === 0 ? 0 : 0 }, grp);
        acc += p.v;
      });
      // round the base
      text(g, cx, m.t + ih + 20, r.x, isToday ? "ax-strong" : "ax");
      if (isToday) {
        el("rect", { x: x - 4, y: m.t - 4, width: bw + 8, height: ih + 8, rx: 8, fill: "none", stroke: "var(--mauve-deep)", "stroke-width": 1.25 }, g);
        text(g, cx, m.t - 10, "this week", "lbl-strong");
      }
      const hit = el("rect", { x: m.l + slot * i, y: m.t, width: slot, height: ih, fill: "transparent" }, g);
      hit.addEventListener("pointermove", (e) => showTip(o.tip(r), e));
      hit.addEventListener("pointerdown", (e) => showTip(o.tip(r), e));
      hit.addEventListener("pointerleave", hideTip);
    });
    text(g, m.l + iw, m.t + ih + 32, "", "ax", "end");
  }

  // ── Simple bars ──
  // o: { rows:[{x,v}], today, yMax, yTicks, yFmt, tip, height, color }
  function bars(container, o) {
    const f = frame(container, o.height || 240, { t: 26, r: 8, b: 34, l: 40 });
    const { svg, m, iw, ih } = f;
    const n = o.rows.length, slot = iw / n, bw = Math.max(8, Math.min(34, slot - 6));
    const Y = (v) => m.t + ih - v / o.yMax * ih;
    const g = el("g", {}, svg);
    o.yTicks.forEach((v) => {
      el("line", { x1: m.l, x2: m.l + iw, y1: Y(v), y2: Y(v), stroke: "var(--rule-soft)" }, g);
      text(g, m.l - 8, Y(v) + 4, (o.yFmt || String)(v), "ax", "end");
    });
    o.rows.forEach((r, i) => {
      const cx = m.l + slot * i + slot / 2, x = cx - bw / 2, isToday = r.x === o.today;
      const past = o.today != null && r.x < o.today;
      const h = Math.max(2, Y(0) - Y(r.v)), y = Y(r.v);
      // 4px rounded top, square base
      el("path", { d: `M${x},${Y(0)}V${y + 4}Q${x},${y} ${x + 4},${y}H${x + bw - 4}Q${x + bw},${y} ${x + bw},${y + 4}V${Y(0)}Z`,
        fill: isToday ? "var(--mauve-deep)" : o.color, opacity: past ? 0.35 : 1 }, g);
      if (isToday || r.x === o.rows[n - 1].x || r.x === (o.today || 0) + 2) text(g, cx, y - 6, Math.round(r.v) + "d", isToday ? "lbl-strong" : "lbl");
      text(g, cx, m.t + ih + 20, r.x, isToday ? "ax-strong" : "ax");
      const hit = el("rect", { x: m.l + slot * i, y: m.t, width: slot, height: ih, fill: "transparent" }, g);
      hit.addEventListener("pointermove", (e) => showTip(o.tip(r), e));
      hit.addEventListener("pointerdown", (e) => showTip(o.tip(r), e));
      hit.addEventListener("pointerleave", hideTip);
    });
    el("line", { x1: m.l, x2: m.l + iw, y1: Y(0), y2: Y(0), stroke: "var(--rule)" }, g);
  }

  // ── Progress track (hero): a path to the lighthouse ──
  // o: { ga (weeks, fractional), marks:[{wk,label,short}] }
  function lighthouse(g, cx, by) {
    const hw = (y) => 6 - 2 * (by - y) / 22;              // tower half-width at height y
    el("circle", { cx, cy: by - 27, r: 11, fill: "#F3D98B", opacity: .35 }, g);
    el("path", { d: `M${cx - 6},${by}L${cx + 6},${by}L${cx + 4},${by - 22}L${cx - 4},${by - 22}Z`, fill: "var(--paper)", stroke: "var(--ink)", "stroke-width": 1.1, "stroke-linejoin": "round" }, g);
    const y1 = by - 15, y2 = by - 9;
    el("path", { d: `M${cx - hw(y2)},${y2}L${cx + hw(y2)},${y2}L${cx + hw(y1)},${y1}L${cx - hw(y1)},${y1}Z`, fill: "#B5474B" }, g);
    el("rect", { x: cx - 6, y: by - 24, width: 12, height: 2, rx: 1, fill: "var(--ink)" }, g);
    el("rect", { x: cx - 3, y: by - 30, width: 6, height: 6, fill: "#F3D98B", stroke: "var(--ink)", "stroke-width": 1 }, g);
    el("path", { d: `M${cx - 4.5},${by - 30}L${cx + 4.5},${by - 30}L${cx},${by - 35}Z`, fill: "var(--ink)" }, g);
  }
  function track(container, o) {
    const f = frame(container, 74, { t: 0, r: 14, b: 0, l: 2 });
    const { svg, m, iw } = f;
    const narrow = iw < 520;
    const X = (wk) => m.l + wk / 40 * iw;
    const y = 44, g = el("g", {}, svg);
    const defs = el("defs", {}, svg);
    const grad = el("linearGradient", { id: "trk", x1: 0, x2: 1 }, defs);
    el("stop", { offset: 0, "stop-color": "var(--sage)" }, grad);
    el("stop", { offset: 1, "stop-color": "var(--sage-deep)" }, grad);
    el("rect", { x: m.l, y: y - 4, width: iw, height: 8, rx: 4, fill: "var(--sand)" }, g);
    const gx = X(Math.min(o.ga, 40));
    el("rect", { x: m.l, y: y - 4, width: Math.max(8, gx - m.l), height: 8, rx: 4, fill: "url(#trk)" }, g);
    o.marks.forEach((k) => {
      if (k.wk >= 40) return;
      const passed = o.ga >= k.wk;
      el("circle", { cx: X(k.wk), cy: y, r: 3.5, fill: passed ? "var(--paper)" : "var(--sand)", stroke: passed ? "var(--paper)" : "var(--mauve)", "stroke-width": passed ? 0 : 1.5 }, g);
      text(g, X(k.wk), y + 24, narrow ? k.short : k.label, passed ? "ax" : "lbl");
    });
    lighthouse(g, X(40), y + 3);
    text(g, X(40), y + 24, narrow ? "40" : "due", "lbl", "middle");
    // today
    el("circle", { cx: gx, cy: y, r: 9, fill: "var(--mauve-deep)", stroke: "var(--paper)", "stroke-width": 3 }, g);
    const tl = text(g, gx, y - 18, "today", "lbl-strong", gx < m.l + 30 ? "start" : "middle");
    tl.setAttribute("fill", "var(--mauve-deep)");
  }

  window.Charts = { line, stacked, bars, track, hideTip };
})();
