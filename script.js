/* =========================================================
   Fathima & Abdul Basith — Nikah invitation
   ========================================================= */
(() => {
  "use strict";

  // ---------- Event details (edit here) ----------
  const EVENT = {
    title: "Nikah of Fathima VZ & Abdul Basith",
    start: new Date("2026-12-26T11:30:00+05:30"),
    end: new Date("2026-12-26T14:30:00+05:30"),
    venue: "Glory Palace, Kaipamangalam, Moonnupeedika",
    details: "We joyfully invite you to witness the Nikah of Fathima VZ with Abdul Basith. Your valuable presence and prayers will make this beautiful beginning truly blessed.",
  };
  // Replace with the exact Google Maps share link of the venue if you have it
  const MAP_QUERY = "Glory Palace Kaipamangalam Moonnupeedika";
  const MAP_URL = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(MAP_QUERY);

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- Personalised guest name: ?to=Name ---------- */
  const guest = new URLSearchParams(location.search).get("to");
  if (guest) $("#guestLine").textContent = "Dear " + guest.slice(0, 40) + ", you are invited";

  /* =========================================================
     Falling cherry-blossom petals (canvas)
     ========================================================= */
  const canvas = $("#petals");
  const ctx = canvas.getContext("2d");
  let W = 0, H = 0, dpr = 1;
  const petals = [];
  const COLORS = ["#f6cfcf", "#f3c2c4", "#fadede", "#efb4b8", "#fbe7e4"];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener("resize", resize);
  resize();

  function makePetal(burst = false) {
    const p = {
      x: Math.random() * W,
      y: -20 - Math.random() * H * 0.6,
      s: 5 + Math.random() * 7,
      vy: 0.5 + Math.random() * 0.9,
      vx: 0,
      sway: 0.6 + Math.random() * 1.2,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.04,
      flip: Math.random() * Math.PI * 2,
      vf: 0.02 + Math.random() * 0.04,
      color: COLORS[(Math.random() * COLORS.length) | 0],
      alpha: 0.75 + Math.random() * 0.25,
      life: Infinity,
    };
    if (burst) {
      const a = Math.random() * Math.PI * 2;
      const sp = 3 + Math.random() * 7;
      p.x = W / 2; p.y = H * 0.48;
      p.vx = Math.cos(a) * sp; p.vy = Math.sin(a) * sp - 2;
      p.life = 260 + Math.random() * 120;
    }
    return p;
  }

  function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.scale(1, Math.cos(p.flip) * 0.8 + 0.2);
    ctx.globalAlpha = p.alpha * (p.life < 60 ? p.life / 60 : 1);
    const s = p.s;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.bezierCurveTo(s * 0.9, -s * 0.7, s * 0.7, s * 0.6, 0, s);
    ctx.bezierCurveTo(-s * 0.7, s * 0.6, -s * 0.9, -s * 0.7, 0, -s);
    ctx.fillStyle = p.color;
    ctx.fill();
    // little notch shading
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.9);
    ctx.quadraticCurveTo(s * 0.1, 0, 0, s * 0.8);
    ctx.strokeStyle = "rgba(201,120,125,.25)";
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.restore();
  }

  let ambientTarget = W < 600 ? 10 : 18;
  for (let i = 0; i < ambientTarget; i++) {
    const p = makePetal();
    p.y = Math.random() * H; // start spread out
    petals.push(p);
  }

  let t = 0;
  function loop() {
    t += 1;
    ctx.clearRect(0, 0, W, H);
    for (let i = petals.length - 1; i >= 0; i--) {
      const p = petals[i];
      if (p.life !== Infinity) {
        p.life -= 1;
        p.vx *= 0.97;
        p.vy = p.vy * 0.97 + 0.04;
        if (p.life <= 0) { petals.splice(i, 1); continue; }
      }
      p.x += p.vx + Math.sin(t * 0.012 + p.phase) * p.sway * 0.6 + 0.25;
      p.y += p.vy;
      p.rot += p.vr;
      p.flip += p.vf;
      if (p.life === Infinity && (p.y > H + 20 || p.x > W + 30)) {
        Object.assign(p, makePetal(), { y: -20, x: Math.random() * W * 1.1 - W * 0.1 });
      }
      drawPetal(p);
    }
    requestAnimationFrame(loop);
  }
  if (!reduceMotion) requestAnimationFrame(loop);

  function burst(n = 70) {
    if (reduceMotion) return;
    for (let i = 0; i < n; i++) petals.push(makePetal(true));
  }

  /* =========================================================
     Envelope opening sequence
     ========================================================= */
  const intro = $("#intro");
  const envelope = $("#envelope");
  const seal = $("#seal");
  const main = $("#main");
  let opened = false;

  const wait = (ms) => new Promise((r) => setTimeout(r, reduceMotion ? Math.min(ms, 150) : ms));

  async function openInvite() {
    if (opened) return;
    opened = true;
    intro.classList.add("opened");
    envelope.classList.add("opening");
    playMusic();

    await wait(900);
    envelope.classList.add("flap-back");
    await wait(350);
    envelope.classList.add("rise");
    burst(50);
    await wait(2200);

    // reveal the main invitation
    main.classList.add("show");
    main.setAttribute("aria-hidden", "false");
    document.body.classList.remove("locked");
    intro.classList.add("gone");
    intro.setAttribute("aria-hidden", "true");
    window.scrollTo(0, 0);
    await wait(1300);
    intro.remove();
  }
  seal.addEventListener("click", openInvite);
  envelope.addEventListener("click", openInvite);

  /* ---------- hero: split names into letters, stagger steps ---------- */
  $$(".split").forEach((el, idx) => {
    const text = el.textContent;
    el.textContent = "";
    el.setAttribute("aria-label", text);
    [...text].forEach((c, i) => {
      const s = document.createElement("span");
      s.className = "ch";
      s.textContent = c;
      s.style.setProperty("--i", i);
      s.setAttribute("aria-hidden", "true");
      el.appendChild(s);
    });
    el.style.setProperty("--base", idx === 0 ? "0.9s" : "1.9s");
  });
  const stepDelays = [0.2, 0.45, 1.7, 2.6, 2.85, 3.05, 3.6];
  $$(".hero-step").forEach((el, i) => el.style.setProperty("--d", (stepDelays[i] ?? 3) + "s"));

  /* ---------- scroll reveal ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.18, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el) => io.observe(el));

  /* =========================================================
     Calendar (December 2026)
     ========================================================= */
  (function buildCalendar() {
    const grid = $("#calGrid");
    const y = 2026, m = 11; // December
    const first = new Date(y, m, 1).getDay();
    const days = new Date(y, m + 1, 0).getDate();
    "SMTWTFS".split("").forEach((d) => {
      const el = document.createElement("div");
      el.className = "dow"; el.textContent = d;
      grid.appendChild(el);
    });
    for (let i = 0; i < first; i++) grid.appendChild(document.createElement("div"));
    for (let d = 1; d <= days; d++) {
      const el = document.createElement("div");
      el.className = "d" + (d === 26 ? " hl" : "");
      el.textContent = d;
      if (d === 26) el.setAttribute("aria-label", "26 December — Nikah day");
      grid.appendChild(el);
    }
  })();

  /* ---------- Add to calendar ---------- */
  const fmt = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  $("#gcalBtn").href =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    "&text=" + encodeURIComponent(EVENT.title) +
    "&dates=" + fmt(EVENT.start) + "/" + fmt(EVENT.end) +
    "&location=" + encodeURIComponent(EVENT.venue) +
    "&details=" + encodeURIComponent(EVENT.details + "\n\nLocation: " + MAP_URL);


  /* =========================================================
     Countdown
     ========================================================= */
  const nums = Object.fromEntries($$(".cd .num").map((n) => [n.dataset.unit, n]));
  function setNum(el, v) {
    const s = String(v).padStart(2, "0");
    if (el.textContent !== s) {
      el.textContent = s;
      el.classList.remove("tick"); void el.offsetWidth; el.classList.add("tick");
    }
  }
  let cdTimer;
  function tickCountdown() {
    let diff = EVENT.start - Date.now();
    if (diff <= 0) {
      Object.values(nums).forEach((n) => setNum(n, 0));
      $("#cdDone").hidden = false;
      clearInterval(cdTimer);
      return;
    }
    const day = 864e5, hr = 36e5, min = 6e4;
    setNum(nums.days, Math.floor(diff / day)); diff %= day;
    setNum(nums.hours, Math.floor(diff / hr)); diff %= hr;
    setNum(nums.minutes, Math.floor(diff / min)); diff %= min;
    setNum(nums.seconds, Math.floor(diff / 1000));
  }
  tickCountdown();
  cdTimer = setInterval(tickCountdown, 1000);

  /* =========================================================
     Venue
     ========================================================= */
  $("#dirBtn").href = MAP_URL;

  /* ---------- Share ---------- */
  const shareUrl = location.origin + location.pathname; // without ?to= guest name
  const shareMsg =
    "Assalamu Alaikum! 🌸\nYou are joyfully invited to the Nikah of *Fathima VZ* & *Abdul Basith*\n" +
    "📅 Saturday, 26th December 2026 · 11:30 AM\n📍 Glory Palace, Kaipamangalam, Moonnupeedika\n\n" + shareUrl;
  $("#waBtn").href = "https://wa.me/?text=" + encodeURIComponent(shareMsg);


  /* =========================================================
     Background music
     Browsers block sound until the visitor interacts, so the
     music starts on the seal tap (which is that interaction).
     If anything else is touched first, it starts then instead.
     ========================================================= */
  const audio = $("#bgMusic");
  const musicBtn = $("#musicBtn");
  const MAX_VOL = 0.6;
  let userPaused = false;
  let fadeTimer;

  function fadeTo(target, ms, done) {
    clearInterval(fadeTimer);
    const start = audio.volume, steps = 30, step = (target - start) / steps;
    let n = 0;
    fadeTimer = setInterval(() => {
      n++;
      audio.volume = Math.min(1, Math.max(0, start + step * n));
      if (n >= steps) { clearInterval(fadeTimer); done && done(); }
    }, ms / steps);
  }

  function playMusic() {
    if (userPaused || !audio.paused) return;
    audio.volume = 0;
    const p = audio.play();
    if (p && p.then) {
      p.then(() => {
        musicBtn.classList.add("playing");
        musicBtn.setAttribute("aria-label", "Pause music");
        fadeTo(MAX_VOL, 2500);
        removeGestureListeners();
      }).catch(() => {}); // still blocked — wait for a gesture
    }
  }
  function pauseMusic() {
    musicBtn.classList.remove("playing");
    musicBtn.setAttribute("aria-label", "Play music");
    fadeTo(0, 600, () => audio.pause());
  }

  // 1) try straight away (works on some desktops / returning visitors)
  playMusic();

  // 2) otherwise start on the first interaction anywhere
  const gestures = ["pointerdown", "touchstart", "keydown"];
  const onGesture = () => playMusic();
  function removeGestureListeners() { gestures.forEach((g) => window.removeEventListener(g, onGesture, true)); }
  gestures.forEach((g) => window.addEventListener(g, onGesture, { capture: true, passive: true }));

  musicBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (audio.paused || !musicBtn.classList.contains("playing")) { userPaused = false; playMusic(); }
    else { userPaused = true; pauseMusic(); }
  });

  // pause when the tab is hidden, resume when back
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { if (!audio.paused) { audio.pause(); musicBtn.dataset.resume = "1"; } }
    else if (musicBtn.dataset.resume) { delete musicBtn.dataset.resume; audio.play().catch(() => {}); }
  });

  // hide the button if the file is missing
  audio.addEventListener("error", () => { musicBtn.hidden = true; });
})();
