/* =====================================================
   الإعدادات الافتراضية (تتعدل مباشرة من زر "تعديل" بالموقع)
   ===================================================== */
const DEFAULT_CONFIG = {
  name: "حبيبتي",
  from: "حبيبك",
  heroLine: "بعالم كامل بيه ملايين الناس…\nاخترتك إنتِ",
  since: "2024-02-14",

  letter: [
    "من أول يوم شفتك بيه، حسّيت الدنيا صارت أهدى وأحلى.",
    "إنتِ الضحكة اللي أنتظرها كل يوم، والأمان اللي أرجعله من كل تعب.",
    "ما أعرف شلون أوصفلك قد إيش أحبك، فسويتلك هالمكان الصغير حتى يبقى يذكّرك… إنك دائماً ببالي."
  ],

  reasons: [
    "لأن ضحكتك تخلي يومي كله حلو",
    "لأنك تفهميني بدون ما أحچي",
    "لأن وياك أحس إني ببيتي",
    "لأن قلبك أطيب قلب شفته",
    "لأنك تحملتي جنوني 😄",
    "ولأنك… إنتِ، وهذا يكفي"
  ],

  story: [
    { when: "أول لقاء",          text: "اليوم اللي تغيّر بيه كلشي." },
    { when: "أول كلمة \"أحبك\"", text: "قلبي ضرب أسرع من أي وقت." },
    { when: "أحلى سفرة",         text: "ضحكنا لحد ما تعبنا." },
    { when: "اليوم",             text: "وبعدني أحبك أكثر من أمس." }
  ],

  question: "تبقين وياي للأبد؟",
  noTexts: ["لا", "متأكدة؟", "فكري زين 🥺", "مستحيل!", "ما تگدرين 😄", "اضغطي إي أحسن"],
  answer: "كنت أدري ❤ وآني إلك… للأبد",
  endBig: "أحبك",
  endSmall: "اليوم، باچر، ودائماً",

  urlSongs: [],
  pinnedSongId: "repo-song"
};

const STORAGE_KEY = "loveGift_v2";
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* =====================================================
   إشعار سريع (Toast)
   ===================================================== */
let toastTimer;
function showToast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-show"), 2600);
}

/* =====================================================
   تشفير وفك رابط المشاركة (#gift=...)
   ===================================================== */
