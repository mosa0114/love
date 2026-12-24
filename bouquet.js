/* =====================================================
   إعدادات بوكيه الورد الافتراضية (تتعدل مباشرة من الموقع)
   ===================================================== */
const DEFAULT_BOUQUET = {
  name: "حبيبتي",
  from: "حبيبك",
  sub: "كل وردة بهالبوكيه شايلة كلمة من قلبي… المس أي وردة",
  theme: "royal",
  cardLines: [
    "لو گدرت أجمعلك كل ورد الدنيا، هم يبقى قليل بحقك.",
    "هالبوكيه ما تذبل أبداً… مثل مكانتك بقلبي، كل يوم تكبر وتصير أحلى.",
    "شكراً لأنك بحياتي، ولأنك أجمل شي صارلي."
  ],
  roseNotes: [
    "إنتِ أجمل وردة تفتّحت بحياتي كلها 🌹",
    "ضحكتك وحدها تخلّي يومي كله ينور ✨",
    "كل ما أشوفك، قلبي ينبض مثل أول مرة ❤",
    "وجودك يمّي يعطيني أمان ما لقيته بأي مكان",
    "أحب تفاصيلك الصغيرة اللي حتى إنتِ ما تنتبهين إلها",
    "لو يرجع بيه الزمن ألف مرة، أختارك بكل مرة",
    "عيونك هي أحلى مكان أضيع بيه 💫",
    "إنتِ مو بس حبيبتي… إنتِ راحتي وبيتي",
    "كل أغنية حلوة أسمعها، تجي ببالي فوراً 🎵",
    "أدعي ربي يخلّيك إلي طول العمر 🤲❤",
    "معاك حتى الأيام العادية تصير ذكرى حلوة",
    "أحبك اليوم، وباچر، ولآخر نفس بيه ❤"
  ]
};

/* =====================================================
   لوحات ألوان البوكيه (5 ألوان احترافية)
   ===================================================== */
const THEMES = {
  royal: {
    A: ["#ff7897", "#ce1944", "#65071e"],
    AIn: ["#ffa5ba", "#b21036", "#4a0415"],
    B: ["#ffd3de", "#ea6c8e", "#9f2d4f"],
    BIn: ["#ffe9ef", "#d24d73", "#761936"],
    C: ["#ffffff", "#fae5d8", "#d2a794"],
    CIn: ["#fffaf7", "#efd0c0", "#b17f6d"],
    ribbon: ["#d9335e", "#9c183c", "#5d0b22"],
    petals: ["#e82958", "#f788a6", "#ffcad8", "#f1cc83"]
  },
  blush: {
    A: ["#ffdbe6", "#f07ca2", "#a8335d"],
    AIn: ["#fff0f5", "#de5b87", "#7e1d41"],
    B: ["#ffe8ef", "#f8a8c2", "#c85b80"],
    BIn: ["#fff7fa", "#e782a4", "#9c395c"],
    C: ["#ffffff", "#fff1e6", "#e4c3b4"],
    CIn: ["#ffffff", "#f6ded0", "#c99f8e"],
    ribbon: ["#e87ea1", "#bc4b73", "#7d2747"],
    petals: ["#f8a8c2", "#f07ca2", "#ffe5ee", "#f1cc83"]
  },
  ivory: {
    A: ["#ffffff", "#f7eadf", "#cba995"],
    AIn: ["#ffffff", "#edd8c8", "#a8836e"],
    B: ["#fff8f2", "#f5d7c6", "#c99680"],
    BIn: ["#fffcfa", "#e8bfa9", "#9e6f5c"],
    C: ["#fff6f7", "#f8dce2", "#d19aa6"],
    CIn: ["#ffffff", "#ecc4cd", "#aa727f"],
    ribbon: ["#e4bf7c", "#b88c42", "#785721"],
    petals: ["#fff8f2", "#f7e2d4", "#f8dce2", "#f1cc83"]
  },
  lilac: {
    A: ["#e9d5ff", "#a855f7", "#581c87"],
    AIn: ["#f5ebff", "#8b35de", "#3b0764"],
    B: ["#f3e8ff", "#c084fc", "#7e22ce"],
    BIn: ["#faf5ff", "#a855f7", "#5b1599"],
    C: ["#ffffff", "#f3e6f9", "#caa8d8"],
    CIn: ["#ffffff", "#e5cef2", "#a27ab5"],
    ribbon: ["#a855f7", "#7422b8", "#420d70"],
    petals: ["#d8b4fe", "#a855f7", "#f3e8ff", "#f1cc83"]
  },
  sunset: {
    A: ["#ffd2b3", "#f26457", "#9a1d28"],
    AIn: ["#ffe7d6", "#d9413b", "#6f0e1a"],
    B: ["#ffebd1", "#fba068", "#c4532d"],
    BIn: ["#fff5e8", "#ea7f46", "#963618"],
    C: ["#fffdf5", "#fde7bd", "#d4a462"],
    CIn: ["#ffffff", "#f5d497", "#b07f3f"],
    ribbon: ["#e05d4b", "#a8332a", "#691915"],
    petals: ["#fba068", "#f26457", "#fde7bd", "#f1cc83"]
  }
};

