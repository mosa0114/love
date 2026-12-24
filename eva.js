/* =====================================================
   إعدادات صفحة إيفا الافتراضية (تتعدل مباشرة من الموقع)
   ===================================================== */
const DEFAULT_SONG_SRC = "song.m4a";

const DEFAULT_EVA = {
  name: "إيفوش حب حياتي",
  from: "ميري ته موسى",
  sub: "كل قلب انجمع حول اسمج تفتّح وردة… المسي أي وردة",
  theme: "velvet",
  songUrl: "",
  cardLines: [
    "إيفوش… كل القلوب اللي انجمعت حول اسمج ما تكفي توصف قد إيش إنتِ غالية على قلبي.",
    "حبيت أحوّلها إلك لبوكيه ورد حصرية ما تذبل أبداً، مثل جمالج ومكانتج بحياتي.",
    "دائماً تبقين أجمل صدفة وأحلى كومك تشتك صارلي."
  ],
  roseNotes: [
    "إيفوش… اسمج وحده يخلّي قلبي يبتسم ❤",
    "إنتِ أجمل وردة تفتّحت بحياتي كلها 🌹",
    "كل نبضة بقلبي تنادي باسمك ✨",
    "ضحكتج هي أحلى موسيقى أسمعها كل يوم",
    "وجودك بحياتي نعمة أشكر ربي عليها دائماً 🤲",
    "عيونك فيها سحر ما ينوصف بكلام 💫",
    "معاك حتى اللحظات البسيطة تصير أجمل ذكرى",
    "قلبك أطيب وأجمل قلب عرفته بحياتي",
    "لو يخيّروني بين الدنيا كلها وبينك… أختارك إنتِ ❤",
    "كل تفصيلة صغيرة بيك تخلّيني أحبك أكثر",
    "إنتِ راحتي، وأماني، ومكاني المفضّل",
    "كل ما أشوف وردة حلوة، أتذكّرك فوراً 🌷",
    "وجودك يمّي يهوّن كل تعب الدنيا",
    "يا رب تبقين بجانبي بكل سنيني الجاية 💍",
    "أحبك يا إيفا… اليوم، باچر، وللأبد ❤"
  ]
};

/* =====================================================
   5 لوحات ألوان فاخرة للبوكيه والقلوب
   ===================================================== */
const THEMES = {
  velvet: {
    A: ["#ff7a99", "#cc1842", "#5e051b"],
    AIn: ["#ffa9be", "#ad0f35", "#420312"],
    B: ["#ffe1e9", "#ee789a", "#9e2c50"],
    BIn: ["#fff4f7", "#d6547a", "#761a38"],
    C: ["#ffffff", "#fce9da", "#d4aa92"],
    CIn: ["#fffdf9", "#f3d4c2", "#b4836d"],
    wrap: ["#2c1220", "#190812", "#0c0308"],
    wing: ["#3c182a", "#210b16", "#11040b"],
    ribbon: ["#e33663", "#9f163b", "#5a091f"],
    hearts: ["#ff3868", "#e01645", "#ff88a8", "#f3cd82", "#fff2f5"]
  },
  blush: {
    A: ["#ffdae6", "#ee789f", "#a32e58"],
    AIn: ["#fff1f6", "#da5883", "#781b3d"],
    B: ["#ffebf1", "#f8a9c4", "#c5597e"],
    BIn: ["#fff8fa", "#e681a3", "#993659"],
    C: ["#ffffff", "#fff2e8", "#e2bfb0"],
    CIn: ["#ffffff", "#f5dcd0", "#c49a89"],
    wrap: ["#381728", "#220c18", "#12050c"],
    wing: ["#4a2036", "#2c1120", "#180810"],
    ribbon: ["#eb7fa3", "#bc4b74", "#7b2646"],
    hearts: ["#ff8ab2", "#f05c8b", "#ffd3e2", "#f3cd82", "#ffffff"]
  },
  champagne: {
    A: ["#fffdf7", "#f6e4cc", "#c79e6c"],
    AIn: ["#ffffff", "#ead0ae", "#a17948"],
    B: ["#fff8f2", "#f5d6c3", "#c8957e"],
    BIn: ["#fffcfa", "#e7bda5", "#9c6d59"],
    C: ["#fff4f6", "#f8d9e0", "#ce97a4"],
    CIn: ["#ffffff", "#ecc2cb", "#a56e7b"],
    wrap: ["#261914", "#170e0b", "#0b0604"],
    wing: ["#36241c", "#211510", "#110a07"],
    ribbon: ["#e6c079", "#b78b40", "#73531d"],
    hearts: ["#f3cd82", "#ffe5b0", "#f8d9e0", "#ffffff", "#e5a976"]
  },
  amethyst: {
    A: ["#ecd8ff", "#a855f7", "#581c87"],
    AIn: ["#f7efff", "#8a34dc", "#3a0764"],
    B: ["#f5ebff", "#c48aff", "#7f23cf"],
    BIn: ["#fbf7ff", "#aa57f7", "#5c159a"],
    C: ["#ffffff", "#f4e7fa", "#c8a5d6"],
    CIn: ["#ffffff", "#e6cef2", "#a079b3"],
    wrap: ["#241033", "#150820", "#0a0310"],
    wing: ["#331747", "#1e0c2b", "#100518"],
    ribbon: ["#ab58f7", "#7421b8", "#410c6e"],
    hearts: ["#c48aff", "#a855f7", "#f2dcff", "#f3cd82", "#ffffff"]
  },
  crimson: {
    A: ["#ff6485", "#c8103a", "#580316"],
    AIn: ["#ff9ab0", "#a60b2f", "#3d020f"],
    B: ["#ffffff", "#f7f1ee", "#d0c2bc"],
    BIn: ["#ffffff", "#ece2dc", "#b5a39b"],
    C: ["#ff809b", "#dc1e4a", "#6e0820"],
    CIn: ["#ffb2c2", "#b81239", "#4a0415"],
    wrap: ["#1c0c12", "#10060a", "#070204"],
    wing: ["#2a121b", "#18090f", "#0b0307"],
    ribbon: ["#dc1e4a", "#961031", "#53061a"],
    hearts: ["#e81e4d", "#ffffff", "#ff7c9b", "#f3cd82", "#c8103a"]
  }
};

const STORAGE_KEY = "loveEva_v1";
const SVG_NS = "http://www.w3.org/2000/svg";
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

function svgEl(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
}

/* =====================================================
   إشعار سريع
   ===================================================== */
let toastTimer;
function showToast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("is-show"), 2600);
}

/* =====================================================
   تشفير وفك رابط المشاركة (#eva=...)
   ===================================================== */