function encodeShareData(cfg) {
  const payload = {
    n: cfg.name,
    f: cfg.from,
    h: cfg.heroLine,
    s: cfg.since,
    l: cfg.letter,
    r: cfg.reasons,
    t: cfg.story,
    q: cfg.question,
    a: cfg.answer,
    eb: cfg.endBig,
    es: cfg.endSmall,
    p: cfg.pinnedSongId
  };
  if (cfg.urlSongs && cfg.urlSongs.length) {
    payload.u = cfg.urlSongs.map(x => ({ id: x.id, title: x.title, src: x.src }));
  }
  const bytes = new TextEncoder().encode(JSON.stringify(payload));
  let bin = "";
  bytes.forEach(b => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodeShareData(hash) {
  const m = hash.match(/gift=([A-Za-z0-9_-]+)/);
  if (!m) return null;
  try {
    let b64 = m[1].replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4) b64 += "=";
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const d = JSON.parse(new TextDecoder().decode(bytes));
    return {
      ...DEFAULT_CONFIG,
      name: d.n || DEFAULT_CONFIG.name,
      from: d.f || DEFAULT_CONFIG.from,
      heroLine: d.h || DEFAULT_CONFIG.heroLine,
      since: d.s || DEFAULT_CONFIG.since,
      letter: Array.isArray(d.l) && d.l.length ? d.l : DEFAULT_CONFIG.letter,
      reasons: Array.isArray(d.r) && d.r.length ? d.r : DEFAULT_CONFIG.reasons,
      story: Array.isArray(d.t) && d.t.length ? d.t : DEFAULT_CONFIG.story,
      question: d.q || DEFAULT_CONFIG.question,
      answer: d.a || DEFAULT_CONFIG.answer,
      endBig: d.eb || DEFAULT_CONFIG.endBig,
      endSmall: d.es || DEFAULT_CONFIG.endSmall,
      urlSongs: Array.isArray(d.u) ? d.u : [],
      pinnedSongId: d.p || DEFAULT_CONFIG.pinnedSongId
    };
  } catch {
    return null;
  }
}

/* =====================================================
   تخزين IndexedDB للأغاني والصور المرفوعة من الجهاز
   ===================================================== */
const DB = {
  _db: null,
  open() {
    if (this._db) return Promise.resolve(this._db);
    return new Promise(resolve => {
      try {
        const req = indexedDB.open("loveGiftDB", 1);
        req.onupgradeneeded = () => {
          const d = req.result;
          if (!d.objectStoreNames.contains("songs")) d.createObjectStore("songs", { keyPath: "id" });
          if (!d.objectStoreNames.contains("photos")) d.createObjectStore("photos", { keyPath: "id" });
        };
        req.onsuccess = () => { this._db = req.result; resolve(this._db); };
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  },
  async getAll(store) {
    const d = await this.open();
    if (!d) return [];
    return new Promise(res => {
      const tx = d.transaction(store, "readonly");
      const req = tx.objectStore(store).getAll();
      req.onsuccess = () => res(req.result || []);
      req.onerror = () => res([]);
    });
  },
  async put(store, item) {
    const d = await this.open();
    if (!d) return;
    return new Promise(res => {
      const tx = d.transaction(store, "readwrite");
      tx.objectStore(store).put(item);
      tx.oncomplete = () => res(true);
      tx.onerror = () => res(false);
    });
  },
  async del(store, id) {
    const d = await this.open();
    if (!d) return;
    return new Promise(res => {
      const tx = d.transaction(store, "readwrite");
      tx.objectStore(store).delete(id);
      tx.oncomplete = () => res(true);
      tx.onerror = () => res(false);
    });
  },
  async clear(store) {
    const d = await this.open();
    if (!d) return;
    return new Promise(res => {
      const tx = d.transaction(store, "readwrite");
      tx.objectStore(store).clear();
      tx.oncomplete = () => res(true);
      tx.onerror = () => res(false);
    });
  }
};

/* =====================================================
   تحميل الحالة (رابط مشترك أو محفوظ محلياً)
   ===================================================== */
const sharedConfig = decodeShareData(location.hash);
const isSharedView = Boolean(sharedConfig) && !location.search.includes("edit=1");

function loadSavedConfig() {
  if (sharedConfig) return structuredClone(sharedConfig);
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_CONFIG);
    const parsed = JSON.parse(raw);
    return { ...structuredClone(DEFAULT_CONFIG), ...parsed };
  } catch {
    return structuredClone(DEFAULT_CONFIG);
  }
}

let state = loadSavedConfig();
let localPhotos = [];

function persistState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
}

if (isSharedView) {
  $("#editFab").hidden = true;
}

// 5 ضغطات على التوقيع بالأسفل تفتح زر التعديل حتى بالرابط المشترك
let secretTaps = 0, secretTimer;
$("#endFrom").addEventListener("click", () => {
  secretTaps++;
  clearTimeout(secretTimer);
  secretTimer = setTimeout(() => (secretTaps = 0), 1800);
  if (secretTaps >= 5) {
    secretTaps = 0;
    $("#editFab").hidden = false;
    showToast("تم إظهار زر التعديل ✏️");
  }
});

/* =====================================================
   مؤثرات الكانفس: نجوم + قلوب
   ===================================================== */
const cv = $("#fx"), ctx = cv.getContext("2d");
let W = innerWidth, H = innerHeight;
const COLORS = ["#f05c81", "#f9b8c8", "#ff8fab", "#f1cc83", "#fff8f2"];
const stars = [], hearts = [], bursts = [];

function resize() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  cv.width = W * dpr; cv.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resize();
addEventListener("resize", resize);

for (let i = 0; i < 65; i++) {
  stars.push({ x: Math.random(), y: Math.random(), r: Math.random() * 1.2 + .25, t: Math.random() * 6.28, s: Math.random() * .018 + .004 });
}
const newHeart = startBottom => ({
  x: Math.random() * W, y: startBottom ? H + 20 : Math.random() * H,
  size: Math.random() * 10 + 6, vy: Math.random() * .38 + .18,
  sway: Math.random() * 6.28, a: Math.random() * .22 + .08,
  c: COLORS[Math.floor(Math.random() * 3)]
});
for (let i = 0; i < 15; i++) hearts.push(newHeart(false));

function drawHeart(x, y, s, rot, color, alpha) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(rot);
  ctx.globalAlpha = alpha; ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -s * .25);
  ctx.bezierCurveTo(0, -s * .5, -s * .5, -s * .5, -s * .5, -s * .25);
  ctx.bezierCurveTo(-s * .5, s * .05, 0, s * .3, 0, s * .5);
  ctx.bezierCurveTo(0, s * .3, s * .5, s * .05, s * .5, -s * .25);
  ctx.bezierCurveTo(s * .5, -s * .5, 0, -s * .5, 0, -s * .25);
  ctx.fill();
  ctx.restore();
}

function burstAt(x, y, n = 14) {
  if (reduceMotion) return;
  for (let i = 0; i < n; i++) {
    const ang = Math.random() * Math.PI * 2, sp = Math.random() * 4.8 + 1.8;
    bursts.push({
      x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 2,
      size: Math.random() * 11 + 7, rot: Math.random() - .5, vr: (Math.random() - .5) * .1,
      life: 1, decay: Math.random() * .013 + .01, c: COLORS[Math.floor(Math.random() * COLORS.length)]
    });
  }
}

function loop() {
  ctx.clearRect(0, 0, W, H);
  stars.forEach(s => {
    s.t += s.s;
    ctx.globalAlpha = .2 + Math.sin(s.t) * .25 + .25;
    ctx.fillStyle = "#fff8f2";
    ctx.beginPath(); ctx.arc(s.x * W, s.y * H, s.r, 0, 6.28); ctx.fill();
  });
  hearts.forEach((h, i) => {
    h.y -= h.vy; h.sway += .014;
    if (h.y < -30) hearts[i] = newHeart(true);
    drawHeart(h.x + Math.sin(h.sway) * 16, h.y, h.size, Math.sin(h.sway) * .3, h.c, h.a);
  });
  for (let i = bursts.length - 1; i >= 0; i--) {
    const b = bursts[i];
    b.x += b.vx; b.y += b.vy; b.vy += .12; b.vx *= .99; b.rot += b.vr; b.life -= b.decay;
    if (b.life <= 0) { bursts.splice(i, 1); continue; }
    drawHeart(b.x, b.y, b.size, b.rot, b.c, b.life);
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(loop);
}
if (!reduceMotion) loop();

document.addEventListener("pointerdown", e => {
  if (e.target.closest("button, label, input, textarea, .player, .modal, a, .gift")) return;
  burstAt(e.clientX, e.clientY, 6);
});

/* ---------- شريط التقدم ---------- */
addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
}, { passive: true });