const STORAGE_KEY = "loveBouquet_v1";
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
  toastTimer = setTimeout(() => t.classList.remove("is-show"), 2500);
}

/* =====================================================
   تشفير وفك رابط المشاركة (#b=...)
   ===================================================== */
function encodeShare(cfg) {
  const p = {
    n: cfg.name,
    f: cfg.from,
    s: cfg.sub,
    t: cfg.theme,
    c: cfg.cardLines,
    r: cfg.roseNotes
  };
  const bytes = new TextEncoder().encode(JSON.stringify(p));
  let bin = "";
  bytes.forEach(b => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodeShare(hash) {
  const m = hash.match(/b=([A-Za-z0-9_-]+)/);
  if (!m) return null;
  try {
    let b64 = m[1].replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4) b64 += "=";
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const d = JSON.parse(new TextDecoder().decode(bytes));
    return {
      ...structuredClone(DEFAULT_BOUQUET),
      name: d.n || DEFAULT_BOUQUET.name,
      from: d.f || DEFAULT_BOUQUET.from,
      sub: d.s || DEFAULT_BOUQUET.sub,
      theme: THEMES[d.t] ? d.t : DEFAULT_BOUQUET.theme,
      cardLines: Array.isArray(d.c) && d.c.length ? d.c : DEFAULT_BOUQUET.cardLines,
      roseNotes: Array.isArray(d.r) && d.r.length ? d.r : DEFAULT_BOUQUET.roseNotes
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
    if (!raw) return structuredClone(DEFAULT_BOUQUET);
    return { ...structuredClone(DEFAULT_BOUQUET), ...JSON.parse(raw) };
  } catch {
    return structuredClone(DEFAULT_BOUQUET);
  }
}

let state = loadState();
function persist() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
}

if (isSharedView) {
  $("#editFab").hidden = true;
}

/* =====================================================
   بناء البوكيه الاحترافية (SVG نباتي متعدد الطبقات)
   ===================================================== */
const ROSES_LAYOUT = [
  // الصف الخلفي العلوي
  { x: 164, y: 146, s: 0.90, type: "B", rot: -14, delay: 0.25 },
  { x: 296, y: 146, s: 0.90, type: "C", rot: 14,  delay: 0.32 },
  { x: 230, y: 122, s: 1.00, type: "A", rot: 0,   delay: 0.18 },
  // القوس الأوسط
  { x: 116, y: 198, s: 0.85, type: "A", rot: -22, delay: 0.44 },
  { x: 344, y: 198, s: 0.85, type: "A", rot: 22,  delay: 0.50 },
  { x: 188, y: 194, s: 1.04, type: "A", rot: -8,  delay: 0.36 },
  { x: 272, y: 194, s: 1.04, type: "B", rot: 8,   delay: 0.40 },
  // الصف الأمامي المتوسط
  { x: 146, y: 254, s: 0.88, type: "C", rot: -16, delay: 0.58 },
  { x: 314, y: 254, s: 0.88, type: "B", rot: 16,  delay: 0.64 },
  { x: 230, y: 244, s: 1.14, type: "A", rot: 4,   delay: 0.12 }, // الوردة المركزية الكبرى
  // الوردتان الأماميتان
  { x: 186, y: 292, s: 0.80, type: "B", rot: -10, delay: 0.72 },
  { x: 274, y: 292, s: 0.80, type: "C", rot: 10,  delay: 0.78 }
];

const openedRoses = new Set();
let activeRoseIdx = -1;

function drawLeaf(parent, x, y, angle, scale = 1, light = false) {
  const g = svgEl("g", {
    class: "bloom-item",
    style: `transition-delay:${(Math.random() * 0.35 + 0.05).toFixed(2)}s`
  });
  const inner = svgEl("g", { transform: `translate(${x},${y}) rotate(${angle}) scale(${scale})` });
  inner.appendChild(svgEl("path", {
    d: "M0,0 C-14,-12 -18,-36 0,-56 C18,-36 14,-12 0,0 Z",
    fill: light ? "url(#leafLight)" : "url(#leafRich)",
    stroke: "#132c1d",
    "stroke-width": "0.8"
  }));
  // عرق الورقة الوسطي والجانبي
  inner.appendChild(svgEl("path", {
    d: "M0,-3 L0,-50 M0,-15 L-7,-24 M0,-15 L7,-24 M0,-29 L-6,-37 M0,-29 L6,-37",
    stroke: "#8cc49e",
    "stroke-opacity": "0.45",
    "stroke-width": "1",
    fill: "none",
    "stroke-linecap": "round"
  }));
  g.appendChild(inner);
  parent.appendChild(g);
}

function drawEucalyptus(parent, x1, y1, cx, cy, x2, y2, leavesCount = 6) {
  const g = svgEl("g", { class: "bloom-item", style: "transition-delay:0.15s" });
  g.appendChild(svgEl("path", {
    d: `M${x1},${y1} Q${cx},${cy} ${x2},${y2}`,
    fill: "none",
    stroke: "#36684b",
    "stroke-width": "2.1",
    "stroke-linecap": "round"
  }));

  for (let i = 1; i <= leavesCount; i++) {
    const t = i / (leavesCount + 0.5);
    const mt = 1 - t;
    const px = mt * mt * x1 + 2 * mt * t * cx + t * t * x2;
    const py = mt * mt * y1 + 2 * mt * t * cy + t * t * y2;
    const dx = 2 * mt * (cx - x1) + 2 * t * (x2 - cx);
    const dy = 2 * mt * (cy - y1) + 2 * t * (y2 - cy);
    const ang = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
    const r = (1 - t * 0.42) * 9.5;

    [-1, 1].forEach(side => {
      g.appendChild(svgEl("ellipse", {
        cx: px + Math.cos(((ang + side * 52 - 90) * Math.PI) / 180) * (r * 0.9),
        cy: py + Math.sin(((ang + side * 52 - 90) * Math.PI) / 180) * (r * 0.9),
        rx: r * 0.72,
        ry: r * 0.98,
        transform: `rotate(${ang + side * 42} ${px} ${py})`,
        fill: side === 1 ? "url(#leafLight)" : "url(#leafRich)",
        opacity: "0.94"
      }));
    });
  }
  parent.appendChild(g);
}

function drawGypsoCluster(parent, cx, cy, count = 7, spread = 24) {
  const g = svgEl("g", { class: "bloom-item", style: "transition-delay:0.55s" });
  for (let i = 0; i < count; i++) {
    const ang = (i / count) * Math.PI * 2 + (i % 2) * 0.35;
    const dist = spread * (0.45 + ((i * 37) % 10) / 16);
    const bx = cx + Math.cos(ang) * dist;
    const by = cy + Math.sin(ang) * dist;
    g.appendChild(svgEl("line", {
      x1: cx, y1: cy, x2: bx, y2: by,
      stroke: "#7da88d", "stroke-width": "0.85", "stroke-opacity": "0.6"
    }));
    g.appendChild(svgEl("circle", {
      cx: bx, cy: by, r: 3.1 + (i % 3) * 0.7,
      fill: "#fffdf9", opacity: "0.95", filter: "url(#glowSoft)"
    }));
    g.appendChild(svgEl("circle", {
      cx: bx, cy: by, r: 1.1,
      fill: "#f1cc83", opacity: "0.85"
    }));
  }
  parent.appendChild(g);
}

function drawBud(parent, x, y, angle, type = "A") {
  const g = svgEl("g", { class: "bloom-item", style: "transition-delay:0.42s" });
  const inner = svgEl("g", { transform: `translate(${x},${y}) rotate(${angle})` });
  // ساق قصيرة
  inner.appendChild(svgEl("path", { d: "M0,6 L0,34", stroke: "#2b593d", "stroke-width": "2.4", "stroke-linecap": "round" }));
  // بتلات البرعم
  inner.appendChild(svgEl("path", {
    d: "M0,-22 C-12,-14 -13,2 0,8 C13,2 12,-14 0,-22 Z",
    fill: `url(#roseGrad${type})`
  }));
  inner.appendChild(svgEl("path", {
    d: "M-2,-20 C-7,-10 -6,2 1,7 C6,2 6,-11 -2,-20 Z",
    fill: `url(#roseGrad${type}Inner)`,
    opacity: "0.85"
  }));
  // سبلات خضراء
  inner.appendChild(svgEl("path", {
    d: "M0,9 C-11,5 -12,-5 -8,-10 C-6,-1 -3,4 0,6 C3,4 6,-1 8,-10 C12,-5 11,5 0,9 Z",
    fill: "url(#leafRich)"
  }));
  g.appendChild(inner);
  parent.appendChild(g);
}

function drawSculptedRose(parent, cfg, idx) {
  const outerG = svgEl("g", {
    class: "rose-unit",
    role: "button",
    tabindex: "0",
    "aria-label": `وردة رقم ${idx + 1}`,
    "data-idx": idx
  });

  const bloomG = svgEl("g", {
    class: "bloom-item",
    style: `transition-delay:${cfg.delay}s`
  });

  const posG = svgEl("g", {
    transform: `translate(${cfg.x},${cfg.y}) rotate(${cfg.rot}) scale(${cfg.s})`
  });

  const interactive = svgEl("g", { class: "rose-inner", filter: "url(#roseShadow)" });
  const gradOuter = `url(#roseGrad${cfg.type})`;
  const gradInner = `url(#roseGrad${cfg.type}Inner)`;

  // هالة خفيفة تظهر بعد فتح رسالة الوردة
  interactive.appendChild(svgEl("circle", { cx: 0, cy: 0, r: 39, class: "rose-ring" }));

  // الطبقة ١: 5 بتلات خارجية واسعة ومنحنية
  for (let i = 0; i < 5; i++) {
    const a = i * 72;
    interactive.appendChild(svgEl("path", {
      d: "M0,-4 C-22,-10 -28,-33 -12,-38 C-4,-40 4,-40 12,-38 C28,-33 22,-10 0,-4 Z",
      transform: `rotate(${a})`,
      fill: gradOuter,
      stroke: "#ffffff24",
      "stroke-width": "0.65"
    }));
  }

  // الطبقة ٢: 5 بتلات وسطى متداخلة
  for (let i = 0; i < 5; i++) {
    const a = i * 72 + 36;
    interactive.appendChild(svgEl("path", {
      d: "M0,-2 C-17,-8 -21,-26 -9,-30 C-3,-32 3,-32 9,-30 C21,-26 17,-8 0,-2 Z",
      transform: `rotate(${a})`,
      fill: gradInner,
      stroke: "#ffffff28",
      "stroke-width": "0.65"
    }));
  }

  // الطبقة ٣: 4 بتلات داخلية ملفوفة
  for (let i = 0; i < 4; i++) {
    const a = i * 90 + 18;
    interactive.appendChild(svgEl("path", {
      d: "M0,0 C-13,-5 -15,-19 -6,-22 C0,-24 6,-22 10,-16 C14,-9 9,-2 0,0 Z",
      transform: `rotate(${a})`,
      fill: gradOuter,
      stroke: "#ffffff30",
      "stroke-width": "0.6"
    }));
  }

  // الطبقة ٤: قلب الوردة الحلزوني المخملي
  interactive.appendChild(svgEl("circle", { cx: 0, cy: 0, r: 10.5, fill: gradInner }));
  interactive.appendChild(svgEl("path", {
    d: "M-5,2 C-7,-5 1,-9 6,-4 C10,1 5,8 -1,7 C-6,6 -6,0 -2,-2 C1,-4 4,-1 2,2",
    fill: "none",
    stroke: "#ffffff66",
    "stroke-width": "1.55",
    "stroke-linecap": "round"
  }));

  // قطرة ندى لامعة صغيرة على بعض الورود
  if (idx % 3 === 0) {
    interactive.appendChild(svgEl("ellipse", {
      cx: -14, cy: -15, rx: 2.3, ry: 1.5,
      transform: "rotate(-32 -14 -15)",
      fill: "#ffffff", opacity: "0.65"
    }));
  }

  posG.appendChild(interactive);
  bloomG.appendChild(posG);
  outerG.appendChild(bloomG);

  const activate = e => {
    const rect = outerG.getBoundingClientRect();
    selectRose(idx, rect.left + rect.width / 2, rect.top + rect.height / 2);
  };
  outerG.addEventListener("click", activate);
  outerG.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activate(e); }
  });

  parent.appendChild(outerG);
}