function encodeShare(cfg) {
  const p = { n: cfg.name, f: cfg.from, s: cfg.sub, t: cfg.theme, c: cfg.cardLines, r: cfg.roseNotes };
  if (cfg.songUrl) p.u = cfg.songUrl;
  const bytes = new TextEncoder().encode(JSON.stringify(p));
  let bin = "";
  bytes.forEach(b => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function cleanSongUrl(u) {
  const s = (u || "").trim();
  return /^https?:\/\/.+/i.test(s) ? s : "";
}

function decodeShare(hash) {
  const m = hash.match(/eva=([A-Za-z0-9_-]+)/);
  if (!m) return null;
  try {
    let b64 = m[1].replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4) b64 += "=";
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const d = JSON.parse(new TextDecoder().decode(bytes));
    return {
      ...structuredClone(DEFAULT_EVA),
      name: d.n || DEFAULT_EVA.name,
      from: d.f || DEFAULT_EVA.from,
      sub: d.s || DEFAULT_EVA.sub,
      theme: THEMES[d.t] ? d.t : DEFAULT_EVA.theme,
      songUrl: cleanSongUrl(d.u),
      cardLines: Array.isArray(d.c) && d.c.length ? d.c : DEFAULT_EVA.cardLines,
      roseNotes: Array.isArray(d.r) && d.r.length ? d.r : DEFAULT_EVA.roseNotes
    };
  } catch {
    return null;
  }
}

const shared = decodeShare(location.hash);
const isSharedView = Boolean(shared) && !location.search.includes("edit=1");

function loadState() {
  if (shared) return structuredClone(shared);
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_EVA);
    const parsed = JSON.parse(raw);
    parsed.songUrl = cleanSongUrl(parsed.songUrl);
    return { ...structuredClone(DEFAULT_EVA), ...parsed };
  } catch {
    return structuredClone(DEFAULT_EVA);
  }
}

let state = loadState();
function persist() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
}
if (isSharedView) $("#editFab").hidden = true;

/* =====================================================
   توزيع الورود والبيوني الـ 15 على شكل تاج قلبي حصري
   (viewBox: 0 0 480 580)
   ===================================================== */
const BLOOMS_LAYOUT = [
  // الفص العلوي الأيسر والأيمن للقلب الزهري
  { x: 162, y: 128, s: 0.92, type: "B", kind: "peony", rot: -16, delay: 0.24 },
  { x: 318, y: 128, s: 0.92, type: "C", kind: "peony", rot: 16,  delay: 0.28 },
  { x: 114, y: 166, s: 0.86, type: "A", kind: "rose",  rot: -24, delay: 0.36 },
  { x: 366, y: 166, s: 0.86, type: "A", kind: "rose",  rot: 24,  delay: 0.40 },
  { x: 240, y: 146, s: 0.90, type: "C", kind: "peony", rot: 0,   delay: 0.18 },
  // صف التاج الداخلي
  { x: 196, y: 166, s: 0.98, type: "A", kind: "rose",  rot: -8,  delay: 0.22 },
  { x: 284, y: 166, s: 0.98, type: "B", kind: "rose",  rot: 8,   delay: 0.26 },
  // القوس الأوسط العريض
  { x: 96,  y: 224, s: 0.84, type: "B", kind: "peony", rot: -28, delay: 0.50 },
  { x: 384, y: 224, s: 0.84, type: "C", kind: "peony", rot: 28,  delay: 0.54 },
  { x: 164, y: 220, s: 1.05, type: "A", kind: "rose",  rot: -10, delay: 0.32 },
  { x: 316, y: 220, s: 1.05, type: "B", kind: "peony", rot: 10,  delay: 0.36 },
  { x: 240, y: 214, s: 1.16, type: "A", kind: "rose",  rot: 3,   delay: 0.10 }, // الوردة الملكية الوسطى
  // التضييق السفلي للقلب الزهري
  { x: 152, y: 278, s: 0.88, type: "C", kind: "peony", rot: -15, delay: 0.60 },
  { x: 328, y: 278, s: 0.88, type: "A", kind: "rose",  rot: 15,  delay: 0.64 },
  { x: 240, y: 282, s: 1.02, type: "A", kind: "rose",  rot: -4,  delay: 0.44 }
];

const openedRoses = new Set();
let activeRoseIdx = -1;

/* =====================================================
   بناء البوكيه الكوتور الحصرية (SVG)
   ===================================================== */
function drawLeaf(parent, x, y, angle, scale = 1, style = "emerald") {
  const g = svgEl("g", { class: "bloom-item", style: `transition-delay:${(Math.random() * 0.3 + 0.08).toFixed(2)}s` });
  const inner = svgEl("g", { transform: `translate(${x},${y}) rotate(${angle}) scale(${scale})` });
  const fillMap = { emerald: "url(#leafEmerald)", sage: "url(#leafGoldSage)", gold: "url(#leafGolden)" };
  inner.appendChild(svgEl("path", {
    d: "M0,0 C-14,-12 -18,-37 0,-58 C18,-37 14,-12 0,0 Z",
    fill: fillMap[style] || fillMap.emerald,
    stroke: style === "gold" ? "#fff1c255" : "#0e2217",
    "stroke-width": "0.8"
  }));
  inner.appendChild(svgEl("path", {
    d: "M0,-3 L0,-52 M0,-16 L-7,-25 M0,-16 L7,-25 M0,-30 L-6,-38 M0,-30 L6,-38",
    stroke: style === "gold" ? "#fff6d6" : "#98cfa9",
    "stroke-opacity": "0.48",
    "stroke-width": "0.95",
    fill: "none",
    "stroke-linecap": "round"
  }));
  g.appendChild(inner);
  parent.appendChild(g);
}

function drawEucalyptus(parent, x1, y1, cx, cy, x2, y2, leavesCount = 6, goldAccent = false) {
  const g = svgEl("g", { class: "bloom-item", style: "transition-delay:0.18s" });
  g.appendChild(svgEl("path", {
    d: `M${x1},${y1} Q${cx},${cy} ${x2},${y2}`,
    fill: "none",
    stroke: goldAccent ? "#c99b4a" : "#3a6b4f",
    "stroke-width": "2",
    "stroke-linecap": "round"
  }));

  for (let i = 1; i <= leavesCount; i++) {
    const t = i / (leavesCount + 0.45);
    const mt = 1 - t;
    const px = mt * mt * x1 + 2 * mt * t * cx + t * t * x2;
    const py = mt * mt * y1 + 2 * mt * t * cy + t * t * y2;
    const dx = 2 * mt * (cx - x1) + 2 * t * (x2 - cx);
    const dy = 2 * mt * (cy - y1) + 2 * t * (y2 - cy);
    const ang = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
    const r = (1 - t * 0.42) * 9.2;

    [-1, 1].forEach(side => {
      g.appendChild(svgEl("ellipse", {
        cx: px + Math.cos(((ang + side * 52 - 90) * Math.PI) / 180) * (r * 0.88),
        cy: py + Math.sin(((ang + side * 52 - 90) * Math.PI) / 180) * (r * 0.88),
        rx: r * 0.72,
        ry: r * 0.96,
        transform: `rotate(${ang + side * 42} ${px} ${py})`,
        fill: goldAccent ? "url(#leafGolden)" : (side === 1 ? "url(#leafGoldSage)" : "url(#leafEmerald)"),
        opacity: "0.94"
      }));
    });
  }
  parent.appendChild(g);
}