/* ---------- ظهور الأقسام ---------- */
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
}), { threshold: .12 });
$$(".reveal").forEach(el => io.observe(el));

/* =====================================================
   عرض محتوى الصفحة (قابل للتحديث المباشر بعد أي تعديل)
   ===================================================== */
let typingRunId = 0, typingDone = false, skipTyping = false;

function renderLetterInstant() {
  typingRunId++;
  typingDone = true;
  const letterEl = $("#letterText");
  letterEl.innerHTML = "";
  state.letter.forEach(para => {
    const p = document.createElement("p");
    p.textContent = para;
    letterEl.appendChild(p);
  });
  $("#paper").classList.add("is-signed");
}

async function typeLetter() {
  const runId = ++typingRunId;
  typingDone = false;
  skipTyping = false;
  const letterEl = $("#letterText");
  letterEl.innerHTML = "";
  $("#paper").classList.remove("is-signed");

  for (const para of state.letter) {
    if (runId !== typingRunId) return;
    const p = document.createElement("p");
    p.className = "typing";
    letterEl.appendChild(p);
    for (const ch of para) {
      if (runId !== typingRunId) return;
      if (skipTyping) break;
      p.textContent += ch;
      await new Promise(r => setTimeout(r, ch === "،" || ch === "." || ch === "…" ? 220 : 34));
    }
    if (runId !== typingRunId) return;
    if (skipTyping) p.textContent = para;
    p.classList.remove("typing");
  }
  typingDone = true;
  $("#paper").classList.add("is-signed");
}

function renderContent() {
  $("#heroName").textContent = state.name;
  $("#heroLine").textContent = state.heroLine;
  $("#letterSign").textContent = "— " + state.from + " ❤";
  $("#qText").textContent = state.question;
  $("#endBig").textContent = state.endBig;
  $("#endSmall").textContent = state.endSmall;
  $("#endFrom").textContent = state.from;

  if ($("#question").classList.contains("is-answered")) {
    $("#answer").textContent = state.answer;
  }

  // الكروت
  const cards = $("#cards");
  cards.innerHTML = "";
  state.reasons.forEach((r, i) => {
    const c = document.createElement("button");
    c.className = "card";
    c.type = "button";
    c.innerHTML = `<span class="card__in"><span class="card__front"><b>${i + 1}</b><small>❤</small></span><span class="card__back"></span></span>`;
    c.querySelector(".card__back").textContent = r;
    c.addEventListener("click", e => {
      c.classList.toggle("is-flipped");
      if (c.classList.contains("is-flipped")) burstAt(e.clientX, e.clientY, 8);
    });
    cards.appendChild(c);
  });

  // الحكاية
  const tl = $("#timeline");
  tl.innerHTML = "";
  state.story.forEach(s => {
    const li = document.createElement("li");
    li.className = "reveal is-visible";
    li.innerHTML = `<div class="timeline__card"><span class="timeline__date"></span><p></p></div>`;
    li.querySelector(".timeline__date").textContent = s.when;
    li.querySelector("p").textContent = s.text;
    tl.appendChild(li);
  });

  // الصور
  const gSec = $("#gallerySec");
  const g = $("#gallery");
  g.innerHTML = "";
  if (localPhotos.length && !isSharedView) {
    gSec.hidden = false;
    gSec.classList.add("is-visible");
    localPhotos.forEach(p => {
      const f = document.createElement("figure");
      f.className = "polaroid";
      f.innerHTML = `<img loading="lazy" alt="" /><figcaption></figcaption>`;
      f.querySelector("img").src = p.dataUrl;
      f.querySelector("figcaption").textContent = p.caption || "";
      g.appendChild(f);
    });
  } else {
    gSec.hidden = true;
  }

  // تحديث نص الرسالة لو كانت مفتوحة بالفعل
  if ($("#open").checked) {
    renderLetterInstant();
  }

  tick();
}

/* ---------- العدّاد ---------- */
function tick() {
  const since = new Date((state.since || "2024-02-14") + "T00:00:00");
  let d = isNaN(since) ? 0 : Math.max(0, Math.floor((Date.now() - since) / 1000));
  const days = Math.floor(d / 86400); d %= 86400;
  const hrs = Math.floor(d / 3600); d %= 3600;
  const min = Math.floor(d / 60), sec = d % 60;
  $("#cD").textContent = String(days);
  $("#cH").textContent = String(hrs);
  $("#cM").textContent = String(min);
  $("#cS").textContent = String(sec);
}
setInterval(tick, 1000);

/* ---------- فتح الرسالة ---------- */
$("#open").addEventListener("change", e => {
  if (e.target.checked) {
    const r = $(".envelope").getBoundingClientRect();
    burstAt(r.left + r.width / 2, r.top + r.height / 2, 18);
    setTimeout(typeLetter, 550);
  }
});
$("#paper").addEventListener("click", () => { if (!typingDone) skipTyping = true; });