function buildBouquetSVG() {
  const stemsBack = $("#stemsBackLayer");
  const foliage = $("#foliageLayer");
  const gypsoBack = $("#gypsoBackLayer");
  const buds = $("#budsLayer");
  const roses = $("#rosesLayer");
  const gypsoFront = $("#gypsoFrontLayer");
  const stemsBottom = $("#stemsBottomLayer");

  // ١. السيقان العلوية
  ROSES_LAYOUT.forEach(r => {
    stemsBack.appendChild(svgEl("path", {
      d: `M${r.x},${r.y + 18} Q${(r.x + 230) / 2},${r.y + 95} 230,398`,
      fill: "none", stroke: "url(#stemGrad)", "stroke-width": "4.2", "stroke-linecap": "round"
    }));
  });

  // ٢. السيقان السفلية الظاهرة أسفل التغليف
  [-15, -8, -2, 4, 10, 16].forEach((dx, i) => {
    const len = 508 + (i % 3) * 8;
    stemsBottom.appendChild(svgEl("path", {
      d: `M${230 + dx * 0.45},400 L${230 + dx},${len}`,
      stroke: "url(#stemGrad)", "stroke-width": "4.8", "stroke-linecap": "round"
    }));
  });

  // ٣. أغصان الأوكالبتوس
  drawEucalyptus(foliage, 224, 240, 148, 128, 96, 98, 6);
  drawEucalyptus(foliage, 236, 240, 312, 128, 364, 98, 6);
  drawEucalyptus(foliage, 210, 290, 112, 238, 64, 184, 5);
  drawEucalyptus(foliage, 250, 290, 348, 238, 396, 184, 5);
  drawEucalyptus(foliage, 230, 180, 226, 110, 230, 62, 5);

  // ٤. أوراق الورد الخضراء حول القبة
  const leafSpecs = [
    [122, 165, -48, 1.05, false], [338, 165, 48, 1.05, false],
    [94, 228, -68, 1.02, true],   [366, 228, 68, 1.02, true],
    [118, 286, -86, 0.96, false], [342, 286, 86, 0.96, false],
    [186, 118, -24, 0.95, true],  [274, 118, 24, 0.95, true],
    [164, 304, -108, 0.85, false],[296, 304, 108, 0.85, false]
  ];
  leafSpecs.forEach(([x, y, a, s, l]) => drawLeaf(foliage, x, y, a, s, l));

  // ٥. جيبسوفيلا خلفية
  drawGypsoCluster(gypsoBack, 134, 126, 8, 22);
  drawGypsoCluster(gypsoBack, 326, 126, 8, 22);
  drawGypsoCluster(gypsoBack, 88, 206, 7, 20);
  drawGypsoCluster(gypsoBack, 372, 206, 7, 20);
  drawGypsoCluster(gypsoBack, 230, 84, 7, 20);

  // ٦. 3 براعم ورد ناعمة
  drawBud(buds, 140, 114, -26, "A");
  drawBud(buds, 320, 114, 26, "B");
  drawBud(buds, 230, 80, 0, "C");

  // ٧. الورود الـ 12 التفاعلية
  ROSES_LAYOUT.forEach((cfg, i) => drawSculptedRose(roses, cfg, i));

  // ٨. لمسات جيبسوفيلا أمامية ناعمة بين الورود
  drawGypsoCluster(gypsoFront, 152, 212, 4, 12);
  drawGypsoCluster(gypsoFront, 308, 212, 4, 12);
  drawGypsoCluster(gypsoFront, 230, 168, 4, 12);
  drawGypsoCluster(gypsoFront, 230, 294, 5, 14);
}

