/* =====================================================
   ✏️  عدّل كلشي من هنا — ما تحتاج تلمس باقي الكود
   ===================================================== */
const CONFIG = {
  name: "حبيبتي",              // اسم الشخص
  from: "حبيبك",               // توقيعك بالنهاية
  since: "2024-02-14T00:00",   // تاريخ بداية علاقتكم (سنة-شهر-يوم)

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

  // صور (اختياري): حط الصور بفولدر photos وضيفها هنا
  // مثال: { src: "photos/1.jpg", caption: "أول صورة إلنا" },
  photos: [],

  question: "تبقين وياي للأبد؟",
  noTexts: ["لا", "متأكدة؟", "فكري زين 🥺", "مستحيل!", "ما تگدرين 😄", "اضغطي إي أحسن"],
  answer: "كنت أدري ❤ وآني إلك… للأبد",

  // الأغاني: حط ملفات mp3 بنفس الفولدر وضيفها هنا
  songs: [
    { title: "أغنيتنا", artist: "", src: "song.mp3" }
    // , { title: "اسم الأغنية", artist: "المغني", src: "song2.mp3" }
  ]
};

/* ===================================================== */

const $ = (s, el = document) => el.querySelector(s);
const nf = new Intl.NumberFormat("ar-EG");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- تعبئة المحتوى ---------- */
$("#heroName").textContent = CONFIG.name;
$("#letterSign").textContent = "— " + CONFIG.from + " ❤";
$("#endFrom").textContent = CONFIG.from;
$("#qText").textContent = CONFIG.question;

const cards = $("#cards");
CONFIG.reasons.forEach((r, i) => {
  const c = document.createElement("button");
  c.className = "card";
  c.type = "button";
  c.innerHTML = `<span class="card__in"><span class="card__front"><b>${nf.format(i + 1)}</b><small>❤</small></span><span class="card__back"></span></span>`;
  c.querySelector(".card__back").textContent = r;
  c.addEventListener("click", e => {
    c.classList.toggle("is-flipped");
    if (c.classList.contains("is-flipped")) burstAt(e.clientX, e.clientY, 8);
  });
  cards.appendChild(c);
});

const tl = $("#timeline");
CONFIG.story.forEach(s => {
  const li = document.createElement("li");
  li.className = "reveal";
  li.innerHTML = `<span class="timeline__date"></span><p></p>`;
  li.querySelector("span").textContent = s.when;
  li.querySelector("p").textContent = s.text;
  tl.appendChild(li);
});

if (CONFIG.photos.length) {
  $("#gallerySec").hidden = false;
  const g = $("#gallery");
  CONFIG.photos.forEach(p => {
    const f = document.createElement("figure");
    f.className = "polaroid";
    f.innerHTML = `<img loading="lazy" alt="" /><figcaption></figcaption>`;
    f.querySelector("img").src = p.src;
    f.querySelector("figcaption").textContent = p.caption || "";
    g.appendChild(f);
  });
}

/* ---------- مؤثرات الكانفس: نجوم + قلوب ---------- */
const cv = $("#fx"), ctx = cv.getContext("2d");
let W, H;
const COLORS = ["#e8577a", "#f5a3b7", "#ff8fab", "#e9c27a", "#fff4ec"];
const stars = [], hearts = [], bursts = [];

function resize() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  cv.width = W * dpr; cv.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resize();
addEventListener("resize", resize);

for (let i = 0; i < 70; i++) stars.push({ x: Math.random(), y: Math.random(), r: Math.random() * 1.3 + .2, t: Math.random() * 6.28, s: Math.random() * .02 + .005 });
const newHeart = (startBottom) => ({
  x: Math.random() * W, y: startBottom ? H + 20 : Math.random() * H,
  size: Math.random() * 10 + 6, vy: Math.random() * .4 + .2,
  sway: Math.random() * 6.28, a: Math.random() * .25 + .1,
  c: COLORS[Math.floor(Math.random() * 3)]
});
for (let i = 0; i < 16; i++) hearts.push(newHeart(false));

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
    const ang = Math.random() * Math.PI * 2, sp = Math.random() * 5 + 2;
    bursts.push({ x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 2, size: Math.random() * 12 + 8,
      rot: Math.random() - .5, vr: (Math.random() - .5) * .1, life: 1, decay: Math.random() * .012 + .01,
      c: COLORS[Math.floor(Math.random() * COLORS.length)] });
  }
}