/* ---------- السؤال ---------- */
const arena = $("#arena"), noBtn = $("#no"), yesBtn = $("#yes");
let dodges = 0;
function dodge(e) {
  if (e) e.preventDefault();
  dodges++;
  const a = arena.getBoundingClientRect(), b = noBtn.getBoundingClientRect();
  noBtn.classList.add("is-running");
  const maxX = Math.max(8, a.width - b.width - 8);
  const maxY = Math.max(8, a.height - b.height - 8);
  noBtn.style.left = Math.random() * maxX + "px";
  noBtn.style.top = Math.random() * maxY + "px";
  noBtn.textContent = state.noTexts[Math.min(dodges, state.noTexts.length - 1)];
  yesBtn.style.setProperty("--grow", Math.min(1 + dodges * .12, 1.7));
}
noBtn.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") dodge(e); });
noBtn.addEventListener("pointerdown", dodge);
noBtn.addEventListener("click", dodge);

yesBtn.addEventListener("click", () => {
  $("#question").classList.add("is-answered");
  $("#answer").textContent = state.answer;
  let n = 0;
  const t = setInterval(() => {
    burstAt(Math.random() * W, Math.random() * H * .6 + H * .1, 22);
    if (++n > 8) clearInterval(t);
  }, 220);
  setTimeout(() => $("#end").scrollIntoView({ behavior: "smooth" }), 2400);
});

/* =====================================================
   محرك موسيقى رومانسية مدمجة (تعمل بدون أي ملفات)
   ===================================================== */
class RomanticSynth {
  constructor() {
    this.ctx = null;
    this.timer = null;
    this.playing = false;
    this.step = 0;
    this.mode = "box";
    this.startedAt = 0;
    this.elapsed = 0;
    this.onState = () => {};
    this.onTick = () => {};
  }
  ensureCtx() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
  }
  note(freq, dur, vol = 0.08, type = "sine") {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    osc.type = type;
    osc2.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(this.mode === "box" ? 2600 : 1200, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    const g2 = this.ctx.createGain();
    g2.gain.value = this.mode === "box" ? 0.22 : 0.1;

    osc.connect(filter);
    osc2.connect(g2); g2.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now); osc2.start(now);
    osc.stop(now + dur + 0.05); osc2.stop(now + dur + 0.05);
  }
  start(mode = "box") {
    this.stop(true);
    this.ensureCtx();
    if (!this.ctx) return;
    this.mode = mode;
    this.playing = true;
    this.startedAt = Date.now();
    this.onState(true);

    // نغمات دافئة متكررة
    const boxMelody = [
      523.25, 659.25, 783.99, 1046.5, 987.77, 783.99, 659.25, 587.33,
      440.00, 523.25, 659.25, 880.00, 783.99, 659.25, 523.25, 493.88,
      349.23, 440.00, 523.25, 698.46, 659.25, 523.25, 440.00, 392.00,
      392.00, 493.88, 587.33, 783.99, 659.25, 587.33, 493.88, 523.25
    ];
    const pianoChords = [
      [261.63, 329.63, 392.00, 493.88],
      [220.00, 261.63, 329.63, 392.00],
      [174.61, 220.00, 261.63, 329.63],
      [196.00, 246.94, 293.66, 392.00]
    ];

    const interval = mode === "box" ? 420 : 1700;
    const playStep = () => {
      if (!this.playing) return;
      if (mode === "box") {
        const f = boxMelody[this.step % boxMelody.length];
        this.note(f, 1.35, 0.075, "sine");
        if (this.step % 8 === 0) this.note(f / 2, 2.2, 0.05, "triangle");
      } else {
        const ch = pianoChords[this.step % pianoChords.length];
        ch.forEach((f, idx) => setTimeout(() => {
          if (this.playing) this.note(f, 2.6, 0.045, "sine");
        }, idx * 95));
      }
      this.step++;
      this.elapsed = (Date.now() - this.startedAt) / 1000;
      this.onTick(this.elapsed);
    };
    playStep();
    this.timer = setInterval(playStep, interval);
  }
  stop(silent = false) {
    this.playing = false;
    clearInterval(this.timer);
    this.timer = null;
    if (!silent) this.onState(false);
  }
}

/* =====================================================
   مشغّل الأغاني + التثبيت (Pinning)
   ===================================================== */
const audio = new Audio();
audio.preload = "auto";
const synth = new RomanticSynth();

let playlist = [];
let curIdx = 0;
let repoSongSrc = "song.m4a";
let repoSongAvailable = true;
let blobUrls = [];
let userUnlockedAudio = false;

const BUILTIN_SONGS = [
  { id: "synth-box", title: "صندوق الموسيقى الرومانسي", artist: "موسيقى هادئة مدمجة", type: "synth", mode: "box" },
  { id: "synth-piano", title: "بيانو ليلي هادئ", artist: "موسيقى هادئة مدمجة", type: "synth", mode: "piano" }
];

const playerEl = $("#player"), panelEl = $("#panel"), fabEl = $("#fab");
const fmt = t => isFinite(t) && t >= 0 ? `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}` : "0:00";

function isAudioPlaying() {
  const s = playlist[curIdx];
  if (!s) return false;
  return s.type === "synth" ? synth.playing : !audio.paused;
}

synth.onState = playing => {
  playerEl.classList.toggle("is-playing", playing);
  if (!playing) $("#pProg").style.width = "0%";
};
synth.onTick = sec => {
  $("#pCur").textContent = fmt(sec);
  $("#pDur").textContent = "∞";
  $("#pProg").style.width = ((sec % 30) / 30 * 100) + "%";
};

async function checkRepoSong() {
  for (const file of ["song.m4a", "song.mp3"]) {
    try {
      const res = await fetch(file, { method: "HEAD" });
      if (res.ok) { repoSongSrc = file; return true; }
    } catch {}
  }
  return false;
}