/* =====================================================
   تغيير ألوان البوكيه
   ===================================================== */
function setGradientStops(id, colors) {
  const stops = $$(`#${id} stop`);
  colors.forEach((c, i) => { if (stops[i]) stops[i].setAttribute("stop-color", c); });
}

function applyTheme(themeKey, save = false) {
  const t = THEMES[themeKey] || THEMES.royal;
  state.theme = themeKey;
  setGradientStops("roseGradA", t.A);
  setGradientStops("roseGradAInner", t.AIn);
  setGradientStops("roseGradB", t.B);
  setGradientStops("roseGradBInner", t.BIn);
  setGradientStops("roseGradC", t.C);
  setGradientStops("roseGradCInner", t.CIn);
  setGradientStops("ribbonMain", t.ribbon);

  $$(".swatch").forEach(b => b.classList.toggle("is-active", b.dataset.theme === themeKey));
  if (save && !isSharedView) persist();
}

$$(".swatch").forEach(btn => btn.addEventListener("click", () => {
  applyTheme(btn.dataset.theme, true);
  burstPetals(innerWidth / 2, innerHeight * 0.42, 16);
  showToast(`تم تغيير اللون إلى: ${btn.title} 💐`);
}));

/* =====================================================
   التفاعل مع الورود + عرض الرسائل المخفية
   ===================================================== */
