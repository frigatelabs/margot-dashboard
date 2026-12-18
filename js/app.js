(function () {
  const R = window.REF;
  const DAY = 86400000;
  const $ = (id) => document.getElementById(id);
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };

  // ── Dates ──
  const parseDate = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const qd = new URLSearchParams(location.search).get("date"); // ?date=2027-01-15 to preview another day
  const now = new Date();
  const TODAY = qd ? parseDate(qd) : new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const daysBetween = (a, b) => Math.round((b - a) / DAY);
  const dayIndex = () => Math.floor((TODAY - new Date(2026, 0, 1)) / DAY);
  const fmt = (d, o) => d.toLocaleDateString("en-US", o);
  const wd = (days) => `${Math.floor(days / 7)}w${days % 7}d`;
  const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
  const lbOz = (g) => { const oz = Math.round(g / 28.3495); return oz >= 16 ? `${Math.floor(oz / 16)} lb ${oz % 16} oz` : `${oz} oz`; };
  const grams = (g) => g.toLocaleString("en-US") + " g";
  const inDays = (n) => n === 0 ? "today" : n === 1 ? "tomorrow" : n < 0 ? `${-n} days ago` : `in ${n} days`;

  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

  let P = null;           // private data
  let S = { appts: [] };   // appointments from the data file
  let ctx = null;         // computed state
  let activeTab = "surv";

  // ── Unlock ──
  async function boot() {
    if (window.top !== window.self) return;          // never run inside someone else's frame
    store.del("margot.pass");                        // older versions stored the passcode; remove it
    const blob = window.PRIVATE_ENC;
    if (!blob) { $("lock").hidden = false; $("lockErr").textContent = "Data file missing."; return; }
    const saved = await Vault.device.load();
    if (saved && saved.k && saved.salt === blob.salt) {
      try { P = await Vault.unlockWithKey(blob, saved.k); return start(); } catch (e) { await Vault.device.forget(); }
    }
    $("lock").hidden = false;
    let fails = 0;
    $("lockForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const btn = e.target.querySelector("button"), pass = $("pass").value.trim();
      if (!pass) return;
      $("lockErr").textContent = ""; btn.disabled = true; btn.textContent = "Unlocking…";
      try {
        const k = await Vault.keyFor(blob, pass);
        P = await Vault.unlockWithKey(blob, k);
        $("pass").value = "";
        if ($("remember").checked) { try { await Vault.device.save(k, blob); } catch (err) {} }
        start();
      } catch (err) {
        fails++;
        $("lockErr").textContent = "That passphrase didn't work. Check the dashes between words.";
        await new Promise((r) => setTimeout(r, Math.min(8000, 500 * 2 ** fails)));   // slow down guessing
      }
      btn.disabled = false; btn.textContent = "Open";
    });
  }

  function start() {
    $("lock").hidden = true;
    $("app").hidden = false;
    $("lockBtn").onclick = async () => {
      await Vault.device.forget();
      location.reload();
    };
    const seed = {
      appts: (P.appointments || []).map((a, i) => ({ id: "a" + i, ...a }))
    };
    S = seed;
    compute();
    // Personal tips, talks and hacks live in the encrypted file and are merged in after unlock.
    const X = P.extra || {}, T = window.TOGETHER || {};
    if (X.tips) R.tips = R.tips.concat(X.tips);
    ["talks", "hacks", "basics"].forEach((k) => { if (X[k] && T[k]) T[k] = T[k].concat(X[k]); });
    // Personal playbook items (e.g. Abbey's recovery, our formula picks) are merged into the public tabs.
    if (X.playbook && window.PLAYBOOK) Object.entries(X.playbook).forEach(([k, list]) => { const tab = window.PLAYBOOK.tabs[k]; if (tab && Array.isArray(list)) tab.items = tab.items.concat(list); });
    if (window.ILLUS && !$("ilDefs")) document.body.insertAdjacentHTML("afterbegin", window.ILLUS.defs.replace("<svg ", '<svg id="ilDefs" '));
    renderHero(); renderSize(); renderWeek(); renderResearchFeed(); renderTip();
    $("nrPrev").onclick = () => renderResearchFeed(-1); $("nrNext").onclick = () => renderResearchFeed(1); renderPlaybook(); renderClaims(); $("cvPrev").onclick = () => renderClaims(-1); $("cvNext").onclick = () => renderClaims(1); renderTogether(); renderContacts(); renderResearch(); renderSources();
    renderShared();
    renderCharts();
    scheduleDayRollover();
    document.querySelectorAll(".tabs button").forEach((b) => b.addEventListener("click", () => {
      activeTab = b.dataset.tab;
      document.querySelectorAll(".tabs button").forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); });
      ["surv", "comp", "stay"].forEach((t) => $("pane-" + t).hidden = t !== activeTab);
      Charts.hideTip(); renderCharts();
    }));
    let to; window.addEventListener("resize", () => { clearTimeout(to); to = setTimeout(renderCharts, 150); });
  }

  // ── State ──
  function compute() {
    const edd = parseDate(P.dueDate);
    const daysLeft = daysBetween(TODAY, edd);
    const gaDays = 280 - daysLeft;
    const ga = gaDays / 7;
    const wk = Math.floor(ga);
    const keyRe = P.keyMatch ? new RegExp(P.keyMatch, "i") : null;
    const keyAppt = keyRe && (S.appts || []).find((a) => keyRe.test(a.title));
    const keyWeek = P.keyWeek || 37;
    const keyDate = keyAppt ? parseDate(keyAppt.date) : new Date(edd - (280 - keyWeek * 7) * DAY);
    const gaAt = (date) => 280 - daysBetween(date, edd);
    ctx = { edd, daysLeft, gaDays, ga, wk, keyDate, keyWeek, gaAt };
  }

  // ── Hero ──
  function renderHero() {
    const { edd, daysLeft, gaDays, ga, wk, keyDate, keyWeek } = ctx;
    const keyLabel = P.keyLabel || "Full term";
    $("topName").textContent = P.babyFull;
    $("eyebrow").textContent = "Due " + fmt(edd, { weekday: "long", month: "long", day: "numeric", year: "numeric" });
    $("babyName").textContent = P.baby;
    if (daysLeft > 0) { $("daysLeft").textContent = daysLeft; $("daysWord").textContent = daysLeft === 1 ? "day until" : "days until"; }
    else if (daysLeft === 0) { $("daysLeft").textContent = "0"; $("daysWord").textContent = "days. Today could be the day for"; }
    else { $("daysLeft").textContent = -daysLeft; $("daysWord").textContent = "days past due for"; }

    const d = gaDays % 7;
    const tri = gaDays < 98 ? "first trimester" : gaDays < 196 ? "second trimester" : "third trimester";
    const wksLeft = Math.max(0, Math.ceil(daysLeft / 7));
    $("gaLine").innerHTML = `<b>${plural(wk, "week")}, ${plural(d, "day")}</b> · ${tri[0].toUpperCase() + tri.slice(1)} · about ${plural(wksLeft, "week")} left`;

    const marks = [
      { wk: 24, label: "24w", short: "24" }, { wk: 28, label: "28w", short: "28" }, { wk: 32, label: "32w", short: "32" },
      { wk: keyWeek, label: P.keyMark || "full term", short: String(keyWeek) }, { wk: 40, label: "due", short: "40" }
    ];
    Charts.track($("track"), { ga, marks });

    $("sWeeks").textContent = `${wk}w ${d}d`;
    $("sPct").textContent = Math.min(100, Math.round(gaDays / 280 * 100)) + "%";
    const ms = [
      [28, "Third trimester in"], [32, "32 weeks in"], [34, "34 weeks in"],
      [keyWeek, "Full term in"], [40, "Due date in"]
    ].find(([w]) => w * 7 > gaDays);
    if (ms) { const n = ms[0] * 7 - gaDays; $("sNext").textContent = plural(n, "day"); $("sNextL").textContent = ms[1]; }
    else { $("sNext").textContent = "Any day"; $("sNextL").textContent = "Next"; }
    const sd = daysBetween(TODAY, keyDate);
    if (sd >= 0) { $("sKey").textContent = plural(sd, "day"); $("sKeyL").textContent = `${keyLabel} · ${fmt(keyDate, { month: "short", day: "numeric" })}`; }
    else { $("sKey").textContent = "Done"; $("sKeyL").textContent = keyLabel; }
  }

  // ── Size ──
  function nearestObject(g) { return R.objects.reduce((a, b) => Math.abs(b.g - g) < Math.abs(a.g - g) ? b : a); }
  function renderSize() {
    const w = Math.min(40, Math.max(20, ctx.wk));
    const s = R.size.find((x) => x.wk === w);
    const I = window.ILLUS;
    const art = (k, label) => (I && I.has(k)) ? I.svg(k, label) : `<span class="emoji">${R.size.find((z) => z.wk === k).fe}</span>`;
    $("sizeArt").innerHTML = art(w, s.fun);
    $("fruitName").textContent = s.fun;
    $("sizeNums").innerHTML = `<b>${lbOz(s.g)}</b> · ${grams(s.g)} · about ${s.in} in long`;
    $("produceLine").textContent = `In produce terms: ${s.name} ${s.fruit}`;
    $("sizeStrip").innerHTML = [w - 1, w, w + 1].map((k) => {
      const x = R.size.find((z) => z.wk === k);
      if (!x) return `<div class="ss empty"></div>`;
      const tag = k === w ? "This week" : k < w ? "Last week" : "Next week";
      return `<div class="ss${k === w ? " now" : ""}" title="${esc(x.fun)}"><span class="ss-e">${art(k, x.fun)}</span><span class="ss-w">${tag}</span><span class="ss-g">${lbOz(x.g)}</span></div>`;
    }).join("");
  }

  // ── New in the research: one recent finding a day, with prev/next ──
  let nrI = 0;
  function renderResearchFeed(step) {
    const L = window.RESEARCH, card = document.querySelector(".nr");
    if (!L || !L.length) { card.hidden = true; return; }
    if (step === undefined) nrI = dayIndex() % L.length; else nrI = (nrI + step + L.length) % L.length;
    const r = L[nrI];
    $("nrYr").textContent = r.yr; $("nrTag").textContent = r.tag;
    $("nrEv").textContent = EVL[r.ev] || ""; $("nrEv").className = "ev " + (r.ev || "");
    $("nrH").textContent = r.h; $("nrT").textContent = r.t;
    $("nrUs").innerHTML = `<b>For us</b> ${esc(r.us)}`;
    $("nrSrc").textContent = "Source: " + r.src;
    $("nrCount").textContent = `${nrI + 1} of ${L.length}`;
  }

  // ── Newborn playbook: stage table + tabbed tips ──
  let pbTab = "first";
  function renderPlaybook() {
    const PB = window.PLAYBOOK, card = document.querySelector(".pb");
    if (!PB) { card.hidden = true; return; }
    $("pbStages").innerHTML = PB.stages.map((st) => `<div class="pb-stage"><p class="pb-age">${esc(st.age)}</p><p class="pb-head">${esc(st.head)}</p>` +
      st.rows.map(([k, v]) => `<div class="pb-row"><span>${esc(k)}</span><p>${esc(v)}</p></div>`).join("") + `</div>`).join("");
    $("pbTabs").innerHTML = Object.entries(PB.tabs).map(([k, t]) => `<button role="tab" data-pb="${k}" class="${k === pbTab ? "on" : ""}" aria-selected="${k === pbTab}">${esc(t.label)}</button>`).join("");
    $("pbTabs").querySelectorAll("button").forEach((b) => { b.onclick = () => { pbTab = b.dataset.pb; renderPlaybook(); }; });
    $("pbList").innerHTML = PB.tabs[pbTab].items.map((it) => `<li><b>${esc(it.b)}</b><span>${esc(it.t)}</span><em>${esc(it.s)}</em></li>`).join("");
  }

  // ── Claim vs. data: one skeptic claim a day, both sides, with a verdict ──
  const VERDICT = { right: "Skeptics were right", partly: "Partly right", debated: "Genuinely debated", unproven: "No good evidence", wrong: "Data say no" };
  let cvI = 0;
  function renderClaims(step) {
    const C = window.CLAIMS, card = document.querySelector(".cv");
    if (!C) { card.hidden = true; return; }
    if (step === undefined) {
      $("cvStats").innerHTML = C.stats.map((x) => `<div class="cv-stat"><b>${esc(x.n)}</b><span>${esc(x.l)}</span><em>${esc(x.s)}</em></div>`).join("");
      cvI = (dayIndex() * 7) % C.claims.length;
    } else cvI = (cvI + step + C.claims.length) % C.claims.length;
    const c = C.claims[cvI];
    $("cvTopic").textContent = c.topic;
    $("cvVerdict").textContent = VERDICT[c.v] || ""; $("cvVerdict").className = "cv-verdict " + c.v;
    $("cvClaim").textContent = `\u201C${c.claim}\u201D`;
    $("cvHeard").textContent = c.heard; $("cvData").textContent = c.data;
    $("cvUs").innerHTML = `<b>For us</b> ${esc(c.us)}`;
    $("cvSrc").textContent = "Sources: " + c.src;
    $("cvCount").textContent = `${cvI + 1} of ${C.claims.length}`;
  }

  // ── Margot this week: development, abilities, Abbey's side, one thing to try ──
  const EVL = { strong: "Strong data", some: "Some data", practice: "Practice wisdom", descriptive: "Observed norm", resource: "Resource", myth: "Myth check", history: "Lesson from history" };
  function renderWeek() {
    const W = window.WEEKLY; const card = document.querySelector(".wk");
    if (!W) { card.hidden = true; return; }
    const keys = Object.keys(W.weeks).map(Number).sort((a, b) => a - b);
    const w = Math.min(keys[keys.length - 1], Math.max(keys[0], ctx.wk));
    const d = W.weeks[w];
    $("wkBadge").textContent = `Week ${w}`;
    $("wkDoing").textContent = d.doing;
    const earlier = keys.filter((k) => k < w).flatMap((k) => W.weeks[k].new);
    const chips = [...W.base, ...earlier].map((t) => `<span class="wk-chip">${esc(t)}</span>`)
      .concat(d.new.map((t) => `<span class="wk-chip new"><b>New</b> ${esc(t)}</span>`));
    $("wkCan").innerHTML = chips.reverse().join("");
    const nk = keys.find((k) => k > w);
    $("wkNext").innerHTML = nk ? `<span>Coming in week ${nk}:</span> ${esc(W.weeks[nk].new.join(" · "))}` : "";
    $("wkNext").hidden = !nk;
    $("wkMom").textContent = d.mom;
    $("wkTry").textContent = d.try;
    $("wkEv").textContent = EVL[d.ev] || ""; $("wkEv").className = "ev " + (d.ev || "");
    $("wkSrc").textContent = "Sources: " + d.src.join(" · ");
  }

  // ── Tip ──
  let tipIdx = 0, tipList = [];
  function renderTip() {
    const w = ctx.wk;
    tipList = R.tips.filter((t) => w >= t.from && w <= t.to);
    if (!tipList.length) tipList = R.tips;
    tipIdx = Math.floor(TODAY / DAY) % tipList.length;
    const draw = () => {
      const t = tipList[tipIdx];
      $("tipText").textContent = t.t;
      $("tipSrc").textContent = "Source: " + t.s;
      $("tipCount").textContent = `${tipIdx + 1} / ${tipList.length}`;
    };
    $("tipPrev").onclick = () => { tipIdx = (tipIdx - 1 + tipList.length) % tipList.length; draw(); };
    $("tipNext").onclick = () => { tipIdx = (tipIdx + 1) % tipList.length; draw(); };
    draw();
  }

  // ── For the two of you: an expert excerpt, a conversation, a baby basic, a parent hack (each rotates daily) ──
  function renderTogether() {
    const T = window.TOGETHER; if (!T) return;
    const day = Math.floor((TODAY - new Date(2026, 0, 1)) / DAY);
    // Different step sizes (coprime with each list's length) so every item shows once before anything repeats.
    const idx = { expert: day % T.experts.length, talk: (day * 7) % T.talks.length, basic: (day * 5) % T.basics.length, hack: (day * 3) % T.hacks.length };
    const draw = {
      expert() {
        const e = T.experts[idx.expert];
        $("exWho").textContent = e.who; $("exRole").textContent = e.role || "";
        $("exEv").textContent = EVL[e.ev] || ""; $("exEv").className = "ev " + (e.ev || "");
        $("exLine").textContent = e.line ? `\u201C${e.line}\u201D` : ""; $("exLine").hidden = !e.line;
        $("exT").textContent = e.t;
        $("exUs").innerHTML = `<b>For us</b> ${esc(e.us)}`;
        $("exSrc").textContent = "Source: " + e.src;
      },
      talk() { const t = T.talks[idx.talk]; $("tgTalkTag").textContent = t.tag; $("tgTalk").textContent = t.q; },
      basic() {
        const b = T.basics[idx.basic], EV = EVL;
        $("tgBasicTag").textContent = b.tag; $("tgBasic").textContent = b.t;
        $("tgBasicEv").textContent = EV[b.ev] || ""; $("tgBasicEv").className = "ev " + (b.ev || "");
        $("tgBasicNote").textContent = b.note || ""; $("tgBasicNote").hidden = !b.note;
        $("tgBasicSrc").textContent = "Source: " + b.s;
      },
      hack() { const h = T.hacks[idx.hack]; $("tgHackTag").textContent = h.tag; $("tgHack").textContent = h.t; }
    };
    const len = { expert: T.experts.length, talk: T.talks.length, basic: T.basics.length, hack: T.hacks.length };
    Object.keys(draw).forEach((k) => draw[k]());
    document.querySelectorAll(".together [data-next]").forEach((b) => b.addEventListener("click", () => {
      const k = b.dataset.next; idx[k] = (idx[k] + 1) % len[k]; draw[k]();
    }));
  }

  function renderContacts() {
    $("contacts").innerHTML = (P.contacts || []).map((c) => {
      const tel = c.phone ? `<a href="tel:${c.phone.replace(/[^\d+]/g, "")}">${c.phone}</a>` : `<span class="add">add in editor</span>`;
      const map = c.map ? ` <a class="map" href="${esc(c.map)}" target="_blank" rel="noopener">Directions</a>` : "";
      return `<div class="contact"><div><b>${esc(c.label)}</b>${esc(c.who || "")}${map}</div>${tel}</div>`;
    }).join("");
  }

  // ── Charts ──
  function renderCharts() {
    const wkS = Math.min(36, Math.max(22, ctx.wk));
    const sv = R.survival.find((x) => x.wk === wkS);
    const born = ctx.wk >= 37
      ? `Full term. <em>37+ weeks</em> is the finish line.`
      : `Born at ${wkS} weeks, about <em>${Math.round(sv.pct)} in 100</em> babies survive.` +
        `<span class="then">${nextBits(wkS)}</span>`;
    $("survHeadline").innerHTML = born;

    if (activeTab === "surv") {
      Charts.line($("survChart"), {
        height: 280, xDomain: [22, 36], yDomain: [0, 100],
        xTicks: [22, 24, 26, 28, 30, 32, 34, 36], yTicks: [0, 25, 50, 75, 100], yFmt: (v) => v + "%",
        xFmt: (v) => v + "w", todayTick: wkS,
        line: { pts: R.survival.map((r) => ({ x: r.wk, y: r.pct, r })), color: "var(--sage-deep)", dots: true },
        today: ctx.wk <= 36 ? wkS : null, todayLabel: "this week", shadePast: ctx.wk <= 36,
        callout: ctx.wk <= 36 ? { x: wkS, y: sv.pct, label: `${Math.round(sv.pct)}%`, dy: 28 } : null,
        aria: "Survival by week of birth, 22 to 36 weeks, newest US data",
        tip: (p) => `<b>Born at ${p.r.wk} weeks</b><br>${p.r.pct}% survived<br><span class="tt-sub">${p.r.n ? esc(p.r.n) + " · " : ""}${esc((R.survivalSrc || {})[p.r.src] || "")}</span>`
      });
    }
    if (activeTab === "comp") {
      const C = { death: "var(--mauve-dark)", major: "var(--mauve-deep)", minor: "var(--mauve-light)" };
      $("compLegend").innerHTML =
        `<span><i class="sw-death"></i>Did not survive</span>` +
        `<span><i class="sw-major"></i>Major complication</span>` +
        `<span><i class="sw-minor"></i>Minor complication only</span>` +
        `<span><i class="sw-none"></i>None</span>`;
      Charts.stacked($("compChart"), {
        height: 260, today: Math.min(36, Math.max(23, ctx.wk)) === ctx.wk ? ctx.wk : null,
        rows: R.outcomes.map((r) => ({ x: r.wk, r, parts: [
          { key: "death", v: r.death, color: C.death }, { key: "major", v: r.major, color: C.major }, { key: "minor", v: r.minor, color: C.minor }] })),
        tip: (row) => { const r = row.r; return `<b>Born at ${r.wk} weeks</b><br>Did not survive: ${r.death}%<br>Major complication: ${r.major}%<br>Minor only: ${r.minor}%<br>None: ${r.none}%<br><span class="tt-sub">NICHD MFMU, born 2008–11 · most detailed per-week US data</span>`; }
      });
      renderCompDetail();
    }
    if (activeTab === "stay") {
      Charts.bars($("stayChart"), {
        height: 240, today: ctx.wk >= 23 && ctx.wk <= 36 ? ctx.wk : null, yMax: 120, yTicks: [0, 30, 60, 90, 120], yFmt: (v) => v + "d",
        color: "var(--sage)", rows: R.outcomes.map((r) => ({ x: r.wk, v: r.los })),
        tip: (r) => `<b>Born at ${r.x} weeks</b><br>Median ${r.v} days in hospital<br><span class="tt-sub">survivors · NICHD MFMU, born 2008–11</span>`
      });
    }
    renderGrowth();
  }

  function nextBits(w) {
    const pick = [w + 1, 28, 32].filter((x, i, a) => x > w && x <= 36 && a.indexOf(x) === i).slice(0, 2);
    const v = (x) => { const p = R.survival.find((s) => s.wk === x).pct; return p >= 99 ? p.toFixed(1).replace(".0", "") : Math.round(p); };
    return pick.map((x) => `${v(x)} in 100 at ${x} weeks`).join(" · ");
  }

  function renderCompDetail() {
    const w = ctx.wk, el = $("compDetail");
    const metric = (v, l, sub) => `<div class="metric"><div class="v">${v}</div><div class="l">${l}</div>${sub ? `<div class="sub2">${sub}</div>` : ""}</div>`;
    if (w >= 22 && w <= 28) {
      const c = R.complications.find((x) => x.wk === w), L = R.complicationLabels;
      el.innerHTML = `<p class="detail-title">Specific risks if born at ${w} weeks — % of babies who survived (NICHD NRN, 2013–18)</p>` +
        Object.keys(L).map((k) => metric(c[k] + "%", L[k][0], L[k][1])).join("") +
        (w < 28 ? `<p class="detail-title">At 28 weeks these drop to: brain bleed ${R.complications[6].ivh}%, chronic lung disease ${R.complications[6].bpd}%.</p>` : "");
    } else if (w >= 29 && w <= 36) {
      const r = R.outcomes.find((x) => x.wk === w);
      el.innerHTML = `<p class="detail-title">If born at ${w} weeks (NICHD MFMU singletons, born 2008–11; survival has improved since)</p>` +
        metric(r.major + "%", "Major complication", "brain bleed, NEC, BPD, seizures…") +
        metric(r.minor + "%", "Minor only", "mostly breathing help (RDS) or jaundice") +
        metric(r.none + "%", "No complication") +
        metric(r.los + " days", "Typical hospital stay");
    } else {
      el.innerHTML = w >= 37 ? `<p class="detail-title">Full term — preterm complication data no longer apply.</p>` : "";
    }
  }

  function renderGrowthList() { renderGrowth(); }
  function renderGrowth() {
    const band = R.size.map((s) => ({ x: s.wk, lo: s.g * 0.837, hi: s.g * 1.163 }));
    const marks = (P.scans || []).map((s) => {
      const gd = ctx.gaAt(parseDate(s.date));
      return { x: gd / 7, y: s.grams, label: `${wd(gd)} · ${s.grams} g` };
    });
    const typAt = (w) => { const a = R.size.find((s) => s.wk === Math.floor(w)), b = R.size.find((s) => s.wk === Math.floor(w) + 1) || a; return a.g + (b.g - a.g) * (w - Math.floor(w)); };
    const scans = (P.scans || []).map((s) => {
      const gd = ctx.gaAt(parseDate(s.date)), typ = typAt(gd / 7);
      const pct = s.pct ? `${esc(s.pct)} percentile` : `${Math.round(s.grams / typ * 100)}% of typical`;
      const note = s.note ? `<span class="scan-note">${esc(s.note)}</span>` : "";
      return `<li><span><b>${esc(s.label || "Scan")}</b> · ${fmt(parseDate(s.date), { month: "short", day: "numeric" })} · ${wd(gd)}</span><span class="r"><b>${grams(s.grams)}</b> · ${pct}</span>${note}</li>`;
    });
    const nextScan = (S.appts || []).slice().sort((a, b) => a.date.localeCompare(b.date)).find((a) => a.kind === "scan" && parseDate(a.end || a.date) >= TODAY);
    if (nextScan) scans.push(`<li><span><b>Next:</b> ${nextScan.title}</span><span class="r">${nextScan.tbd ? "book by " + fmt(parseDate(nextScan.end || nextScan.date), { month: "short", day: "numeric" }) : fmt(parseDate(nextScan.date), { month: "short", day: "numeric" })}</span></li>`);
    $("scanList").innerHTML = scans.join("");
    Charts.line($("growthChart"), {
      height: 300, xDomain: [20, 40], yDomain: [0, 4500],
      xTicks: [20, 24, 28, 32, 36, 40], yTicks: [0, 1000, 2000, 3000, 4000], yFmt: (v) => v ? v / 1000 + " kg" : "0", xFmt: (v) => v + "w",
      band: { pts: band, color: "var(--sage-mist)" },
      line: { pts: R.size.map((s) => ({ x: s.wk, y: s.g, s })), color: "var(--sage-deep)" },
      marks, today: ctx.ga >= 20 && ctx.ga <= 40 ? ctx.ga : null, todayLabel: "today",
      aria: "Typical fetal weight by week with Margot's scan estimates",
      tip: (p) => `<b>${p.s.wk} weeks</b><br>Typical: ${grams(p.s.g)} (${lbOz(p.s.g)})<br><span class="tt-sub">≈ ${p.s.in} in · Hadlock 50th pct</span>`
    });
  }

  // ── Appointments, checklist, growth list ──
  function renderShared() { renderUpcoming(); renderGrowthList(); }

  // ── Upcoming ──
  function renderUpcoming() {
    const { edd } = ctx;
    const dAt = (wk) => new Date(edd.getTime() - (280 - wk * 7) * DAY);
    const items = (S.appts || []).map((a) => ({ ...a, d: parseDate(a.date), e: a.end ? parseDate(a.end) : null }));
    [[28, "Third trimester begins", "Kick counts start"], [32, "32 weeks", "Survival ~99% if born from here"], [34, "34 weeks", "Late preterm"], [39, "39 weeks", "Full term"]]
      .forEach(([w, t, n]) => items.push({ d: dAt(w), title: t, note: n, kind: "milestone" }));
    const up = items.filter((a) => (a.e || a.d) >= TODAY).sort((a, b) => a.d - b.d || (a.kind === "milestone") - (b.kind === "milestone"));
    const SHOW = 6, extra = Math.max(0, up.length - SHOW);
    const firstReal = up.find((a) => a.kind !== "milestone");
    const open = $("moreBtn").dataset.open === "1";
    $("upcoming").innerHTML = up.map((a, i) => {
      const n = daysBetween(TODAY, a.d), ga = ctx.gaAt(a.d);
      const range = a.e ? `${fmt(a.d, { month: "short", day: "numeric" })} – ${fmt(a.e, { month: "short", day: "numeric" })}` : "";
      const sub = [a.time, a.where, a.note, range, `at ${wd(ga)}`].filter(Boolean).map(esc).join(" · ");
      const when = n <= 0 && a.e ? `<b>Now</b>window open` : n === 0 ? `<b>Today</b>` : `<b>${n}</b>${n === 1 ? "day" : "days"}`;
      return `<li class="kind-${esc(a.kind || "visit")}${a === firstReal ? " kind-next" : ""}"${i >= SHOW && !open ? " data-more hidden" : i >= SHOW ? " data-more" : ""}>` +
        `<div class="date-chip"><div class="m">${fmt(a.d, { month: "short" })}</div><div class="d">${a.d.getDate()}</div></div>` +
        `<div><div class="t-title">${esc(a.title)}${a.tbd ? '<span class="pill">book it</span>' : ""}</div><div class="t-sub">${sub}</div></div>` +
        `<div class="t-when">${when}</div></li>`;
    }).join("");
    const mb = $("moreBtn");
    mb.hidden = !extra; mb.textContent = open ? "Show fewer" : `Show ${extra} more`;
    mb.onclick = () => { mb.dataset.open = mb.dataset.open === "1" ? "" : "1"; renderUpcoming(); };

    const pastAppts = (S.appts || []).filter((a) => parseDate(a.end || a.date) < TODAY && !a.tbd)
      .map((a) => ({ date: a.date, title: a.title, note: [a.where, a.note].filter(Boolean).join(" · ") }));
    $("past").innerHTML = [...(P.past || []), ...pastAppts].sort((a, b) => b.date.localeCompare(a.date)).map((a) => {
      const d = parseDate(a.date);
      return `<li><div class="date-chip"><div class="m">${fmt(d, { month: "short" })}</div><div class="d">${d.getDate()}</div></div><div><div class="t-title">${esc(a.title)}</div><div class="t-sub">${esc(a.note)}</div></div></li>`;
    }).join("");
  }

  // Re-render for the new day at midnight, or when the page comes back after the date changed.
  function scheduleDayRollover() {
    if (qd) return;
    const dayKey = new Date().toDateString();
    const n = new Date(), next = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1, 0, 0, 5);
    setTimeout(() => location.reload(), next - n);
    document.addEventListener("visibilitychange", () => { if (!document.hidden && new Date().toDateString() !== dayKey) location.reload(); });
  }

  // ── Research & questions (from the encrypted data) ──
  function renderResearch() {
    const list = P.research || [], el = $("research");
    el.closest(".card").hidden = !list.length;
    el.innerHTML = list.map((r, i) => {
      const table = r.table ? `<table class="rs-table"><thead><tr>${r.table[0].map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>` +
        r.table.slice(1).map((row) => `<tr>${row.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("") + `</tbody></table>` : "";
      const pts = (r.points || []).length ? `<ul class="rs-points">${r.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
      const ask = (r.ask || []).length ? `<div class="rs-ask"><p class="rs-h">Ask</p><ul>${r.ask.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>` : "";
      const src = (r.sources || []).length ? `<p class="rs-src">Sources: ${r.sources.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join(" · ")}</p>` : "";
      return `<details class="rs"${i === 0 ? " open" : ""}><summary><span class="rs-title">${esc(r.title)}</span><span class="rs-chip ${esc(r.statusKind || "")}">${esc(r.status || "")}</span></summary>` +
        `<div class="rs-body"><p class="rs-lead">${esc(r.lead || "")}</p>${table}${pts}${ask}${src}</div></details>`;
    }).join("");
  }

  function renderSources() {
    $("sources").innerHTML = R.sources.map(([t, u]) => `<li>${t} <a href="${u}" target="_blank" rel="noopener">link</a></li>`).join("");
  }

  boot();
})();