async function rebuildPlaylist(keepCurrentId = null) {
  const prevId = keepCurrentId || (playlist[curIdx] && playlist[curIdx].id);
  const wasPlaying = isAudioPlaying();
  const localSongs = isSharedView ? [] : await DB.getAll("songs");

  blobUrls.forEach(u => URL.revokeObjectURL(u));
  blobUrls = [];

  const next = [];
  // ١. الأغاني المرفوعة من الجهاز (IndexedDB)
  localSongs.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).forEach(item => {
    const src = URL.createObjectURL(item.blob);
    blobUrls.push(src);
    next.push({ id: item.id, title: item.title, artist: item.artist || "محفوظة على جهازك", type: "local", src });
  });
  // ٢. الأغاني المضافة بروابط مباشرة
  (state.urlSongs || []).forEach(item => {
    next.push({ id: item.id, title: item.title || "أغنية برابط", artist: "رابط مباشر", type: "url", src: item.src });
  });
  // ٣. الأغنية المدمجة الثابتة بالموقع
  if (repoSongAvailable) {
    next.push({ id: "repo-song", title: "أغنيتنا", artist: "مرفوعة بالموقع", type: "repo", src: repoSongSrc });
  }
  // ٤. الموسيقى الرومانسية المدمجة
  BUILTIN_SONGS.forEach(b => next.push({ ...b }));

  playlist = next;

  // اختيار الأغنية المثبّتة أولاً أو السابقة
  let targetIdx = playlist.findIndex(s => s.id === (keepCurrentId || state.pinnedSongId));
  if (targetIdx === -1 && prevId) targetIdx = playlist.findIndex(s => s.id === prevId);
  if (targetIdx === -1) targetIdx = 0;

  loadTrack(targetIdx, wasPlaying || userUnlockedAudio);
  renderEditorSongs();
}

function loadTrack(idx, autoPlay = false) {
  if (!playlist.length) return;
  curIdx = (idx + playlist.length) % playlist.length;
  const s = playlist[curIdx];

  synth.stop(true);
  audio.pause();
  audio.removeAttribute("src");
  audio.load();

  $("#pTitle").textContent = s.title;
  $("#pArtist").textContent = s.artist + (s.id === state.pinnedSongId ? " • 📌 مثبّتة" : "");
  $("#pCur").textContent = "0:00";
  $("#pDur").textContent = s.type === "synth" ? "∞" : "0:00";
  $("#pProg").style.width = "0%";

  if (s.type !== "synth") {
    audio.src = s.src;
    audio.loop = true;
  }

  if ("mediaSession" in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({ title: s.title, artist: s.artist || state.from });
  }

  renderPlayerList();
  updatePinnedCard();
  if (autoPlay) playCurrent();
}

function playCurrent() {
  const s = playlist[curIdx];
  if (!s) return;
  if (s.type === "synth") {
    audio.pause();
    synth.start(s.mode);
  } else {
    synth.stop(true);
    audio.play().catch(() => {});
  }
}

function pauseCurrent() {
  synth.stop();
  audio.pause();
}

function stepTrack(dir) {
  if (!playlist.length) return;
  loadTrack(curIdx + dir, true);
}

function pinSong(id, playNow = true) {
  state.pinnedSongId = id;
  if (!isSharedView) persistState();
  const idx = playlist.findIndex(s => s.id === id);
  if (idx > -1) loadTrack(idx, playNow);
  renderPlayerList();
  renderEditorSongs();
  updatePinnedCard();
  showToast("تم تثبيت الأغنية بنجاح 📌");
}

function renderPlayerList() {
  const ul = $("#pList");
  ul.innerHTML = "";
  playlist.forEach((s, i) => {
    const li = document.createElement("li");
    li.className = i === curIdx ? "is-current" : "";
    const isPinned = s.id === state.pinnedSongId;
    li.innerHTML = `<span class="eq"><i></i><i></i><i></i></span><span class="t"></span><button type="button" class="pin-btn ${isPinned ? "is-pinned" : ""}">${isPinned ? "📌 مثبّتة" : "تثبيت"}</button>`;
    li.querySelector(".t").textContent = s.title;
    li.addEventListener("click", e => {
      if (e.target.closest(".pin-btn")) return;
      loadTrack(i, true);
    });
    li.querySelector(".pin-btn").addEventListener("click", e => {
      e.stopPropagation();
      pinSong(s.id, true);
    });
    ul.appendChild(li);
  });
}

function updatePinnedCard() {
  const pinned = playlist.find(s => s.id === state.pinnedSongId) || playlist[0];
  if (!pinned) return;
  $("#edPinnedName").textContent = pinned.title;
  if (pinned.type === "local") {
    $("#edPinnedDesc").textContent = "محفوظة على هذا الجهاز وتشتغل تلقائياً عند فتح الهدية";
    $("#shareNote").textContent = "ملاحظة: رابط المشاركة ينقل كل الكلام المعدّل؛ أما الأغنية المرفوعة من جهازك فتعمل على هذا الجهاز فقط — لتشغيلها على تلفون الشخص الثاني، ثبّت رابط أغنية مباشر أو ارفعها باسم song.mp3 على GitHub.";
  } else if (pinned.type === "url") {
    $("#edPinnedDesc").textContent = "رابط مباشر — تشتغل تلقائياً على هذا الجهاز وعلى أي تلفون بالرابط!";
    $("#shareNote").textContent = "ممتاز! رابط المشاركة ينقل كل الكلام المعدّل + الأغنية المثبّتة ويفتح بدون زر التعديل.";
  } else {
    $("#edPinnedDesc").textContent = "موسيقى مدمجة — تشتغل تلقائياً على هذا الجهاز وعلى أي تلفون بالرابط!";
    $("#shareNote").textContent = "انسخ الرابط ودزه بالواتساب — يفتح عند الشخص بنفس الكلام المعدّل والموسيقى المثبّتة وبدون زر التعديل.";
  }
}