function drawGypso(parent, cx, cy, count = 7, spread = 22) {
  const g = svgEl("g", { class: "bloom-item", style: "transition-delay:0.52s" });
  for (let i = 0; i < count; i++) {
    const ang = (i / count) * Math.PI * 2 + (i % 2) * 0.35;
    const dist = spread * (0.45 + ((i * 37) % 10) / 16);
    const bx = cx + Math.cos(ang) * dist;
    const by = cy + Math.sin(ang) * dist;
    g.appendChild(svgEl("line", { x1: cx, y1: cy, x2: bx, y2: by, stroke: "#8ab39a", "stroke-width": "0.8", "stroke-opacity": "0.55" }));
    g.appendChild(svgEl("circle", { cx: bx, cy: by, r: 3 + (i % 3) * 0.65, fill: "#fffdf9", opacity: "0.95", filter: "url(#pearlGlow)" }));
    g.appendChild(svgEl("circle", { cx: bx, cy: by, r: 1.05, fill: "#f3cd82", opacity: "0.88" }));
  }
  parent.appendChild(g);
}

function drawBud(parent, x, y, angle, type = "A") {
  const g = svgEl("g", { class: "bloom-item", style: "transition-delay:0.42s" });
  const inner = svgEl("g", { transform: `translate(${x},${y}) rotate(${angle})` });
  inner.appendChild(svgEl("path", { d: "M0,6 L0,36", stroke: "#285339", "stroke-width": "2.4", "stroke-linecap": "round" }));
  inner.appendChild(svgEl("path", { d: "M0,-22 C-12,-14 -13,2 0,8 C13,2 12,-14 0,-22 Z", fill: `url(#roseGrad${type})` }));
  inner.appendChild(svgEl("path", { d: "M-2,-20 C-7,-10 -6,2 1,7 C6,2 6,-11 -2,-20 Z", fill: `url(#roseGrad${type}Inner)`, opacity: "0.85" }));
  inner.appendChild(svgEl("path", { d: "M0,9 C-11,5 -12,-5 -8,-10 C-6,-1 -3,4 0,6 C3,4 6,-1 8,-10 C12,-5 11,5 0,9 Z", fill: "url(#leafEmerald)" }));
  g.appendChild(inner);
  parent.appendChild(g);
}

function buildVelvetRosePaths(interactive, type, idx) {
  const gradOuter = `url(#roseGrad${type})`;
  const gradInner = `url(#roseGrad${type}Inner)`;
  for (let i = 0; i < 5; i++) {
    interactive.appendChild(svgEl("path", {
      d: "M0,-4 C-22,-10 -28,-33 -12,-38 C-4,-40 4,-40 12,-38 C28,-33 22,-10 0,-4 Z",
      transform: `rotate(${i * 72})`, fill: gradOuter, stroke: "#ffffff26", "stroke-width": "0.65"
    }));
  }
  for (let i = 0; i < 5; i++) {
    interactive.appendChild(svgEl("path", {
      d: "M0,-2 C-17,-8 -21,-26 -9,-30 C-3,-32 3,-32 9,-30 C21,-26 17,-8 0,-2 Z",
      transform: `rotate(${i * 72 + 36})`, fill: gradInner, stroke: "#ffffff2a", "stroke-width": "0.65"
    }));
  }
  for (let i = 0; i < 4; i++) {
    interactive.appendChild(svgEl("path", {
      d: "M0,0 C-13,-5 -15,-19 -6,-22 C0,-24 6,-22 10,-16 C14,-9 9,-2 0,0 Z",
      transform: `rotate(${i * 90 + 18})`, fill: gradOuter, stroke: "#ffffff30", "stroke-width": "0.6"
    }));
  }
  interactive.appendChild(svgEl("circle", { cx: 0, cy: 0, r: 10.5, fill: gradInner }));
  interactive.appendChild(svgEl("path", {
    d: "M-5,2 C-7,-5 1,-9 6,-4 C10,1 5,8 -1,7 C-6,6 -6,0 -2,-2 C1,-4 4,-1 2,2",
    fill: "none", stroke: "#ffffff66", "stroke-width": "1.55", "stroke-linecap": "round"
  }));
  if (idx % 3 === 0) {
    interactive.appendChild(svgEl("ellipse", { cx: -14, cy: -15, rx: 2.3, ry: 1.5, transform: "rotate(-32 -14 -15)", fill: "#ffffff", opacity: "0.7" }));
  }
}

function buildRuffledPeonyPaths(interactive, type) {
  const gradOuter = `url(#roseGrad${type})`;
  const gradInner = `url(#roseGrad${type}Inner)`;
  // 8 بتلات بيوني خارجية متموجة فاخرة
  for (let i = 0; i < 8; i++) {
    interactive.appendChild(svgEl("path", {
      d: "M0,-4 C-16,-10 -22,-29 -9,-35 C-3,-38 3,-36 9,-35 C22,-29 16,-10 0,-4 Z",
      transform: `rotate(${i * 45})`, fill: gradOuter, stroke: "#ffffff28", "stroke-width": "0.65"
    }));
  }
  // 7 بتلات وسطى متراكبة
  for (let i = 0; i < 7; i++) {
    interactive.appendChild(svgEl("path", {
      d: "M0,-2 C-13,-8 -17,-23 -7,-27 C-2,-29 2,-29 7,-27 C17,-23 13,-8 0,-2 Z",
      transform: `rotate(${i * 51.4 + 22})`, fill: gradInner, stroke: "#ffffff2e", "stroke-width": "0.6"
    }));
  }
  // 6 بتلات داخلية ناعمة
  for (let i = 0; i < 6; i++) {
    interactive.appendChild(svgEl("path", {
      d: "M0,0 C-10,-5 -12,-16 -5,-19 C0,-21 5,-19 8,-14 C11,-8 7,-2 0,0 Z",
      transform: `rotate(${i * 60 + 10})`, fill: gradOuter, stroke: "#ffffff36", "stroke-width": "0.55"
    }));
  }
  // قلب البيوني الذهبي اللؤلؤي
  interactive.appendChild(svgEl("circle", { cx: 0, cy: 0, r: 7.5, fill: "#f6d48b", opacity: "0.9" }));
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    interactive.appendChild(svgEl("circle", { cx: Math.cos(a) * 5, cy: Math.sin(a) * 5, r: 1.6, fill: "#fff7dc" }));
  }
}