function selectRose(idx, clientX, clientY) {
  activeRoseIdx = idx;
  openedRoses.add(idx);

  $$(".rose-unit").forEach(u => {
    const i = Number(u.dataset.idx);
    u.classList.toggle("is-selected", i === idx);
    if (openedRoses.has(i)) u.classList.add("is-opened");
  });

  const note = state.roseNotes[idx] || DEFAULT_BOUQUET.roseNotes[idx % DEFAULT_BOUQUET.roseNotes.length];
  $("#roseBadge").textContent = `🌹 وردة رقم ${idx + 1}`;
  $("#roseNoteText").textContent = note;
  $("#roseCount").textContent = `${openedRoses.size} / ${ROSES_LAYOUT.length}`;

  const box = $("#roseNoteBox");
  box.classList.remove("is-pop");
  void box.offsetWidth;
  box.classList.add("is-pop");

  burstPetals(clientX, clientY, 15);
  if (ambient.playing) ambient.chime(idx);

  if (openedRoses.size === ROSES_LAYOUT.length && !selectRose._celebrated) {
    selectRose._celebrated = true;
    showToast("فتحت كل ورود البوكيه 💐❤ افتح كرت الإهداء!");
    for (let k = 0; k < 4; k++) {
      setTimeout(() => burstPetals(Math.random() * innerWidth, innerHeight * (0.2 + Math.random() * 0.4), 18), k * 220);
    }
  }
}