function loop() {
  ctx.clearRect(0, 0, W, H);
  stars.forEach(s => {
    s.t += s.s;
    ctx.globalAlpha = .25 + Math.sin(s.t) * .25 + .25;
    ctx.fillStyle = "#fff4ec";
    ctx.beginPath(); ctx.arc(s.x * W, s.y * H, s.r, 0, 6.28); ctx.fill();
  });
  hearts.forEach((h, i) => {
    h.y -= h.vy; h.sway += .015;
    if (h.y < -30) hearts[i] = newHeart(true);
    drawHeart(h.x + Math.sin(h.sway) * 18, h.y, h.size, Math.sin(h.sway) * .3, h.c, h.a);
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

// لمسة بأي مكان = قلوب
document.addEventListener("pointerdown", e => {
  if (e.target.closest("button, label, input, .player, a, .gift")) return;
  burstAt(e.clientX, e.clientY, 7);
});

/* ---------- شريط التقدم ---------- */
addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
}, { passive: true });

/* ---------- العدّاد ---------- */
const since = new Date(CONFIG.since);
function tick() {
  let d = Math.max(0, Math.floor((Date.now() - since) / 1000));
  const days = Math.floor(d / 86400); d %= 86400;
  const hrs = Math.floor(d / 3600); d %= 3600;
  const min = Math.floor(d / 60), sec = d % 60;
  $("#cD").textContent = nf.format(days);
  $("#cH").textContent = nf.format(hrs);
  $("#cM").textContent = nf.format(min);
  $("#cS").textContent = nf.format(sec);
}
tick(); setInterval(tick, 1000);

/* ---------- الرسالة: كتابة حرف حرف ---------- */
const letterEl = $("#letterText");
let typed = false, typingDone = false, skipTyping = false;
async function typeLetter() {
  if (typed) return; typed = true;
  for (const para of CONFIG.letter) {
    const p = document.createElement("p");
    p.className = "typing";
    letterEl.appendChild(p);
    for (const ch of para) {
      if (skipTyping) break;
      p.textContent += ch;
      await new Promise(r => setTimeout(r, ch === "،" || ch === "." || ch === "…" ? 260 : 38));
    }
    if (skipTyping) p.textContent = para;
    p.classList.remove("typing");
  }
  typingDone = true;
  $("#paper").classList.add("is-signed");
}
$("#open").addEventListener("change", e => {
  if (e.target.checked) {
    const r = $(".envelope").getBoundingClientRect();
    burstAt(r.left + r.width / 2, r.top + r.height / 2, 18);
    setTimeout(typeLetter, 700);
  }
});
$("#paper").addEventListener("click", () => { if (!typingDone) skipTyping = true; });

/* ---------- ظهور الأقسام ---------- */
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
}), { threshold: .15 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/* ---------- السؤال ---------- */
const arena = $("#arena"), noBtn = $("#no"), yesBtn = $("#yes");
let dodges = 0;
function dodge(e) {
  if (e) e.preventDefault();
  dodges++;
  const a = arena.getBoundingClientRect(), b = noBtn.getBoundingClientRect();
  noBtn.classList.add("is-running");
  noBtn.style.left = Math.random() * (a.width - b.width) + "px";
  noBtn.style.top = Math.random() * (a.height - b.height) + "px";
  noBtn.textContent = CONFIG.noTexts[Math.min(dodges, CONFIG.noTexts.length - 1)];
  yesBtn.style.setProperty("--grow", Math.min(1 + dodges * .12, 1.8));
}
noBtn.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") dodge(e); });
noBtn.addEventListener("pointerdown", dodge);
noBtn.addEventListener("click", dodge);

yesBtn.addEventListener("click", () => {
  $("#question").classList.add("is-answered");
  $("#answer").textContent = CONFIG.answer;
  let n = 0;
  const t = setInterval(() => {
    burstAt(Math.random() * W, Math.random() * H * .6 + H * .1, 22);
    if (++n > 8) clearInterval(t);
  }, 220);
  setTimeout(() => $("#end").scrollIntoView({ behavior: "smooth" }), 2600);
});

/* =====================================================
   مشغّل الأغاني
   ===================================================== */
const audio = new Audio();
audio.preload = "auto";
const songs = CONFIG.songs.map(s => ({ ...s, ok: true }));
let cur = 0;

const player = $("#player"), panel = $("#panel"), fab = $("#fab");
const fmt = t => isFinite(t) ? `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}` : "0:00";

function renderList() {
  const ul = $("#pList");
  ul.innerHTML = "";
  songs.forEach((s, i) => {
    if (!s.ok) return;
    const li = document.createElement("li");
    li.className = i === cur ? "is-current" : "";
    li.innerHTML = `<span class="eq"><i></i><i></i><i></i></span><span class="t"></span><span class="a"></span>`;
    li.querySelector(".t").textContent = s.title;
    li.querySelector(".a").textContent = s.artist || "";
    li.addEventListener("click", () => { load(i); play(); });
    ul.appendChild(li);
  });
  $("#pEmpty").hidden = songs.some(s => s.ok);
}

function load(i) {
  if (!songs.length) return;
  cur = (i + songs.length) % songs.length;
  const s = songs[cur];
  audio.src = s.src;
  audio.loop = songs.filter(x => x.ok).length === 1;
  $("#pTitle").textContent = s.title;
  $("#pArtist").textContent = s.artist || "";
  if ("mediaSession" in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({ title: s.title, artist: s.artist || CONFIG.from });
  }
  renderList();
}

function play() {
  if (!songs.some(s => s.ok)) return;
  audio.play().catch(() => {});
}
function step(dir) {
  const okIdx = songs.map((s, i) => s.ok ? i : -1).filter(i => i > -1);
  if (!okIdx.length) return;
  const pos = okIdx.indexOf(cur);
  load(okIdx[(pos + dir + okIdx.length) % okIdx.length]);
  play();
}

audio.addEventListener("play", () => player.classList.add("is-playing"));
audio.addEventListener("pause", () => player.classList.remove("is-playing"));
audio.addEventListener("ended", () => step(1));
audio.addEventListener("timeupdate", () => {
  $("#pProg").style.width = (audio.currentTime / audio.duration * 100 || 0) + "%";
  $("#pCur").textContent = fmt(audio.currentTime);
});
audio.addEventListener("loadedmetadata", () => $("#pDur").textContent = fmt(audio.duration));
audio.addEventListener("error", () => {
  songs[cur].ok = false;
  renderList();
  const next = songs.findIndex(s => s.ok);
  if (next > -1) { load(next); play(); }
  else { $("#pTitle").textContent = "ماكو أغنية بعد"; $("#pArtist").textContent = ""; }
});

$("#pToggle").addEventListener("click", () => audio.paused ? play() : audio.pause());
$("#pNext").addEventListener("click", () => step(1));
$("#pPrev").addEventListener("click", () => step(-1));
$("#pBar").addEventListener("click", e => {
  const r = e.currentTarget.getBoundingClientRect();
  if (audio.duration) audio.currentTime = ((r.right - e.clientX) / r.width) * audio.duration;
});

function setPanel(open) {
  player.classList.toggle("is-open", open);
  panel.setAttribute("aria-hidden", String(!open));
}
fab.addEventListener("click", () => setPanel(!player.classList.contains("is-open")));
$("#closePanel").addEventListener("click", () => setPanel(false));
document.addEventListener("pointerdown", e => { if (!e.target.closest(".player")) setPanel(false); });

// اختيار أغنية من الجهاز
$("#pPick").addEventListener("change", e => {
  const files = [...e.target.files];
  if (!files.length) return;
  const first = songs.length;
  files.forEach(f => songs.push({ title: f.name.replace(/\.[^.]+$/, ""), artist: "من جهازك", src: URL.createObjectURL(f), ok: true }));
  load(first); play();
  e.target.value = "";
});

if ("mediaSession" in navigator) {
  navigator.mediaSession.setActionHandler("play", play);
  navigator.mediaSession.setActionHandler("pause", () => audio.pause());
  navigator.mediaSession.setActionHandler("nexttrack", () => step(1));
  navigator.mediaSession.setActionHandler("previoustrack", () => step(-1));
}

load(0);
play(); // إذا المتصفح يسمح تشتغل فوراً

/* ---------- فتح الهدية ---------- */
const gift = $("#gift");
function openGift() {
  if (gift.classList.contains("is-open")) return;
  play();
  gift.classList.add("is-open");
  setTimeout(() => burstAt(W / 2, H / 2, 60), 350);
  setTimeout(() => { document.body.classList.remove("locked"); }, 500);
  setTimeout(() => gift.remove(), 1600);
}
gift.addEventListener("click", openGift);
gift.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") openGift(); });
if (location.search.includes("skip")) { gift.remove(); document.body.classList.remove("locked"); }