function drawBloom(parent, cfg, idx) {
  const outerG = svgEl("g", {
    class: "rose-unit",
    role: "button",
    tabindex: "0",
    "aria-label": `وردة رقم ${idx + 1}`,
    "data-idx": idx
  });
  const bloomG = svgEl("g", { class: "bloom-item", style: `transition-delay:${cfg.delay}s` });
  const posG = svgEl("g", { transform: `translate(${cfg.x},${cfg.y}) rotate(${cfg.rot}) scale(${cfg.s})` });
  const interactive = svgEl("g", { class: "rose-inner", filter: "url(#bloomShadow)" });

  interactive.appendChild(svgEl("circle", { cx: 0, cy: 0, r: 39, class: "rose-ring" }));
  if (cfg.kind === "peony") buildRuffledPeonyPaths(interactive, cfg.type);
  else buildVelvetRosePaths(interactive, cfg.type, idx);

  posG.appendChild(interactive);
  bloomG.appendChild(posG);
  outerG.appendChild(bloomG);

  const activate = () => {
    const r = outerG.getBoundingClientRect();
    selectRose(idx, r.left + r.width / 2, r.top + r.height / 2);
  };
  outerG.addEventListener("click", activate);
  outerG.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activate(); } });
  parent.appendChild(outerG);
}

function buildCoutureBouquet() {
  const stemsBack = $("#stemsBackLayer");
  const foliage = $("#foliageLayer");
  const gypsoBack = $("#gypsoBackLayer");
  const buds = $("#budsLayer");
  const roses = $("#rosesLayer");
  const fairy = $("#fairyWireLayer");
  const gypsoFront = $("#gypsoFrontLayer");
  const stemsBottom = $("#stemsBottomLayer");

  // ١. السيقان
  BLOOMS_LAYOUT.forEach(b => {
    stemsBack.appendChild(svgEl("path", {
      d: `M${b.x},${b.y + 18} Q${(b.x + 240) / 2},${b.y + 98} 240,414`,
      fill: "none", stroke: "url(#stemGrad)", "stroke-width": "4.2", "stroke-linecap": "round"
    }));
  });
  [-16, -9, -2, 4, 10, 16].forEach((dx, i) => {
    stemsBottom.appendChild(svgEl("path", {
      d: `M${240 + dx * 0.45},416 L${240 + dx},${530 + (i % 3) * 8}`,
      stroke: "url(#stemGrad)", "stroke-width": "4.8", "stroke-linecap": "round"
    }));
  });

  // ٢. أوكالبتوس أخضر + أغصان أوكالبتوس ذهبية حصرية
  drawEucalyptus(foliage, 232, 250, 150, 122, 92, 96, 6, false);
  drawEucalyptus(foliage, 248, 250, 330, 122, 388, 96, 6, false);
  drawEucalyptus(foliage, 220, 300, 110, 248, 58, 192, 5, false);
  drawEucalyptus(foliage, 260, 300, 370, 248, 422, 192, 5, false);
  drawEucalyptus(foliage, 236, 200, 186, 110, 148, 72, 4, true);
  drawEucalyptus(foliage, 244, 200, 294, 110, 332, 72, 4, true);

  // ٣. أوراق ورد زمردية وذهبية
  const leaves = [
    [118, 148, -46, 1.05, "emerald"], [362, 148, 46, 1.05, "emerald"],
    [88,  218, -68, 1.04, "sage"],    [392, 218, 68, 1.04, "sage"],
    [112, 290, -84, 0.96, "emerald"], [368, 290, 84, 0.96, "emerald"],
    [194, 106, -20, 0.9,  "gold"],    [286, 106, 20, 0.9,  "gold"],
    [164, 316, -106, 0.85, "sage"],   [316, 316, 106, 0.85, "sage"]
  ];
  leaves.forEach(([x, y, a, s, st]) => drawLeaf(foliage, x, y, a, s, st));

  // ٤. جيبسوفيلا خلفية
  drawGypso(gypsoBack, 132, 108, 7, 22);
  drawGypso(gypsoBack, 348, 108, 7, 22);
  drawGypso(gypsoBack, 80, 196, 7, 20);
  drawGypso(gypsoBack, 400, 196, 7, 20);
  drawGypso(gypsoBack, 240, 104, 6, 18);

  // ٥. 3 براعم أنيقة
  drawBud(buds, 136, 100, -28, "A");
  drawBud(buds, 344, 100, 28, "B");
  drawBud(buds, 240, 96, 0, "C");

  // ٦. الورود والبيوني الـ 15
  BLOOMS_LAYOUT.forEach((cfg, i) => drawBloom(roses, cfg, i));

  // ٧. أضواء الفيري لايت الدافئة داخل البوكيه (توقيع حصري)
  const wireG = svgEl("g", { class: "bloom-item", style: "transition-delay:0.75s" });
  wireG.appendChild(svgEl("path", {
    d: "M122,190 Q175,142 240,180 T358,190 M132,254 Q240,295 348,254",
    fill: "none", stroke: "#f3cd82", "stroke-width": "0.85", "stroke-opacity": "0.45"
  }));
  const bulbs = [
    [130, 152], [198, 130], [282, 130], [350, 152],
    [118, 202], [206, 192], [274, 192], [362, 202],
    [136, 250], [202, 252], [278, 252], [344, 250],
    [240, 174], [240, 310]
  ];
  bulbs.forEach(([bx, by], i) => {
    wireG.appendChild(svgEl("circle", {
      cx: bx, cy: by, r: 3.1,
      fill: "#fff4cc",
      class: "fairy-bulb",
      filter: "url(#fairyGlow)",
      style: `animation-delay:${(i * 0.28).toFixed(2)}s`
    }));
  });
  fairy.appendChild(wireG);

  // ٨. لمسات جيبسوفيلا أمامية
  drawGypso(gypsoFront, 146, 244, 4, 12);
  drawGypso(gypsoFront, 334, 244, 4, 12);
  drawGypso(gypsoFront, 240, 248, 4, 12);
}

/* =====================================================
   تغيير الألوان
   ===================================================== */
function setGradientStops(id, colors) {
  const stops = $$(`#${id} stop`);
  colors.forEach((c, i) => { if (stops[i]) stops[i].setAttribute("stop-color", c); });
}