audio.addEventListener("play", () => playerEl.classList.add("is-playing"));
audio.addEventListener("pause", () => { if (!synth.playing) playerEl.classList.remove("is-playing"); });
audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  $("#pProg").style.width = (audio.currentTime / audio.duration * 100) + "%";
  $("#pCur").textContent = fmt(audio.currentTime);
});
audio.addEventListener("loadedmetadata", () => { $("#pDur").textContent = fmt(audio.duration); });
audio.addEventListener("error", () => {
  showToast("تعذّر تشغيل ملف الصوت، جرّب ملف أو رابط ثاني");
});

$("#pToggle").addEventListener("click", () => isAudioPlaying() ? pauseCurrent() : playCurrent());
$("#pNext").addEventListener("click", () => stepTrack(1));
$("#pPrev").addEventListener("click", () => stepTrack(-1));
$("#pBar").addEventListener("click", e => {
  const s = playlist[curIdx];
  if (!s || s.type === "synth" || !audio.duration) return;
  const r = e.currentTarget.getBoundingClientRect();
  const pct = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
  audio.currentTime = pct * audio.duration;
});

function setPanel(open) {
  playerEl.classList.toggle("is-open", open);
  panelEl.setAttribute("aria-hidden", String(!open));
}
fabEl.addEventListener("click", () => setPanel(!playerEl.classList.contains("is-open")));
$("#closePanel").addEventListener("click", () => setPanel(false));
document.addEventListener("pointerdown", e => { if (!e.target.closest(".player")) setPanel(false); });

// إضافة وتثبيت أغنية من الجهاز (من المشغّل أو المحرر)
async function handleLocalSongFiles(fileList) {
  const files = [...fileList];
  if (!files.length) return;
  let lastId = null;
  for (const f of files) {
    const id = "local-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6);
    const title = f.name.replace(/\.[^.]+$/, "");
    await DB.put("songs", { id, title, artist: "محفوظة على جهازك", blob: f, createdAt: Date.now() });
    lastId = id;
  }
  if (lastId) {
    state.pinnedSongId = lastId;
    if (!isSharedView) persistState();
    await rebuildPlaylist(lastId);
    playCurrent();
    showToast("تم إضافة الأغنية وتثبيتها 📌");
  }
}

$("#pPick").addEventListener("change", e => { handleLocalSongFiles(e.target.files); e.target.value = ""; });
$("#edSongPick").addEventListener("change", e => { handleLocalSongFiles(e.target.files); e.target.value = ""; });

// إضافة وتثبيت أغنية من رابط مباشر
async function addAndPinUrlSong(url, customTitle) {
  const clean = (url || "").trim();
  if (!/^https?:\/\/.+/i.test(clean)) {
    showToast("اكتب رابط أغنية صحيح يبدأ بـ https://");
    return;
  }
  const id = "url-" + Date.now().toString(36);
  const title = (customTitle || "").trim() || decodeURIComponent(clean.split("/").pop().split("?")[0]).replace(/\.[^.]+$/, "") || "أغنيتنا";
  state.urlSongs = state.urlSongs || [];
  state.urlSongs.unshift({ id, title, src: clean });
  state.pinnedSongId = id;
  if (!isSharedView) persistState();
  await rebuildPlaylist(id);
  playCurrent();
  showToast("تم تثبيت رابط الأغنية 📌");
}

$("#pUrlAdd").addEventListener("click", () => {
  addAndPinUrlSong($("#pUrlInput").value, "");
  $("#pUrlInput").value = "";
});
$("#edSongUrlBtn").addEventListener("click", () => {
  addAndPinUrlSong($("#edSongUrl").value, $("#edSongUrlTitle").value);
  $("#edSongUrl").value = "";
  $("#edSongUrlTitle").value = "";
});

if ("mediaSession" in navigator) {
  navigator.mediaSession.setActionHandler("play", playCurrent);
  navigator.mediaSession.setActionHandler("pause", pauseCurrent);
  navigator.mediaSession.setActionHandler("nexttrack", () => stepTrack(1));
  navigator.mediaSession.setActionHandler("previoustrack", () => stepTrack(-1));
}

/* =====================================================
   لوحة التعديل المباشر من الموقع
   ===================================================== */
const editorModal = $("#editorModal");

function openEditor() {
  setPanel(false);
  // تعبئة الحقول من الحالة الحالية
  $("#edName").value = state.name;
  $("#edFrom").value = state.from;
  $("#edHeroLine").value = state.heroLine;
  $("#edSince").value = state.since;
  $("#edLetter").value = state.letter.join("\n");
  $("#edQuestion").value = state.question;
  $("#edAnswer").value = state.answer;
  $("#edEndBig").value = state.endBig;
  $("#edEndSmall").value = state.endSmall;

  renderEditorReasons(state.reasons);
  renderEditorStory(state.story);
  renderEditorPhotos();
  renderEditorSongs();
  updatePinnedCard();

  editorModal.classList.add("is-open");
  editorModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("locked");
}

