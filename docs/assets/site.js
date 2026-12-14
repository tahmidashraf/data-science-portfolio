/* Portfolio: neural-constellation hero, typed roles, animated project previews, 3D tilt, timeline progress */
(() => {
  const K = window.KIT, css = K.css;
  const dark = () => document.documentElement.dataset.theme === "dark";

  // ------------------------------------------------ hero: neural constellation with travelling data pulses
  (() => {
    let N = [], E = [], pulses = [], W, H;
    K.hero(document.getElementById("fx"), {
      resize(w, h) {
        W = w; H = h; const n = Math.min(110, Math.floor(w * h / 13000));
        N = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: 1.5 + Math.random() * 2.2, layer: Math.random() }));
        pulses = [];
      },
      draw(c, w, h, t, m) {
        c.clearRect(0, 0, w, h);
        const a1 = dark() ? "124,58,237" : "124,58,237", a2 = "6,182,212";
        for (const p of N) {
          const dx = m.x - p.x, dy = m.y - p.y, d = Math.hypot(dx, dy);
          if (d < 180) { p.vx += dx / d * .015; p.vy += dy / d * .015; }
          p.vx *= .985; p.vy *= .985; p.x += p.vx + Math.sin(t * .3 + p.layer * 9) * .12; p.y += p.vy + Math.cos(t * .27 + p.layer * 7) * .12;
          if (p.x < -20) p.x = w + 20; if (p.x > w + 20) p.x = -20; if (p.y < -20) p.y = h + 20; if (p.y > h + 20) p.y = -20;
        }
        E = [];
        for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) {
          const a = N[i], b = N[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 150) { E.push([a, b]); c.strokeStyle = `rgba(${(i + j) % 2 ? a1 : a2},${(1 - d / 150) * (dark() ? .32 : .22)})`; c.lineWidth = 1; c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); }
        }
        if (E.length && Math.random() < .35 && pulses.length < 40) { const e = E[Math.floor(Math.random() * E.length)]; pulses.push({ a: e[0], b: e[1], t: 0, sp: .012 + Math.random() * .02 }); }
        pulses = pulses.filter(p => (p.t += p.sp) < 1);
        for (const p of pulses) { const x = p.a.x + (p.b.x - p.a.x) * p.t, y = p.a.y + (p.b.y - p.a.y) * p.t;
          const g = c.createRadialGradient(x, y, 0, x, y, 9); g.addColorStop(0, `rgba(${a2},.95)`); g.addColorStop(1, `rgba(${a2},0)`); c.fillStyle = g; c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); }
        for (const p of N) { c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fillStyle = `rgba(${p.layer > .5 ? a1 : a2},${dark() ? .9 : .7})`; c.fill(); }
        if (m.x > 0) { const g = c.createRadialGradient(m.x, m.y, 0, m.x, m.y, 160); g.addColorStop(0, "rgba(124,58,237,.10)"); g.addColorStop(1, "rgba(124,58,237,0)"); c.fillStyle = g; c.beginPath(); c.arc(m.x, m.y, 160, 0, 7); c.fill(); }
      }
    });
  })();

  // ------------------------------------------------ typed roles
  (() => {
    const el = document.getElementById("role"), roles = ["data scientist", "machine learning engineer", "AI engineer", "research engineer"];
    if (!el || K.reduced) return;
    let r = 0, i = roles[0].length, del = true, wait = 60;
    setInterval(() => {
      if (wait-- > 0) return;
      const s = roles[r];
      if (del) { i--; el.textContent = s.slice(0, i); if (i <= 0) { del = false; r = (r + 1) % roles.length; } }
      else { const n = roles[r]; i++; el.textContent = n.slice(0, i); if (i >= n.length) { del = true; wait = 60; } }
    }, 55);
  })();

  // ------------------------------------------------ projects with live mini-animations
  const P = [
    { t: "AirCast", cat: "forecasting", tag: "Time-series forecasting", tool: ["Forecast Studio", "https://tahmidashraf.github.io/air-quality-forecast/tool/"], url: "https://tahmidashraf.github.io/air-quality-forecast/", code: "https://github.com/tahmidashraf/air-quality-forecast",
      d: "Next-day PM2.5 forecasts for 12 Beijing stations, tested on a held-out year and on unseen stations. Its free Forecast Studio backtests Chronos-Bolt and LightGBM on any time series you upload.",
      m: [["17%", "lower error than persistence"], ["79%", "unhealthy days caught"]], s: ["XGBoost", "pandas", "time-based validation", "permutation importance"], fx: "wind" },
    { t: "CallWise", cat: "business", tag: "Campaign targeting", tool: ["Model Auditor", "https://tahmidashraf.github.io/bank-campaign-targeting/tool/"], url: "https://tahmidashraf.github.io/bank-campaign-targeting/", code: "https://github.com/tahmidashraf/bank-campaign-targeting",
      d: "Ranks 41,188 real bank customers by likelihood to subscribe, tested on future calls after a market shift. Its free Model Auditor checks any classifier for calibration, leakage, profit and drift.",
      m: [["54%", "subscribers reached calling 30%"], ["0.748", "AUROC on future calls"]], s: ["logistic regression", "XGBoost", "SHAP", "profit curves"], fx: "stream" },
    { t: "ShopLens", cat: "business", tag: "Customer analytics", tool: ["Customer Analytics", "https://tahmidashraf.github.io/customer-segmentation-clv/tool/"], url: "https://tahmidashraf.github.io/customer-segmentation-clv/", code: "https://github.com/tahmidashraf/customer-segmentation-clv",
      d: "A year of real retail transactions turned into cohorts, segments, churn risk and lifetime value. Its free Customer Analytics tool runs BG/NBD, HDBSCAN and LightGBM on your own transactions.",
      m: [["74.6%", "of revenue from the top 20% of customers"], ["0.743", "churn AUROC on a later date"]], s: ["pandas", "k-means", "logistic regression", "cohort analysis"], fx: "orbit" },
    { t: "CrossSite MedVision", cat: "health", tag: "Medical imaging", url: "https://tahmidashraf.github.io/crosssite-medvision/", code: "https://github.com/tahmidashraf/crosssite-medvision",
      d: "Tests dermoscopy and chest X-ray models on clinics they never saw. Runs fully in the browser with explanation maps and PDF reports.",
      m: [["0.875 → 0.719", "AUROC, pooled vs unseen clinic"], ["10,015", "dermoscopy images"]], s: ["PyTorch", "ONNX Runtime Web", "OpenCV", "bootstrap CIs"], fx: "scan" },
    { t: "SANE Studio", cat: "health", tag: "Biomedical signals", url: "https://tahmidashraf.github.io/sane-studio/studio.html", code: "https://github.com/tahmidashraf/sane-studio",
      d: "Removes subject-level biomarkers from EEG recordings in five file formats and writes the original format back.",
      m: [["5", "EEG formats"], ["OpenNeuro", "tested on real data"]], s: ["FastAPI", "MNE-Python", "signal processing"], fx: "eeg" },
  ];
  const grid = document.getElementById("projgrid");
  const LIVE = P.filter(p => !p.pending);
  LIVE.forEach((p, i) => {
    const el = document.createElement("article"); el.className = "proj rv" + (i % 3 ? " d" + (i % 3) : ""); el.dataset.cat = p.cat;
    el.innerHTML = `<div class="thumb"><canvas></canvas><span class="tag">${p.tag}</span></div><div class="body"><h3>${p.t}</h3><p>${p.d}</p>
      <div class="metric">${p.m.map(([a, b]) => `<span><b>${a}</b>${b}</span>`).join("")}</div><div class="stack">${p.s.map(x => `<span>${x}</span>`).join("")}</div>
      <div class="links"><a class="live" href="${p.url}">Live demo ↗</a>${p.tool ? `<a class="tool" href="${p.tool[1]}">Use on your data</a>` : ""}<a href="${p.code}">Code</a></div></div>`;
    grid.appendChild(el); p.el = el;
    // 3D tilt
    el.addEventListener("pointermove", e => { if (K.reduced) return; const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; el.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`; });
    el.addEventListener("pointerleave", () => el.style.transform = "");
  });
  document.querySelectorAll("#filters button").forEach(b => b.onclick = () => { document.querySelectorAll("#filters button").forEach(x => x.classList.toggle("on", x === b));
    LIVE.forEach(p => p.el.classList.toggle("hide", b.dataset.f !== "all" && p.cat !== b.dataset.f)); });

  // mini animations (one shared loop, only for visible cards)
  const minis = LIVE.map(p => { const cv = p.el.querySelector("canvas"); const st = { cv, p, vis: false, seed: Array.from({ length: 140 }, () => [Math.random(), Math.random(), Math.random()]) };
    new IntersectionObserver(es => st.vis = es[0].isIntersecting).observe(cv); return st; });
  const FX = {
    wind(c, w, h, t, S) { c.fillStyle = dark() ? "rgba(15,22,41,.12)" : "rgba(255,255,255,.14)"; c.fillRect(0, 0, w, h);
      S.seed.forEach(s => { const a = Math.sin(s[0] * 6 + t * .4) + Math.cos(s[1] * 5 - t * .3); s[0] = (s[0] + Math.cos(a) * .0025 + 1) % 1; s[1] = (s[1] + Math.sin(a) * .0025 + 1) % 1;
        const col = s[2] < .3 ? "16,185,129" : s[2] < .6 ? "234,179,8" : s[2] < .85 ? "249,115,22" : "239,68,68"; c.fillStyle = `rgba(${col},.8)`; c.fillRect(s[0] * w, s[1] * h, 2, 2); }); },
    stream(c, w, h, t, S) { c.clearRect(0, 0, w, h); const gx = w * .55, thr = .5 + .15 * Math.sin(t * .6); c.strokeStyle = "rgba(37,99,235,.5)"; c.setLineDash([5, 5]); c.beginPath(); c.moveTo(gx, h * (1 - thr)); c.lineTo(w, h * (1 - thr)); c.stroke(); c.setLineDash([]);
      S.seed.forEach((s, i) => { const x = ((s[0] + t * .06 * (1 + s[1])) % 1) * w, past = x > gx, y = past ? (s[2] > thr ? h * (.1 + (1 - s[2]) * .5) : h * (.6 + (1 - s[2]) * .35)) : h * (.15 + s[1] * .7);
        c.fillStyle = past ? (s[2] > thr ? (s[2] > .7 ? "rgba(16,185,129,.95)" : "rgba(37,99,235,.7)") : "rgba(148,163,184,.6)") : "rgba(148,163,184,.55)"; c.beginPath(); c.arc(x, y, 2.6, 0, 7); c.fill(); }); },
    orbit(c, w, h, t, S) { c.clearRect(0, 0, w, h); const C = [[.25, .35, "124,58,237"], [.72, .3, "6,182,212"], [.3, .75, "16,185,129"], [.75, .72, "249,115,22"]], ph = (Math.sin(t * .5) + 1) / 2;
      S.seed.forEach((s, i) => { const k = i % 4, cx = C[k][0] * w, cy = C[k][1] * h, r = 10 + s[1] * 34, a = s[0] * 6.28 + t * (.3 + s[2] * .5), sx = s[0] * w, sy = s[2] * h;
        const x = sx + (cx + Math.cos(a) * r - sx) * ph, y = sy + (cy + Math.sin(a) * r * .7 - sy) * ph; c.fillStyle = `rgba(${C[k][2]},${.35 + .55 * ph})`; c.beginPath(); c.arc(x, y, 2.4, 0, 7); c.fill(); }); },
    scan(c, w, h, t) { c.clearRect(0, 0, w, h); const cx = w / 2, cy = h / 2; for (let r = 70; r > 0; r -= 7) { c.beginPath(); c.ellipse(cx + Math.sin(r) * 4, cy, r * 1.25, r * .9, .3, 0, 7); c.fillStyle = `rgba(${150 - r},${70 + r / 2},${40 + r / 3},${.08 + (70 - r) / 300})`; c.fill(); }
      const sx = ((t * .35) % 1.2) * w; const g = c.createLinearGradient(sx - 40, 0, sx, 0); g.addColorStop(0, "rgba(6,182,212,0)"); g.addColorStop(1, "rgba(6,182,212,.55)"); c.fillStyle = g; c.fillRect(sx - 40, 0, 40, h);
      c.strokeStyle = "rgba(6,182,212,.9)"; c.beginPath(); c.moveTo(sx, 0); c.lineTo(sx, h); c.stroke(); },
    eeg(c, w, h, t) { c.clearRect(0, 0, w, h); for (let ch = 0; ch < 6; ch++) { const y0 = h * (.15 + ch * .14); c.beginPath();
      for (let x = 0; x <= w; x += 3) { const u = x / w * 14 + t * 2.2 + ch; const v = Math.sin(u) * 6 + Math.sin(u * 2.7 + ch) * 4 + Math.sin(u * 7.1) * 2 * (ch % 2 ? 1 : .4); x ? c.lineTo(x, y0 + v) : c.moveTo(x, y0 + v); }
      c.strokeStyle = `hsla(${260 - ch * 22},80%,${dark() ? 70 : 50}%,.9)`; c.lineWidth = 1.4; c.stroke(); } },
  };
  const loop = now => { const t = now / 1000; minis.forEach(m => { if (!m.vis) return; if (!m.ctx || m.cv.width !== Math.round(m.cv.clientWidth * Math.min(2, devicePixelRatio))) { const r = K.setup(m.cv, m.cv.clientHeight); m.ctx = r.c; m.w = r.w; m.h = r.h; }
      FX[m.p.fx](m.ctx, m.w, m.h, t, m); }); requestAnimationFrame(loop); };
  if (K.reduced) minis.forEach(m => { const r = K.setup(m.cv, m.cv.clientHeight); FX[m.p.fx](r.c, r.w, r.h, 3, m); }); else requestAnimationFrame(loop);

  // ------------------------------------------------ timeline progress line
  const tl = document.getElementById("timeline"), bar = tl.querySelector(".tl-line i");
  addEventListener("scroll", () => { const r = tl.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight * .7 - r.top) / r.height)); bar.style.height = (p * 100) + "%"; }, { passive: true });

  // ------------------------------------------------ marquee + publications
  const tools = ["Python", "pandas", "NumPy", "SQL", "scikit-learn", "XGBoost", "PyTorch", "OpenCV", "MNE-Python", "ONNX", "FastAPI", "Docker", "Git", "Linux", "Spring Boot", "GraphQL", "SHAP", "statsmodels", "time-series", "A/B-style evaluation", "federated learning", "LaTeX"];
  document.getElementById("marquee").innerHTML = [...tools, ...tools].map(x => `<span>${x}</span>`).join("");
  const pubs = [
    ["MethodsX · 2026 · Q1", "LLM-Guided Population-Based Reinforcement Learning: A Scalable Methodology for Adaptive Hyperparameter Optimization", "https://doi.org/10.1016/j.mex.2026.103879"],
    ["IJMEMS · 2026 · Q2", "SAB-Select: Staleness-Aware Burst-Adaptive Client Selection for Federated Learning under Bursty Connectivity", "https://doi.org/10.33889/IJMEMS.2026.11.3.052"],
    ["ICRF · 2026 · accepted", "Decision-Ready Flood Early Warning: Cost-Sensitive Thresholds and Audited Alert Generation", null],
    ["IEEE AiDAS · 2025", "Data Quality Assessment of Distributed Acoustic Sensing for CO₂ Leak Detection Using Machine Learning", "https://doi.org/10.1109/AiDAS67696.2025.11213822"],
  ];
  document.getElementById("pubs").innerHTML = pubs.map(([v, t, u], i) => `<div class="card pub rv${i % 2 ? " d1" : ""}"><span class="venue">${v}</span><h3>${u ? `<a href="${u}">${t}</a>` : t}</h3></div>`).join("");
  document.querySelectorAll("#pubs .rv, #projgrid .rv").forEach(el => K.observe(el));
})();