function applyTheme(key, save = false) {
  const t = THEMES[key] || THEMES.velvet;
  state.theme = key;
  setGradientStops("roseGradA", t.A);
  setGradientStops("roseGradAInner", t.AIn);
  setGradientStops("roseGradB", t.B);
  setGradientStops("roseGradBInner", t.BIn);
  setGradientStops("roseGradC", t.C);
  setGradientStops("roseGradCInner", t.CIn);
  setGradientStops("coutureDark", t.wrap);
  setGradientStops("coutureWing", t.wing);
  setGradientStops("ribbonMain", t.ribbon);

  $$(".swatch").forEach(b => b.classList.toggle("is-active", b.dataset.theme === key));
  if (save && !isSharedView) persist();
}

$$(".swatch").forEach(btn => btn.addEventListener("click", () => {
  applyTheme(btn.dataset.theme, true);
  spawnBurst(W / 2, H * 0.42, 18);
  showToast(`تم تغيير اللون إلى: ${btn.title} 💐`);
}));

/* =====================================================
   محرك كانفس التجمّع القلبي والتحوّل الساحر إلى البوكيه
   ===================================================== */
const cv = $("#morphCanvas");
const ctx = cv.getContext("2d");
let W = innerWidth, H = innerHeight;

// المراحل: GATHERING -> HEART_IDLE -> MORPHING -> BOUQUET
let phase = "GATHERING";
let phaseStart = performance.now();
const morphHearts = [];
const sparkles = [];
const shockwaves = [];
const driftPetals = [];
const bursts = [];

function resizeCanvas() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  cv.width = W * dpr; cv.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (phase === "GATHERING" || phase === "HEART_IDLE") {
    recomputeHeartTargets();
  }
}

function heartPoint(t, scale, cx, cy) {
  const s = Math.sin(t);
  const x = 16 * s * s * s;
  const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
  return { x: cx + x * scale, y: cy + y * scale };
}

function currentColors() {
  return (THEMES[state.theme] || THEMES.velvet).hearts;
}

function buildMorphHearts() {
  morphHearts.length = 0;
  const pal = currentColors();
  const cx = W / 2, cy = H / 2 - 12;
  const baseScale = Math.min(W * 0.44, H * 0.34, 215) / 16;

  const rings = [
    { count: 58, mult: 1.05, sizeMin: 11, sizeMax: 18 },
    { count: 42, mult: 0.87, sizeMin: 8.5, sizeMax: 13.5 },
    { count: 26, mult: 0.71, sizeMin: 6, sizeMax: 9.5 }
  ];

  let idx = 0;
  rings.forEach((ring, rIdx) => {
    for (let i = 0; i < ring.count; i++) {
      const t = (i / ring.count) * Math.PI * 2;
      const pt = heartPoint(t, baseScale * ring.mult, cx, cy);
      const jitterX = (Math.random() - 0.5) * 6;
      const jitterY = (Math.random() - 0.5) * 6;
      // نقطة البداية من أطراف الشاشة بحركة دائرية
      const spawnAng = t + (Math.random() - 0.5) * 1.4;
      const spawnDist = Math.max(W, H) * (0.62 + Math.random() * 0.45);
      const sx = cx + Math.cos(spawnAng) * spawnDist;
      const sy = cy + Math.sin(spawnAng) * spawnDist;

      morphHearts.push({
        ring: rIdx,
        t,
        mult: ring.mult,
        jx: jitterX,
        jy: jitterY,
        sx, sy,
        hx: pt.x + jitterX,
        hy: pt.y + jitterY,
        x: sx, y: sy,
        // أهداف التحول للبوكيه تُحسب لحظة الضغط
        mx: cx, my: cy,
        tx: cx, ty: cy,
        size: ring.sizeMin + Math.random() * (ring.sizeMax - ring.sizeMin),
        rot: (Math.random() - 0.5) * 0.5,
        color: pal[idx % pal.length],
        delay: (rIdx * 0.14) + (i / ring.count) * 0.45 + Math.random() * 0.12,
        morphDelay: (idx % 15) * 0.018 + Math.random() * 0.16,
        alpha: 1,
        popped: false
      });
      idx++;
    }
  });
}

function recomputeHeartTargets() {
  const cx = W / 2, cy = H / 2 - 12;
  const baseScale = Math.min(W * 0.44, H * 0.34, 215) / 16;
  morphHearts.forEach(h => {
    const pt = heartPoint(h.t, baseScale * h.mult, cx, cy);
    h.hx = pt.x + h.jx;
    h.hy = pt.y + h.jy;
  });
}

function initAmbientParticles() {
  sparkles.length = 0;
  for (let i = 0; i < 48; i++) {
    sparkles.push({ x: Math.random(), y: Math.random(), r: Math.random() * 1.4 + 0.3, t: Math.random() * 6.28, s: Math.random() * 0.022 + 0.006 });
  }
  driftPetals.length = 0;
  for (let i = 0; i < 16; i++) driftPetals.push(makeDriftPetal(false));
}

function makeDriftPetal(startTop) {
  const pal = currentColors();
  return {
    x: Math.random() * W,
    y: startTop ? -22 : Math.random() * H,
    rx: Math.random() * 5.5 + 4,
    ry: Math.random() * 8.5 + 5.5,
    vy: Math.random() * 0.5 + 0.22,
    vx: (Math.random() - 0.5) * 0.32,
    rot: Math.random() * 6.28,
    vr: (Math.random() - 0.5) * 0.022,
    sway: Math.random() * 6.28,
    alpha: Math.random() * 0.32 + 0.14,
    isHeart: Math.random() < 0.32,
    color: pal[Math.floor(Math.random() * pal.length)]
  };
}

function spawnBurst(x, y, n = 16) {
  if (reduceMotion) return;
  const pal = currentColors();
  for (let i = 0; i < n; i++) {
    const ang = Math.random() * Math.PI * 2;
    const sp = Math.random() * 4.8 + 1.4;
    bursts.push({
      x, y,
      vx: Math.cos(ang) * sp,
      vy: Math.sin(ang) * sp - 1.8,
      size: Math.random() * 9 + 6,
      rot: Math.random() * 6.28,
      vr: (Math.random() - 0.5) * 0.12,
      life: 1,
      decay: Math.random() * 0.015 + 0.012,
      isHeart: i % 2 === 0,
      color: pal[Math.floor(Math.random() * pal.length)]
    });
  }
}