function closeEditor() {
  editorModal.classList.remove("is-open");
  editorModal.setAttribute("aria-hidden", "true");
  if (!$("#gift") || $("#gift").classList.contains("is-open")) {
    document.body.classList.remove("locked");
  }
}

$("#editFab").addEventListener("click", openEditor);
$("#closeEditor").addEventListener("click", closeEditor);
$("#editorBackdrop").addEventListener("click", closeEditor);

// التبويبات
$$(".tab").forEach(tab => tab.addEventListener("click", () => {
  const name = tab.dataset.tab;
  $$(".tab").forEach(t => { t.classList.toggle("is-active", t === tab); t.setAttribute("aria-selected", String(t === tab)); });
  $$(".tab-pane").forEach(p => p.classList.toggle("is-active", p.dataset.pane === name));
}));

// قائمة الأسباب
function renderEditorReasons(list) {
  const wrap = $("#edReasonsList");
  wrap.innerHTML = "";
  list.forEach(text => appendReasonRow(text));
}
function appendReasonRow(text = "") {
  const row = document.createElement("div");
  row.className = "ed-item";
  row.innerHTML = `<input type="text" placeholder="اكتب سبب حبك..." /><button type="button" class="del-btn" aria-label="حذف">✕</button>`;
  row.querySelector("input").value = text;
  row.querySelector(".del-btn").addEventListener("click", () => row.remove());
  $("#edReasonsList").appendChild(row);
}
$("#addReasonBtn").addEventListener("click", () => appendReasonRow(""));

// قائمة الحكاية
function renderEditorStory(list) {
  const wrap = $("#edStoryList");
  wrap.innerHTML = "";
  list.forEach(item => appendStoryRow(item.when, item.text));
}
function appendStoryRow(when = "", text = "") {
  const row = document.createElement("div");
  row.className = "ed-item ed-item--story";
  row.innerHTML = `<input type="text" class="st-when" placeholder="الوقت / العنوان" /><input type="text" class="st-text" placeholder="الذكرى..." /><button type="button" class="del-btn" aria-label="حذف">✕</button>`;
  row.querySelector(".st-when").value = when;
  row.querySelector(".st-text").value = text;
  row.querySelector(".del-btn").addEventListener("click", () => row.remove());
  $("#edStoryList").appendChild(row);
}
$("#addStoryBtn").addEventListener("click", () => appendStoryRow("", ""));

// الصور (ضغط خفيف وحفظ في IndexedDB)
function compressImage(file, maxSide = 900) {
  return new Promise(resolve => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * scale);
      c.height = Math.round(img.height * scale);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = () => { URL.revokeObjectURL(url); resolve(null); };
    img.src = url;
  });
}

function renderEditorPhotos() {
  const wrap = $("#edPhotosList");
  wrap.innerHTML = "";
  localPhotos.forEach(p => {
    const box = document.createElement("div");
    box.className = "ed-photo";
    box.innerHTML = `<img alt="" /><button type="button" class="del-btn" aria-label="حذف">✕</button><input type="text" placeholder="وصف الصورة..." />`;
    box.querySelector("img").src = p.dataUrl;
    const inp = box.querySelector("input");
    inp.value = p.caption || "";
    inp.addEventListener("change", async () => {
      p.caption = inp.value;
      await DB.put("photos", p);
      renderContent();
    });
    box.querySelector(".del-btn").addEventListener("click", async () => {
      await DB.del("photos", p.id);
      localPhotos = localPhotos.filter(x => x.id !== p.id);
      renderEditorPhotos();
      renderContent();
    });
    wrap.appendChild(box);
  });
}