/* =====================================================
   تحديث النصوص الظاهرة
   ===================================================== */
function renderTexts() {
  $("#bqName").textContent = state.name;
  $("#bqSub").textContent = state.sub;
  $("#tagPreviewName").textContent = "إلى " + state.name;
  $("#cardModalTitle").textContent = "إلى " + state.name;
  $("#cardSign").textContent = "— " + state.from + " ❤";

  const body = $("#cardBody");
  body.innerHTML = "";
  state.cardLines.forEach(line => {
    const p = document.createElement("p");
    p.textContent = line;
    body.appendChild(p);
  });

  if (activeRoseIdx > -1) {
    $("#roseNoteText").textContent = state.roseNotes[activeRoseIdx] || "";
  }
}

/* =====================================================
   إعادة تفتّح البوكيه
   ===================================================== */
function triggerBloom() {
  const svg = $("#bouquetSvg");
  svg.classList.remove("is-bloomed");
  requestAnimationFrame(() => requestAnimationFrame(() => svg.classList.add("is-bloomed")));
}
$("#rebloomBtn").addEventListener("click", () => {
  triggerBloom();
  burstPetals(innerWidth / 2, innerHeight * 0.4, 18);
});

/* =====================================================
   مؤثرات البتلات المتساقطة والشرر الذهبي (Canvas)
   ===================================================== */