function drawShadedHeart(x, y, s, rot, color, alpha) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -s * 0.25);
  ctx.bezierCurveTo(0, -s * 0.55, -s * 0.55, -s * 0.55, -s * 0.55, -s * 0.2);
  ctx.bezierCurveTo(-s * 0.55, s * 0.1, 0, s * 0.36, 0, s * 0.56);
  ctx.bezierCurveTo(0, s * 0.36, s * 0.55, s * 0.1, s * 0.55, -s * 0.2);
  ctx.bezierCurveTo(s * 0.55, -s * 0.55, 0, -s * 0.55, 0, -s * 0.25);
  ctx.fill();
  // لمعة خفيفة ثلاثية الأبعاد
  ctx.fillStyle = "rgba(255,255,255,0.34)";
  ctx.beginPath();
  ctx.ellipse(-s * 0.22, -s * 0.24, s * 0.13, s * 0.08, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawPetal(x, y, rx, ry, rot, color, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -ry);
  ctx.bezierCurveTo(rx, -ry * 0.5, rx, ry * 0.7, 0, ry);
  ctx.bezierCurveTo(-rx, ry * 0.7, -rx, -ry * 0.5, 0, -ry);
  ctx.fill();
  ctx.restore();
}

function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
function easeInOutQuart(t) { return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2; }

let bouquetRevealTriggered = false;

function startMorphToBouquet() {
  if (phase !== "HEART_IDLE" && phase !== "GATHERING") return;

  phase = "MORPHING";
  phaseStart = performance.now();
  bouquetRevealTriggered = false;

  document.body.classList.remove("phase-heart");
  document.body.classList.add("phase-morphing");

  // تشغيل الأغنية المدمجة تلقائياً عند لمس القلب
  music.startIfNotPlaying();

  // موجة ضوئية ذهبية من القلب
  shockwaves.push({ x: W / 2, y: H / 2 - 12, r: 24, maxR: Math.max(W, H) * 0.58, alpha: 0.9 });

  // حساب المواقع الدقيقة للورود الـ 15 + الفيونكة على الشاشة الحالية
  scrollTo({ top: 0, behavior: "instant" });
  const svgRect = $("#bouquetSvg").getBoundingClientRect();
  const targets = BLOOMS_LAYOUT.map(b => ({
    x: svgRect.left + (b.x / 480) * svgRect.width,
    y: svgRect.top + (b.y / 580) * svgRect.height
  }));
  // إضافة نقطة الفيونكة كهدف لبعض القلوب
  targets.push({
    x: svgRect.left + (240 / 480) * svgRect.width,
    y: svgRect.top + (408 / 580) * svgRect.height
  });

  const cx = W / 2, cy = H / 2 - 12;
  morphHearts.forEach((h, i) => {
    const tgt = targets[i % targets.length];
    h.sx = h.x;
    h.sy = h.y;
    h.tx = tgt.x + (Math.random() - 0.5) * 18;
    h.ty = tgt.y + (Math.random() - 0.5) * 18;
    // نقطة تحكم منحنية لعمل دوامة جذابة أثناء الطيران نحو الورود
    const ang = Math.atan2(h.sy - cy, h.sx - cx) + 1.15;
    const swirlR = 90 + Math.random() * 140;
    h.mx = (h.sx + h.tx) / 2 + Math.cos(ang) * swirlR;
    h.my = (h.sy + h.ty) / 2 + Math.sin(ang) * swirlR - 45;
    h.popped = false;
    h.alpha = 1;
  });
}

function replayFullMorph() {
  closeCardModal();
  closeEditor();
  scrollTo({ top: 0, behavior: "instant" });

  $("#bouquetStage").classList.remove("is-revealed");
  $("#bouquetStage").setAttribute("aria-hidden", "true");
  $("#bouquetSvg").classList.remove("is-bloomed");
  $("#heartIntro").classList.remove("is-ready");

  document.body.classList.remove("phase-bouquet", "phase-morphing");
  document.body.classList.add("phase-heart");

  buildMorphHearts();
  phase = "GATHERING";
  phaseStart = performance.now();
  setTimeout(() => $("#heartIntro").classList.add("is-ready"), 280);
}