$("#edPhotoPick").addEventListener("change", async e => {
  const files = [...e.target.files];
  for (const f of files) {
    const dataUrl = await compressImage(f);
    if (!dataUrl) continue;
    const item = { id: "ph-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6), dataUrl, caption: "" };
    await DB.put("photos", item);
    localPhotos.push(item);
  }
  e.target.value = "";
  renderEditorPhotos();
  renderContent();
  showToast("تم إضافة الصور بنجاح 📸");
});

// قائمة الأغاني داخل المحرر
function renderEditorSongs() {
  const wrap = $("#edSongsList");
  if (!wrap) return;
  wrap.innerHTML = "";
  playlist.forEach((s, i) => {
    const isPinned = s.id === state.pinnedSongId;
    const row = document.createElement("div");
    row.className = "ed-song" + (isPinned ? " is-pinned" : "");
    row.innerHTML = `
      <div class="ed-song__info"><strong></strong><small></small></div>
      <div class="ed-song__acts">
        <button type="button" class="pill-btn play-one">▶</button>
        <button type="button" class="pill-btn ${isPinned ? "pill-btn--primary" : ""} pin-one">${isPinned ? "📌 مثبّتة" : "تثبيت"}</button>
      </div>`;
    row.querySelector("strong").textContent = s.title;
    row.querySelector("small").textContent = s.artist;
    row.querySelector(".play-one").addEventListener("click", () => loadTrack(i, true));
    row.querySelector(".pin-one").addEventListener("click", () => pinSong(s.id, true));

    if (s.type === "local" || s.type === "url") {
      const del = document.createElement("button");
      del.type = "button";
      del.className = "del-btn";
      del.textContent = "✕";
      del.setAttribute("aria-label", "حذف الأغنية");
      del.addEventListener("click", async () => {
        if (s.type === "local") await DB.del("songs", s.id);
        if (s.type === "url") state.urlSongs = (state.urlSongs || []).filter(u => u.id !== s.id);
        if (state.pinnedSongId === s.id) state.pinnedSongId = "synth-box";
        persistState();
        await rebuildPlaylist();
        showToast("تم حذف الأغنية");
      });
      row.querySelector(".ed-song__acts").appendChild(del);
    }
    wrap.appendChild(row);
  });
}

// قراءة التعديلات من الحقول وتطبيقها
function collectEditsFromForm() {
  state.name = $("#edName").value.trim() || DEFAULT_CONFIG.name;
  state.from = $("#edFrom").value.trim() || DEFAULT_CONFIG.from;
  state.heroLine = $("#edHeroLine").value.trim() || DEFAULT_CONFIG.heroLine;
  state.since = $("#edSince").value || DEFAULT_CONFIG.since;
  const lines = $("#edLetter").value.split(/\n+/).map(x => x.trim()).filter(Boolean);
  state.letter = lines.length ? lines : DEFAULT_CONFIG.letter;
  state.question = $("#edQuestion").value.trim() || DEFAULT_CONFIG.question;
  state.answer = $("#edAnswer").value.trim() || DEFAULT_CONFIG.answer;
  state.endBig = $("#edEndBig").value.trim() || DEFAULT_CONFIG.endBig;
  state.endSmall = $("#edEndSmall").value.trim() || DEFAULT_CONFIG.endSmall;

  const reasons = $$("#edReasonsList input").map(i => i.value.trim()).filter(Boolean);
  state.reasons = reasons.length ? reasons : DEFAULT_CONFIG.reasons;

  const story = $$("#edStoryList .ed-item--story").map(row => ({
    when: row.querySelector(".st-when").value.trim(),
    text: row.querySelector(".st-text").value.trim()
  })).filter(x => x.when || x.text);
  state.story = story.length ? story : DEFAULT_CONFIG.story;
}

$("#saveAllBtn").addEventListener("click", () => {
  collectEditsFromForm();
  persistState();
  renderContent();
  closeEditor();
  burstAt(W / 2, H / 2, 24);
  showToast("تم حفظ وتثبيت التعديلات ✓");
});

// إنشاء رابط المشاركة
function buildShareUrl() {
  collectEditsFromForm();
  persistState();
  renderContent();
  const base = location.href.split("#")[0].split("?")[0];
  return `${base}#gift=${encodeShareData(state)}`;
}

$("#copyShareBtn").addEventListener("click", async () => {
  const url = buildShareUrl();
  try {
    await navigator.clipboard.writeText(url);
    showToast("تم نسخ رابط الإهداء ✓ دزه بالواتساب");
  } catch {
    prompt("انسخ هذا الرابط:", url);
  }
});

$("#waShareBtn").addEventListener("click", () => {
  const url = buildShareUrl();
  const msg = `عندك هدية صغيرة سويتها إلك 🎁❤\n${url}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
});

// معاينة الهدية من البداية
$("#previewGiftBtn").addEventListener("click", () => {
  collectEditsFromForm();
  persistState();
  renderContent();
  closeEditor();
  pauseCurrent();
  scrollTo({ top: 0, behavior: "instant" });
  const g = $("#gift");
  g.hidden = false;
  g.classList.remove("is-open");
  document.body.classList.add("locked");
});

// إعادة الضبط
$("#resetBtn").addEventListener("click", async () => {
  if (!confirm("متأكد تريد ترجع كل الكلام للإعدادات الأصلية؟")) return;
  localStorage.removeItem(STORAGE_KEY);
  await DB.clear("songs");
  await DB.clear("photos");
  localPhotos = [];
  state = structuredClone(DEFAULT_CONFIG);
  await rebuildPlaylist();
  renderContent();
  openEditor();
  showToast("تم الرجوع للإعدادات الأصلية");
});

/* =====================================================
   فتح شاشة الهدية + التشغيل التلقائي
   ===================================================== */
const giftEl = $("#gift");
function openGift() {
  if (giftEl.classList.contains("is-open")) return;
  userUnlockedAudio = true;
  playCurrent();
  giftEl.classList.add("is-open");
  setTimeout(() => burstAt(W / 2, H / 2, 55), 320);
  setTimeout(() => document.body.classList.remove("locked"), 480);
  setTimeout(() => { giftEl.hidden = true; }, 1500);
}
giftEl.addEventListener("click", openGift);
giftEl.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") openGift(); });

/* =====================================================
   التشغيل الأولي
   ===================================================== */
(async function init() {
  renderContent();
  // تجهيز سريع للموسيقى المحلية والمدمجة قبل فحص الشبكة
  if (!isSharedView) {
    localPhotos = await DB.getAll("photos");
    if (localPhotos.length) renderContent();
  }
  await rebuildPlaylist();

  if (location.search.includes("skip")) {
    giftEl.hidden = true;
    giftEl.classList.add("is-open");
    document.body.classList.remove("locked");
  }

  // فحص وجود الأغنية بالموقع فقط لو تغيّر المسار أو الحالة
  const prevAvail = repoSongAvailable, prevSrc = repoSongSrc;
  repoSongAvailable = await checkRepoSong();
  if (repoSongAvailable !== prevAvail || repoSongSrc !== prevSrc) {
    await rebuildPlaylist();
  }
})();