const cv = $("#petalsFx"), ctx = cv.getContext("2d");
let W = innerWidth, H = innerHeight;
const driftPetals = [], burstList = [], sparkles = [];

function resize() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  cv.width = W * dpr; cv.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resize();
addEventListener("resize", resize);

function currentPetalPalette() {
  return (THEMES[state.theme] || THEMES.royal).petals;
}

function makeDriftPetal(startTop = false) {
  const pal = currentPetalPalette();
  return {
    x: Math.random() * W,
    y: startTop ? -20 : Math.random() * H,
    rx: Math.random() * 6 + 4.5,
    ry: Math.random() * 9 + 6,
    vy: Math.random() * 0.55 + 0.25,
    vx: (Math.random() - 0.5) * 0.35,
    rot: Math.random() * 6.28,
    vr: (Math.random() - 0.5) * 0.02,
    sway: Math.random() * 6.28,
    alpha: Math.random() * 0.38 + 0.16,
    color: pal[Math.floor(Math.random() * pal.length)]
  };
}

for (let i = 0; i < 18; i++) driftPetals.push(makeDriftPetal(false));
for (let i = 0; i < 42; i++) {
  sparkles.push({ x: Math.random(), y: Math.random(), r: Math.random() * 1.4 + 0.35, t: Math.random() * 6.28, s: Math.random() * 0.02 + 0.006 });
}

function burstPetals(x, y, n = 14) {
  if (reduceMotion) return;
  const pal = currentPetalPalette();
  for (let i = 0; i < n; i++) {
    const ang = Math.random() * Math.PI * 2;
    const sp = Math.random() * 4.5 + 1.4;
    burstList.push({
      x, y,
      vx: Math.cos(ang) * sp,
      vy: Math.sin(ang) * sp - 1.8,
      rx: Math.random() * 5 + 4,
      ry: Math.random() * 7.5 + 5,
      rot: Math.random() * 6.28,
      vr: (Math.random() - 0.5) * 0.12,
      life: 1,
      decay: Math.random() * 0.014 + 0.011,
      color: pal[Math.floor(Math.random() * pal.length)]
    });
  }
}

function drawPetalShape(x, y, rx, ry, rot, color, alpha) {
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

function animateFx() {
  ctx.clearRect(0, 0, W, H);
  sparkles.forEach(s => {
    s.t += s.s;
    ctx.globalAlpha = 0.18 + Math.sin(s.t) * 0.25 + 0.25;
    ctx.fillStyle = "#fbe4a9";
    ctx.beginPath();
    ctx.arc(s.x * W, s.y * H, s.r, 0, 6.28);
    ctx.fill();
  });
  driftPetals.forEach((p, i) => {
    p.y += p.vy;
    p.sway += 0.015;
    p.x += p.vx + Math.sin(p.sway) * 0.4;
    p.rot += p.vr;
    if (p.y > H + 30) driftPetals[i] = makeDriftPetal(true);
    drawPetalShape(p.x, p.y, p.rx, p.ry, p.rot, p.color, p.alpha);
  });
  for (let i = burstList.length - 1; i >= 0; i--) {
    const b = burstList[i];
    b.x += b.vx; b.y += b.vy; b.vy += 0.09; b.vx *= 0.985; b.rot += b.vr; b.life -= b.decay;
    if (b.life <= 0) { burstList.splice(i, 1); continue; }
    drawPetalShape(b.x, b.y, b.rx, b.ry, b.rot, b.color, b.life);
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(animateFx);
}
if (!reduceMotion) animateFx();

/* =====================================================
   الأغنية المدمجة الثابتة للكل (song.m4a)
   ===================================================== */
const bqAudio = new Audio("song.m4a");
bqAudio.loop = true;
bqAudio.preload = "auto";
bqAudio.playsInline = true;

const ambient = {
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
  tone(freq, dur = 1.4, vol = 0.06) {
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
    this.tone(scale[idx % scale.length], 1.1, 0.075);
  },
  toggle() {
    if (this.playing) {
      this.playing = false;
      clearInterval(this.timer);
      bqAudio.pause();
      $("#soundBtn").classList.remove("is-playing");
      $("#soundLabel").textContent = "موسيقى";
      return;
    }
    this.playing = true;
    this.usingFile = true;
    $("#soundBtn").classList.add("is-playing");
    $("#soundLabel").textContent = "شغّالة";
    bqAudio.play().catch(() => {
      this.usingFile = false;
      this.ensure();
      const notes = [523.25, 659.25, 783.99, 987.77, 880.0, 659.25, 587.33, 493.88, 440.0, 523.25, 659.25, 783.99];
      const playOne = () => {
        if (!this.playing) return;
        this.tone(notes[this.step % notes.length], 1.6, 0.055);
        this.step++;
      };
      playOne();
      this.timer = setInterval(playOne, 480);
    });
  }
};
$("#soundBtn").addEventListener("click", () => ambient.toggle());

/* =====================================================
   نافذة كرت الإهداء
   ===================================================== */
const cardModal = $("#cardModal");
function openCardModal() {
  cardModal.classList.add("is-open");
  cardModal.setAttribute("aria-hidden", "false");
  burstPetals(innerWidth / 2, innerHeight / 2, 18);
}
function closeCardModal() {
  cardModal.classList.remove("is-open");
  cardModal.setAttribute("aria-hidden", "true");
}
$("#openCardBtn").addEventListener("click", openCardModal);
$("#giftTag").addEventListener("click", openCardModal);
$("#giftTag").addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openCardModal(); } });
$("#closeCardBtn").addEventListener("click", closeCardModal);
$("#cardBackdrop").addEventListener("click", closeCardModal);