function tickCanvas(now) {
  ctx.clearRect(0, 0, W, H);
  const elapsed = (now - phaseStart) / 1000;

  // نجوم وشرر ذهبي بالخلفية
  sparkles.forEach(s => {
    s.t += s.s;
    ctx.globalAlpha = 0.16 + Math.sin(s.t) * 0.24 + 0.24;
    ctx.fillStyle = "#fce7b2";
    ctx.beginPath();
    ctx.arc(s.x * W, s.y * H, s.r, 0, 6.28);
    ctx.fill();
  });

  // موجات ضوئية ذهبية
  for (let i = shockwaves.length - 1; i >= 0; i--) {
    const sw = shockwaves[i];
    sw.r += (sw.maxR - sw.r) * 0.08 + 4;
    sw.alpha *= 0.93;
    if (sw.alpha < 0.02) { shockwaves.splice(i, 1); continue; }
    ctx.save();
    ctx.strokeStyle = "#f3cd82";
    ctx.globalAlpha = sw.alpha;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // المرحلة ١: تجمّع القلوب حول كلمة إيفا
  if (phase === "GATHERING") {
    let allSettled = true;
    const gatherDur = 1.45;
    morphHearts.forEach(h => {
      const lt = Math.max(0, Math.min(1, (elapsed - h.delay) / gatherDur));
      if (lt < 1) allSettled = false;
      const e = easeOutCubic(lt);
      // دوران ناعم أثناء التجمع
      const swirl = (1 - e) * 1.1;
      const dx = h.sx - h.hx, dy = h.sy - h.hy;
      const cos = Math.cos(swirl), sin = Math.sin(swirl);
      h.x = h.hx + (dx * cos - dy * sin) * (1 - e);
      h.y = h.hy + (dx * sin + dy * cos) * (1 - e);
      const a = Math.min(1, lt * 2.2);
      drawShadedHeart(h.x, h.y, h.size * (0.65 + 0.35 * e), h.rot * (1 - e * 0.6), h.color, a);
    });
    if (allSettled) {
      phase = "HEART_IDLE";
      phaseStart = now;
    }
  }

  // نبض القلب المتجمّع بانتظار الضغط
  else if (phase === "HEART_IDLE") {
    const cx = W / 2, cy = H / 2 - 12;
    // نبضة قلب طبيعية (Lub-Dub)
    const cycle = (elapsed * 0.95) % 1;
    let beat = 0;
    if (cycle < 0.15) beat = Math.sin((cycle / 0.15) * Math.PI) * 0.075;
    else if (cycle > 0.22 && cycle < 0.38) beat = Math.sin(((cycle - 0.22) / 0.16) * Math.PI) * 0.048;

    morphHearts.forEach(h => {
      const wave = Math.sin(elapsed * 2.4 + h.t * 2) * 2.2;
      const pulse = 1 + beat + h.ring * 0.008;
      h.x = cx + (h.hx - cx) * pulse + Math.cos(h.t) * wave;
      h.y = cy + (h.hy - cy) * pulse + Math.sin(h.t) * wave;
      const glowScale = 1 + beat * 1.4;
      drawShadedHeart(h.x, h.y, h.size * glowScale, h.rot + Math.sin(elapsed * 1.8 + h.t) * 0.08, h.color, 0.95);
    });
  }

  // المرحلة ٢: طيران القلوب وتحولها إلى البوكيه الحصرية
  else if (phase === "MORPHING") {
    const morphDur = 1.25;
    let doneCount = 0;

    // إظهار البوكيه وتفتّح الورود مع لحظة وصول أول القلوب
    if (!bouquetRevealTriggered && elapsed > 0.62) {
      bouquetRevealTriggered = true;
      $("#bouquetStage").classList.add("is-revealed");
      $("#bouquetStage").setAttribute("aria-hidden", "false");
      requestAnimationFrame(() => $("#bouquetSvg").classList.add("is-bloomed"));
    }

    morphHearts.forEach(h => {
      const lt = Math.max(0, Math.min(1, (elapsed - h.morphDelay) / morphDur));
      const e = easeInOutQuart(lt);
      const mt = 1 - e;
      // منحنى بيزييه تربيعي انسيابي نحو الوردة المستهدفة
      h.x = mt * mt * h.sx + 2 * mt * e * h.mx + e * e * h.tx;
      h.y = mt * mt * h.sy + 2 * mt * e * h.my + e * e * h.ty;

      if (lt >= 0.96) {
        doneCount++;
        if (!h.popped) {
          h.popped = true;
          if (Math.random() < 0.28) spawnBurst(h.tx, h.ty, 2);
        }
      } else {
        const fadeOut = lt > 0.78 ? (1 - lt) / 0.22 : 1;
        const sizeBoost = 1 + Math.sin(lt * Math.PI) * 0.35;
        drawShadedHeart(h.x, h.y, h.size * sizeBoost, h.rot + lt * 3.5, h.color, fadeOut);
      }
    });

    if (doneCount === morphHearts.length && elapsed > 1.45) {
      phase = "BOUQUET";
      phaseStart = now;
      document.body.classList.remove("phase-morphing");
      document.body.classList.add("phase-bouquet");
      spawnBurst(W / 2, H * 0.36, 22);
    }
  }

  // المرحلة ٣: بتلات وقلوب صغيرة تسبح حول البوكيه
  if (phase === "BOUQUET") {
    driftPetals.forEach((p, i) => {
      p.y += p.vy;
      p.sway += 0.015;
      p.x += p.vx + Math.sin(p.sway) * 0.42;
      p.rot += p.vr;
      if (p.y > H + 30) driftPetals[i] = makeDriftPetal(true);
      if (p.isHeart) drawShadedHeart(p.x, p.y, p.ry * 1.15, p.rot, p.color, p.alpha);
      else drawPetal(p.x, p.y, p.rx, p.ry, p.rot, p.color, p.alpha);
    });
  }

  // انفجارات البتلات والقلوب عند لمس أي وردة
  for (let i = bursts.length - 1; i >= 0; i--) {
    const b = bursts[i];
    b.x += b.vx; b.y += b.vy; b.vy += 0.095; b.vx *= 0.985; b.rot += b.vr; b.life -= b.decay;
    if (b.life <= 0) { bursts.splice(i, 1); continue; }
    if (b.isHeart) drawShadedHeart(b.x, b.y, b.size, b.rot, b.color, b.life);
    else drawPetal(b.x, b.y, b.size * 0.52, b.size * 0.85, b.rot, b.color, b.life);
  }

  ctx.globalAlpha = 1;
  requestAnimationFrame(tickCanvas);
}

/* =====================================================
   الأغنية المدمجة الثابتة للكل (song.m4a) + دعم رابط اختياري
   ===================================================== */
const extAudio = new Audio();
extAudio.loop = true;
extAudio.preload = "auto";
extAudio.playsInline = true;
extAudio.src = cleanSongUrl(state.songUrl) || DEFAULT_SONG_SRC;

const music = {
  ctx: null,
  timer: null,
  playing: false,
  usingFile: true,
  step: 0,
  ensure() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
  },
  tone(freq, dur = 1.5, vol = 0.06) {
    this.ensure();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.05);
  },
  chime(idx) {
    if (this.usingFile) return;
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    this.tone(scale[idx % scale.length], 1.15, 0.075);
  },
  setUI(on) {
    $("#soundBtn").classList.toggle("is-playing", on);
    $("#soundLabel").textContent = on ? "الأغنية شغّالة" : "تشغيل الأغنية";
  },
  syncSource() {
    const desired = cleanSongUrl(state.songUrl) || DEFAULT_SONG_SRC;
    if (!extAudio.src.endsWith(desired) && extAudio.src !== desired) {
      extAudio.src = desired;
      extAudio.load();
    }
  },
  startIfNotPlaying() {
    if (this.playing) return;
    this.start();
  },
  start() {
    this.stop(true);
    this.syncSource();
    this.playing = true;
    this.usingFile = true;
    this.setUI(true);
    const p = extAudio.play();
    if (p && p.catch) {
      p.catch(() => {
        // لو الرابط المخصص فشل نرجع للأغنية المدمجة song.m4a
        if (cleanSongUrl(state.songUrl)) {
          extAudio.src = DEFAULT_SONG_SRC;
          extAudio.play().catch(() => { this.usingFile = false; this.startSynthLoop(); });
        } else {
          this.usingFile = false;
          this.startSynthLoop();
        }
      });
    }
    if ("mediaSession" in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({ title: `إلى ${state.name}`, artist: state.from });
    }
  },
  startSynthLoop() {
    this.ensure();
    const notes = [523.25, 659.25, 783.99, 1046.5, 987.77, 783.99, 659.25, 587.33, 440.0, 523.25, 659.25, 880.0];
    const playOne = () => {
      if (!this.playing) return;
      this.tone(notes[this.step % notes.length], 1.7, 0.052);
      this.step++;
    };
    playOne();
    this.timer = setInterval(playOne, 470);
  },
  stop(silent = false) {
    this.playing = false;
    clearInterval(this.timer);
    this.timer = null;
    extAudio.pause();
    if (!silent) this.setUI(false);
  },
  toggle() {
    if (this.playing) this.stop();
    else this.start();
  }
};

$("#soundBtn").addEventListener("click", () => music.toggle());

/* =====================================================
   تفاعل الورود الـ 15 وكرت الإهداء
   ===================================================== */
