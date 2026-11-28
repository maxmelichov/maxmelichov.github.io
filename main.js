// VU meter bridge: each channel plays a BlueTTS sample; its needle follows the real signal
// with VU ballistics (about 300 ms to settle, slight overshoot).
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const MIN_DB = -20, MAX_DB = 3;
  const SWEEP = 43; // degrees either side of vertical
  const REF_DBFS = -16; // 0 VU
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const css = getComputedStyle(document.documentElement);
  const INK = css.getPropertyValue("--ink").trim();
  const PEAK = css.getPropertyValue("--peak").trim();
  const DISPLAY = css.getPropertyValue("--display").trim();

  // VU scales are linear in voltage, which gives the familiar crowded left side.
  const amp = (db) => Math.pow(10, db / 20);
  const angleFor = (db) => {
    const d = Math.max(MIN_DB, Math.min(MAX_DB + 1, db));
    const t = (amp(d) - amp(MIN_DB)) / (amp(MAX_DB) - amp(MIN_DB));
    return -SWEEP + t * 2 * SWEEP;
  };

  const W = 200, H = 132, CX = 100, CY = 150, R = 112;
  const polar = (deg, r) => {
    const a = (deg - 90) * Math.PI / 180;
    return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
  };
  const el = (tag, attrs, parent) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  };
  const arc = (a0, a1, r) => {
    const [x0, y0] = polar(a0, r), [x1, y1] = polar(a1, r);
    return `M${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
  };

  function drawFace(host) {
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, "aria-hidden": "true" });
    el("path", { d: arc(angleFor(MIN_DB), angleFor(0), R), fill: "none", stroke: INK, "stroke-width": 1.4 }, svg);
    el("path", { d: arc(angleFor(0), angleFor(MAX_DB), R), fill: "none", stroke: PEAK, "stroke-width": 5 }, svg);
    const major = [-20, -10, -7, -5, -3, -2, -1, 0, 1, 2, 3];
    const minor = [-19, -18, -17, -16, -15, -14, -13, -12, -11, -9, -8, -6, -4, -2.5, -1.5, -0.5, 0.5, 1.5, 2.5];
    for (const db of minor) {
      const a = angleFor(db), [x0, y0] = polar(a, R), [x1, y1] = polar(a, R + 5);
      const tick = el("line", { x1: x0, y1: y0, x2: x1, y2: y1, stroke: db > 0 ? PEAK : INK, "stroke-width": 1 }, svg);
      if (db < -10) tick.setAttribute("class", "tick-low"); // hidden on phones, where they clot
    }
    for (const db of major) {
      const a = angleFor(db), [x0, y0] = polar(a, R), [x1, y1] = polar(a, R + 9);
      el("line", { x1: x0, y1: y0, x2: x1, y2: y1, stroke: db > 0 ? PEAK : INK, "stroke-width": 1.6 }, svg);
      const [tx, ty] = polar(a, R + 17);
      const t = el("text", { x: tx, y: ty + 3.5, "text-anchor": "middle", fill: db > 0 ? PEAK : INK,
        "font-family": DISPLAY, "font-weight": 700, "font-size": 10.5 }, svg);
      t.textContent = db > 0 ? `+${db}` : String(Math.abs(db));
    }
    el("text", { x: CX, y: 92, "text-anchor": "middle", fill: INK, "font-family": DISPLAY, "font-weight": 800, "font-size": 15, "letter-spacing": 2 }, svg).textContent = "VU";
    const needle = el("g", {}, svg);
    el("line", { x1: CX, y1: CY, x2: CX, y2: CY - R - 6, stroke: INK, "stroke-width": 1.6, "stroke-linecap": "round" }, needle);
    el("rect", { x: 0, y: H - 14, width: W, height: 14, fill: INK }, svg);
    host.appendChild(svg);
    return needle;
  }

  const channels = [...document.querySelectorAll(".channel")].map((btn) => {
    const needle = drawFace(btn.querySelector(".meter"));
    return { btn, needle, x: MIN_DB - 1, v: 0, target: MIN_DB - 1, audio: null, analyser: null, buf: null };
  });

  // Second-order needle: natural frequency and damping chosen for ~300 ms rise and ~1.5% overshoot.
  const WN = 13.5, ZETA = 0.8;
  let last = performance.now(), running = false;
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    let moving = false;
    for (const c of channels) {
      if (c.analyser && c.audio && !c.audio.paused) {
        c.analyser.getFloatTimeDomainData(c.buf);
        let s = 0; for (let i = 0; i < c.buf.length; i++) s += c.buf[i] * c.buf[i];
        const rms = Math.sqrt(s / c.buf.length) || 1e-6;
        c.target = Math.min(MAX_DB + 0.4, 20 * Math.log10(rms) - REF_DBFS);
      }
      const acc = WN * WN * (c.target - c.x) - 2 * ZETA * WN * c.v;
      c.v += acc * dt; c.x += c.v * dt;
      if (reduceMotion) { c.x = c.target; c.v = 0; }
      c.needle.setAttribute("transform", `rotate(${angleFor(c.x).toFixed(2)} ${CX} ${CY})`);
      if (Math.abs(c.v) > 0.01 || Math.abs(c.target - c.x) > 0.01 || (c.audio && !c.audio.paused)) moving = true;
    }
    if (moving) requestAnimationFrame(frame); else running = false;
  }
  const kick = () => { if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); } };
  kick();

  // Power-on: every needle leans toward 0 VU on the same downbeat, then falls back to its pin.
  if (!reduceMotion) {
    setTimeout(() => { channels.forEach((c) => (c.target = -0.5)); kick();
      setTimeout(() => { channels.forEach((c) => { if (!c.audio || c.audio.paused) c.target = MIN_DB - 1; }); kick(); }, 520);
    }, 450);
  }

  let ctx = null;
  let chain = false; // "Play all six" is running
  const text = document.getElementById("scribble-text");
  const gloss = document.getElementById("scribble-gloss");
  const allBtn = document.getElementById("play-all");
  const IDLE = "Press a channel to hear my voice";

  function idle() {
    text.textContent = IDLE; text.classList.add("is-idle");
    text.removeAttribute("dir"); text.removeAttribute("lang"); gloss.textContent = "";
  }
  function setChain(on) {
    chain = on;
    allBtn.classList.toggle("is-on", on);
    allBtn.textContent = on ? "Stop" : "Play all six";
  }
  function stop(c) {
    if (c.audio) { c.audio.pause(); c.audio.currentTime = 0; }
    c.btn.setAttribute("aria-pressed", "false");
    c.target = MIN_DB - 1; kick();
  }
  function stopAll() { channels.forEach(stop); }

  function onEnded(c) {
    stop(c);
    const next = channels[channels.indexOf(c) + 1];
    if (chain && next) { play(next); return; }
    if (chain) setChain(false);
    idle();
  }

  async function play(c) {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") await ctx.resume();
    if (!c.audio) {
      c.audio = new Audio(c.btn.dataset.src);
      c.audio.preload = "auto";
      const src = ctx.createMediaElementSource(c.audio);
      c.analyser = ctx.createAnalyser();
      c.analyser.fftSize = 2048;
      c.buf = new Float32Array(c.analyser.fftSize);
      src.connect(c.analyser); c.analyser.connect(ctx.destination);
      c.audio.addEventListener("ended", () => onEnded(c));
      c.audio.addEventListener("error", () => { stop(c); setChain(false); text.classList.remove("is-idle"); text.textContent = "This sample didn’t load. Try again, or listen on the BlueTTS demo."; gloss.textContent = ""; });
    }
    text.classList.remove("is-idle");
    text.textContent = c.btn.dataset.text;
    text.setAttribute("lang", c.btn.dataset.lang);
    text.setAttribute("dir", c.btn.dataset.dir);
    gloss.textContent = c.btn.dataset.gloss;
    c.btn.setAttribute("aria-pressed", "true");
    try { await c.audio.play(); } catch { stop(c); setChain(false); }
    kick();
  }

  // Pressing a channel ends "Play all six"; pressing the live channel again stops it.
  for (const c of channels) {
    c.btn.addEventListener("click", () => {
      const playing = c.audio && !c.audio.paused;
      setChain(false);
      stopAll();
      if (playing) { idle(); return; }
      play(c);
    });
  }

  allBtn.addEventListener("click", () => {
    const wasOn = chain;
    stopAll();
    if (wasOn) { setChain(false); idle(); return; }
    setChain(true);
    play(channels[0]);
  });
})();