/* =====================================================
   لوحة تعديل البوكيه ومشاركتها
   ===================================================== */
const editorModal = $("#editorModal");
function openEditor() {
  $("#edName").value = state.name;
  $("#edFrom").value = state.from;
  $("#edSub").value = state.sub;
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
  state.name = $("#edName").value.trim() || DEFAULT_BOUQUET.name;
  state.from = $("#edFrom").value.trim() || DEFAULT_BOUQUET.from;
  state.sub = $("#edSub").value.trim() || DEFAULT_BOUQUET.sub;
  const cLines = $("#edCardText").value.split(/\n+/).map(x => x.trim()).filter(Boolean);
  state.cardLines = cLines.length ? cLines : DEFAULT_BOUQUET.cardLines;
  const rLines = $("#edRoseNotes").value.split(/\n+/).map(x => x.trim()).filter(Boolean);
  state.roseNotes = rLines.length ? rLines : DEFAULT_BOUQUET.roseNotes;
}

function buildShareUrl() {
  collectEdits();
  persist();
  renderTexts();
  const base = location.href.split("#")[0].split("?")[0];
  return `${base}#b=${encodeShare(state)}`;
}

$("#editFab").addEventListener("click", openEditor);
$("#closeEditorBtn").addEventListener("click", closeEditor);
$("#editorBackdrop").addEventListener("click", closeEditor);

$("#saveBtn").addEventListener("click", () => {
  collectEdits();
  persist();
  renderTexts();
  closeEditor();
  burstPetals(innerWidth / 2, innerHeight / 2, 20);
  showToast("تم حفظ تعديلات البوكيه ✓");
});

$("#copyLinkBtn").addEventListener("click", async () => {
  const url = buildShareUrl();
  try {
    await navigator.clipboard.writeText(url);
    showToast("تم نسخ رابط البوكيه ✓ دزه بالواتساب");
  } catch {
    prompt("انسخ رابط البوكيه:", url);
  }
});

$("#waLinkBtn").addEventListener("click", () => {
  const url = buildShareUrl();
  const msg = `سويتلك بوكيه ورد ما تذبل أبداً 💐❤\n${url}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
});

$("#resetBtn").addEventListener("click", () => {
  if (!confirm("ترجع البوكيه للإعدادات الأصلية؟")) return;
  localStorage.removeItem(STORAGE_KEY);
  state = structuredClone(DEFAULT_BOUQUET);
  applyTheme(state.theme, false);
  renderTexts();
  openEditor();
  showToast("تم الرجوع للوضع الأصلي");
});

/* =====================================================
   التشغيل الأولي
   ===================================================== */
buildBouquetSVG();
applyTheme(state.theme, false);
renderTexts();
setTimeout(triggerBloom, 140);