function selectRose(idx, clientX, clientY) {
  activeRoseIdx = idx;
  openedRoses.add(idx);

  $$(".rose-unit").forEach(u => {
    const i = Number(u.dataset.idx);
    u.classList.toggle("is-selected", i === idx);
    if (openedRoses.has(i)) u.classList.add("is-opened");
  });

  const note = state.roseNotes[idx] || DEFAULT_EVA.roseNotes[idx % DEFAULT_EVA.roseNotes.length];
  $("#roseBadge").textContent = `🌹 وردة رقم ${idx + 1}`;
  $("#roseNoteText").textContent = note;
  $("#roseCount").textContent = `${openedRoses.size} / ${BLOOMS_LAYOUT.length}`;

  const box = $("#roseNoteBox");
  box.classList.remove("is-pop");
  void box.offsetWidth;
  box.classList.add("is-pop");

  spawnBurst(clientX, clientY, 16);
  if (music.playing) music.chime(idx);

  if (openedRoses.size === BLOOMS_LAYOUT.length && !selectRose._done) {
    selectRose._done = true;
    showToast(`فتحتِ كل ورود البوكيه يا ${state.name} 💐❤`);
    for (let k = 0; k < 4; k++) {
      setTimeout(() => spawnBurst(Math.random() * W, H * (0.2 + Math.random() * 0.4), 18), k * 210);
    }
  }
}

function renderTexts() {
  const shortName = state.name.length > 8 ? state.name.split(/\s+/)[0] : state.name;
  document.title = `إلى ${state.name} 💐❤`;
  const introEl = $("#introName");
  introEl.textContent = state.name;
  introEl.classList.toggle("is-long", state.name.length > 7);
  $("#bqName").textContent = state.name;
  $("#bqSub").textContent = state.sub;
  $("#wrapEmbossedName").textContent = shortName;
  $("#locketName").textContent = shortName;
  $("#cardModalTitle").textContent = "إلى " + state.name;
  $("#cardSign").textContent = "— " + state.from + " ❤";

  if (activeRoseIdx === -1) {
    $("#roseNoteText").textContent = `كل وردة من الـ 15 تخبّي كلمة خاصة إلك يا ${shortName}… اختاري وردة`;
  } else {
    $("#roseNoteText").textContent = state.roseNotes[activeRoseIdx] || "";
  }

  const body = $("#cardBody");
  body.innerHTML = "";
  state.cardLines.forEach(line => {
    const p = document.createElement("p");
    p.textContent = line;
    body.appendChild(p);
  });
}

/* =====================================================
   النوافذ: كرت الإهداء + المحرر
   ===================================================== */
const cardModal = $("#cardModal");
function openCardModal() {
  cardModal.classList.add("is-open");
  cardModal.setAttribute("aria-hidden", "false");
  spawnBurst(W / 2, H / 2, 18);
}
function closeCardModal() {
  cardModal.classList.remove("is-open");
  cardModal.setAttribute("aria-hidden", "true");
}
$("#openCardBtn").addEventListener("click", openCardModal);
$("#locketTag").addEventListener("click", openCardModal);
$("#locketTag").addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openCardModal(); } });
$("#closeCardBtn").addEventListener("click", closeCardModal);
$("#cardBackdrop").addEventListener("click", closeCardModal);

const editorModal = $("#editorModal");
function openEditor() {
  $("#edName").value = state.name;
  $("#edFrom").value = state.from;
  $("#edSub").value = state.sub;
  $("#edSongUrl").value = state.songUrl || "";
  $("#edCardText").value = state.cardLines.join("\n");
  $("#edRoseNotes").value = state.roseNotes.join("\n");
  editorModal.classList.add("is-open");
  editorModal.setAttribute("aria-hidden", "false");
}
function closeEditor() {
  editorModal.classList.remove("is-open");
  editorModal.setAttribute("aria-hidden", "true");
}

function collectEdits() {
  state.name = $("#edName").value.trim() || DEFAULT_EVA.name;
  state.from = $("#edFrom").value.trim() || DEFAULT_EVA.from;
  state.sub = $("#edSub").value.trim() || DEFAULT_EVA.sub;
  state.songUrl = cleanSongUrl($("#edSongUrl").value);
  const cLines = $("#edCardText").value.split(/\n+/).map(x => x.trim()).filter(Boolean);
  state.cardLines = cLines.length ? cLines : DEFAULT_EVA.cardLines;
  const rLines = $("#edRoseNotes").value.split(/\n+/).map(x => x.trim()).filter(Boolean);
  state.roseNotes = rLines.length ? rLines : DEFAULT_EVA.roseNotes;
}

function buildShareUrl() {
  collectEdits();
  persist();
  renderTexts();
  const base = location.href.split("#")[0].split("?")[0];
  return `${base}#eva=${encodeShare(state)}`;
}

$("#editFab").addEventListener("click", openEditor);
$("#closeEditorBtn").addEventListener("click", closeEditor);
$("#editorBackdrop").addEventListener("click", closeEditor);

$("#saveBtn").addEventListener("click", () => {
  collectEdits();
  persist();
  renderTexts();
  closeEditor();
  spawnBurst(W / 2, H / 2, 20);
  showToast("تم حفظ وتثبيت التعديلات ✓");
});

$("#copyLinkBtn").addEventListener("click", async () => {
  const url = buildShareUrl();
  try {
    await navigator.clipboard.writeText(url);
    showToast("تم نسخ الرابط ✓ دزه بالواتساب");
  } catch {
    prompt("انسخ هذا الرابط:", url);
  }
});

$("#waLinkBtn").addEventListener("click", () => {
  const url = buildShareUrl();
  const msg = `سويتلك شي خاص باسمك يا ${state.name} ❤💐\nالمسي القلب وشوفي شنو يصير:\n${url}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
});

$("#resetBtn").addEventListener("click", () => {
  if (!confirm("ترجع الإعدادات الأصلية؟")) return;
  localStorage.removeItem(STORAGE_KEY);
  state = structuredClone(DEFAULT_EVA);
  applyTheme(state.theme, false);
  renderTexts();
  openEditor();
  showToast("تم الرجوع للإعدادات الأصلية");
});

/* =====================================================
   الأحداث والتشغيل الأولي
   ===================================================== */
$("#heartTrigger").addEventListener("click", startMorphToBouquet);
$("#heartIntro").addEventListener("click", e => {
  if (e.target.closest("#heartTrigger")) return;
  startMorphToBouquet();
});
$("#replayMorphBtn").addEventListener("click", replayFullMorph);
addEventListener("resize", resizeCanvas);

buildCoutureBouquet();
applyTheme(state.theme, false);
renderTexts();
resizeCanvas();
buildMorphHearts();
initAmbientParticles();

if (reduceMotion || location.search.includes("skip")) {
  phase = "BOUQUET";
  document.body.classList.remove("phase-heart");
  document.body.classList.add("phase-bouquet");
  $("#bouquetStage").classList.add("is-revealed");
  $("#bouquetStage").setAttribute("aria-hidden", "false");
  $("#bouquetSvg").classList.add("is-bloomed");
} else {
  setTimeout(() => $("#heartIntro").classList.add("is-ready"), 250);
  requestAnimationFrame(tickCanvas);
}
