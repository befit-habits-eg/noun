/* ============================================================
   سكون v41 — الشاشات الجديدة: الهدوء، الكوخ، لوّني، النوم، البحر.
   الملف ده بيتحمّل قبل app.js، وبيعرض نفسه على window.SK41.
   app.js بيستخدم SK41.views لأي شاشة جديدة، و SK41.homeLead لأول شاشة.
   ============================================================ */
import { r as React } from "./c-vendor-C3VLOCS9.js";
import { A as Screen, I as Icon, S as Btn, b as setLayer, s as stopAllAudio, u as useStore, v as buzz } from "./c-shared-CI76eNYV.js";

const h = React.createElement;
const { useState, useEffect, useRef, useMemo, useCallback } = React;

/* ---------- صوت الحكاية ---------- */
function arabicVoice() {
  try {
    const all = window.speechSynthesis.getVoices().filter((v) => (v.lang || "").toLowerCase().indexOf("ar") === 0);
    return all.filter((v) => /eg/i.test(v.lang))[0] || all[0] || null;
  } catch {
    return null;
  }
}
function speak(text, onEnd) {
  try {
    if (!("speechSynthesis" in window)) return onEnd && onEnd();
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "ar-EG";
    u.rate = 0.78;
    u.pitch = 0.98;
    u.volume = 0.92;
    const v = arabicVoice();
    if (v) u.voice = v;
    let done = false;
    const fin = () => {
      if (done) return;
      done = true;
      onEnd && onEnd();
    };
    u.onend = fin;
    u.onerror = fin;
    window.speechSynthesis.speak(u);
  } catch {
    onEnd && onEnd();
  }
}
function hushVoice() {
  try {
    window.speechSynthesis.cancel();
  } catch {}
}

/* ---------- كروت أول شاشة ---------- */
function LeadCard({ id, title, note, icon, wide, tone, onOpen }) {
  return h(
    "button",
    { type: "button", className: "sk41-lead-card " + (wide ? "is-wide " : "") + tone, onClick: () => { buzz(8); onOpen(id); } },
    h("span", { className: "sk41-lead-ico" }, h(Icon, { name: icon, size: 20 })),
    h("span", null, h("strong", null, title), h("small", null, note)),
  );
}
function HomeLead({ onOpen }) {
  return h(
    "div",
    { className: "sk41-lead" },
    h(LeadCard, { id: "rasail", title: "رسائل ربانية", note: "آيات وحكم صغيرة", icon: "spark", tone: "sk41-lead-a", onOpen }),
    h(LeadCard, { id: "calm", title: "الهدوء", note: "أجواء وأصوات تهدّي", icon: "waves", tone: "sk41-lead-b", onOpen }),
    h(LeadCard, { id: "urgent", title: "هدوء الطوارئ", note: "لو متضايقة أو متعصبة… دقيقة واحدة", icon: "breath", tone: "sk41-lead-c", wide: true, onOpen }),
  );
}

/* ---------- ١) الهدوء ---------- */
const CALM_ITEMS = [
  { id: "cottage", title: "الكوخ", note: "مطر ودفاية وحكاية", icon: "fire" },
  { id: "ambience", title: "أجواء", note: "اقعدي في جو لوحده", icon: "waves" },
  { id: "sounds", title: "أصوات هادية", note: "اخلطي اللي يعجبك", icon: "headphones" },
  { id: "sea", title: "بحر حقيقي", note: "موج بيتحرك", icon: "bubbles" },
  { id: "tales", title: "حواديت", note: "حكايات قصيرة", icon: "book" },
  { id: "sleep", title: "نوم", note: "تهدية قبل ما تنامي", icon: "moon" },
  { id: "breath", title: "تنفّس موجّه", note: "٣ إيقاعات", icon: "breath" },
  { id: "adhkar", title: "أذكار ومسبحة", note: "ذكر وعدّ هادي", icon: "beads" },
];
function Calm({ onOpen }) {
  return h(
    Screen,
    { title: "الهدوء", hint: "كل اللي بيهدّي في مكان واحد. اختاري اللي يناسب ثانيتك دي." },
    h(
      "div",
      { className: "sk41-hub" },
      CALM_ITEMS.map((it) =>
        h(
          "button",
          { key: it.id, type: "button", className: "sk41-hub-btn", onClick: () => { buzz(8); onOpen(it.id); } },
          h("span", { className: "sk41-lead-ico" }, h(Icon, { name: it.icon, size: 20 })),
          h("strong", null, it.title),
          h("small", null, it.note),
        ),
      ),
    ),
    h("p", { className: "sk-soft" }, "مفيش حاجة هنا بتحتاج نت، وكل حاجة بتفضل على تليفونك."),
  );
}

/* ---------- ٢) الكوخ ---------- */
const COTTAGE_SCENES = [
  { cam: "door", t: "الدنيا كانت مطر، وإنتي جاية تجري… وباب الكوخ كان مفتوح لك." },
  { cam: "door", t: "قفلتي الباب وراكي، وحسّيتي إن الدنيا كلها بقت بعيد… في حتة دافية." },
  { cam: "window", t: "برّه، الغابة كلها مطر. الشجر بيشرب، والورق بيلمع من الماية." },
  { cam: "window", t: "الرعد جاي من بعيد… صوت طويل وهادي، كأن السما بتتنفس. مفيش حاجة تخوّف." },
  { cam: "fire", t: "الدفاية شغالة، وحجرها بقى دافي. حتى الحيطة اللي جنبها بقت دافية." },
  { cam: "fire", t: "في كوباية شاي سخنة، والبخار بيطلع منها على مهله." },
  { cam: "window", t: "قعدتي جنب الشباك، وسمعتي المطر بيرنّ على الزجاج… نقطة… نقطة." },
  { cam: "window", t: "مش لازم تعملي حاجة دلوقتي. الكوخ دافي، والمطر برّه، وإنتي في أمان." },
  { cam: "door", t: "خدي نفس طويل… وسيبي المطر يغسّل اللي جواكي." },
  { cam: "door", t: "ولو عايزة تقعدي هنا شوية كمان… الكوخ مستنيكي في أي وقت." },
];
const CAMS = {
  door: { s: 1, x: 0, y: 0 },
  window: { s: 1.42, x: -76, y: -50 },
  fire: { s: 1.62, x: -40, y: -104 },
};

function CottageScene({ cam, stormy }) {
  const c = CAMS[cam] || CAMS.door;
  const rain = [];
  for (let i = 0; i < 26; i += 1) {
    const x = 68 + i * 8.6;
    rain.push(h("line", {
      key: "r" + i, x1: x, y1: -14, x2: x - 4, y2: 16,
      className: "sk41-rain-line" + (i % 3 === 0 ? " sk41-rain-b" : ""),
      style: { animationDelay: (i % 7) * 0.13 + "s" },
    }));
  }
  return h(
    "svg",
    { viewBox: "0 0 360 240", preserveAspectRatio: "xMidYMid slice", "aria-hidden": "true" },
    h(
      "defs",
      null,
      h("linearGradient", { id: "sk41-wall", x1: "0", y1: "0", x2: "0", y2: "1" }, h("stop", { offset: "0%", stopColor: "#4a3223" }), h("stop", { offset: "70%", stopColor: "#2d1d14" }), h("stop", { offset: "100%", stopColor: "#241610" })),
      h("linearGradient", { id: "sk41-floor", x1: "0", y1: "0", x2: "0", y2: "1" }, h("stop", { offset: "0%", stopColor: "#332116" }), h("stop", { offset: "100%", stopColor: "#150d09" })),
      h("linearGradient", { id: "sk41-sky", x1: "0", y1: "0", x2: "0", y2: "1" }, h("stop", { offset: "0%", stopColor: "#22395a" }), h("stop", { offset: "55%", stopColor: "#152a44" }), h("stop", { offset: "100%", stopColor: "#0b1826" })),
      h("radialGradient", { id: "sk41-fire", cx: "0.5", cy: "0.5", r: "0.5" }, h("stop", { offset: "0%", stopColor: "#ffd79a", stopOpacity: "0.95" }), h("stop", { offset: "40%", stopColor: "#ffab5c", stopOpacity: "0.5" }), h("stop", { offset: "100%", stopColor: "#ff8a3d", stopOpacity: "0" })),
      h("linearGradient", { id: "sk41-doorlight", x1: "0", y1: "0", x2: "1", y2: "0" }, h("stop", { offset: "0%", stopColor: "#9fc4e0", stopOpacity: "0.35" }), h("stop", { offset: "100%", stopColor: "#9fc4e0", stopOpacity: "0" })),
      h("clipPath", { id: "sk41-win" }, h("rect", { x: 74, y: 30, width: 212, height: 128, rx: 4 })),
    ),
    h(
      "g",
      { style: { transform: `translate(${c.x}px, ${c.y}px) scale(${c.s})`, transformOrigin: "180px 120px", transition: "transform 2.6s cubic-bezier(.4,.1,.2,1)" } },
      h("rect", { width: 360, height: 240, fill: "url(#sk41-wall)" }),
      h("g", { stroke: "#1e120c", strokeWidth: 1, opacity: 0.4 }, [46, 92, 138, 184].map((y) => h("line", { key: "pl" + y, x1: 0, y1: y, x2: 360, y2: y }))),
      h("rect", { y: 186, width: 360, height: 54, fill: "url(#sk41-floor)" }),
      h("ellipse", { cx: 196, cy: 218, rx: 104, ry: 18, fill: "#4b3026", opacity: 0.55 }),
      h("ellipse", { cx: 196, cy: 218, rx: 82, ry: 12, fill: "#63392e", opacity: 0.45 }),
      /* الباب اللي دخلت منه */
      h("rect", { x: 316, y: 88, width: 46, height: 104, rx: 3, fill: "#2a190f" }),
      h("rect", { x: 320, y: 92, width: 38, height: 96, rx: 2, fill: "#180e08" }),
      h("rect", { x: 320, y: 182, width: 38, height: 5, fill: "url(#sk41-doorlight)" }),
      h("circle", { cx: 325, cy: 142, r: 2.2, fill: "#c9a253", opacity: 0.85 }),
      /* الشباك */
      h("rect", { x: 66, y: 22, width: 228, height: 144, rx: 10, fill: "#33201a" }),
      h(
        "g",
        { clipPath: "url(#sk41-win)" },
        h("rect", { x: 74, y: 30, width: 212, height: 128, fill: "url(#sk41-sky)" }),
        h("path", { d: "M74 158 L92 104 L110 134 L126 92 L146 158 Z", fill: "#0d1f1f" }),
        h("path", { d: "M140 158 L158 108 L174 138 L190 100 L208 158 Z", fill: "#0a1818" }),
        h("path", { d: "M202 158 L222 114 L238 142 L254 106 L272 158 Z", fill: "#0d1f1f" }),
        h("path", { d: "M74 158 L286 158 L286 148 Q200 140 74 148 Z", fill: "#0a1413" }),
        h("g", { stroke: "#b6dced", strokeWidth: 1, strokeLinecap: "round", opacity: 0.55 }, rain),
        h("g", { fill: "#cfe6f2", opacity: 0.25 },
          h("circle", { cx: 96, cy: 120, r: 1.2 }), h("circle", { cx: 150, cy: 140, r: 1 }), h("circle", { cx: 210, cy: 118, r: 1.3 }), h("circle", { cx: 250, cy: 146, r: 1 })),
        h("rect", { x: 74, y: 30, width: 212, height: 128, fill: "#dfe9ff", className: "sk41-flash", style: { animationDuration: stormy ? "7s" : "15s" } }),
      ),
      h("rect", { x: 176, y: 30, width: 8, height: 128, fill: "#33201a" }),
      h("rect", { x: 74, y: 90, width: 212, height: 7, fill: "#33201a" }),
      h("rect", { x: 60, y: 164, width: 240, height: 11, rx: 4, fill: "#402a1a" }),
      h("path", { d: "M56 22 q20 76 2 150 l-20 0 l0 -150 Z", fill: "#573a29", opacity: 0.95 }),
      h("path", { d: "M304 22 q-20 76 -2 150 l20 0 l0 -150 Z", fill: "#573a29", opacity: 0.95 }),
      /* الكوباية على الشباك */
      h("g", null,
        h("rect", { x: 246, y: 142, width: 26, height: 22, rx: 5, fill: "#ecdfc6" }),
        h("path", { d: "M272 147 q9 4 0 12", fill: "none", stroke: "#ecdfc6", strokeWidth: 3 }),
        h("path", { d: "M254 136 q4 -8 0 -14", fill: "none", stroke: "#f6ecd9", strokeWidth: 2, opacity: 0.7, className: "sk41-steam" }),
        h("path", { d: "M262 136 q4 -8 0 -14", fill: "none", stroke: "#f6ecd9", strokeWidth: 2, opacity: 0.5, className: "sk41-steam", style: { animationDelay: "1.4s" } }),
      ),
      /* الدفاية */
      h("circle", { cx: 60, cy: 176, r: 88, fill: "url(#sk41-fire)", opacity: 0.5, className: "sk41-glow" }),
      h("ellipse", { cx: 78, cy: 210, rx: 104, ry: 28, fill: "url(#sk41-fire)", opacity: 0.34 }),
      h("rect", { x: 24, y: 150, width: 70, height: 52, rx: 8, fill: "#42302a" }),
      h("rect", { x: 30, y: 156, width: 58, height: 40, rx: 5, fill: "#1d1310" }),
      h("rect", { x: 34, y: 160, width: 50, height: 32, rx: 3, fill: "#ffb15e", opacity: 0.92, className: "sk41-glow" }),
      h("g", { stroke: "#1d1310", strokeWidth: 2.4, opacity: 0.65 }, [46, 59, 72].map((x) => h("line", { key: "gr" + x, x1: x, y1: 162, x2: x, y2: 190 }))),
      h("rect", { x: 28, y: 202, width: 62, height: 7, rx: 3, fill: "#2a1c14" }),
      h("rect", { x: 36, y: 209, width: 6, height: 8, rx: 2, fill: "#241610" }),
      h("rect", { x: 76, y: 209, width: 6, height: 8, rx: 2, fill: "#241610" }),
    ),
  );
}

function Cottage({ onBack }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [mixOn, setMixOn] = useState(true);
  const [levels, setLevels] = useStore("sk41.cottage.mix.v1", { rain: 0.5, thunder: 0.28, fire: 0.22, wind: 0.18 });
  const scene = COTTAGE_SCENES[i];

  useEffect(() => {
    if (!mixOn) {
      stopAllAudio();
      return;
    }
    setLayer("rain", levels.rain);
    setLayer("thunder", levels.thunder);
    setLayer("fire", levels.fire);
    setLayer("wind", levels.wind);
    return () => stopAllAudio();
  }, [mixOn, levels.rain, levels.thunder, levels.fire, levels.wind]);

  const audioRef = useRef(null);
  const stopVoice = () => {
    hushVoice();
    const a = audioRef.current;
    if (a) {
      try {
        a.pause();
        a.onended = null;
        a.onerror = null;
      } catch {}
    }
  };
  const clip = (n) => "audio/cottage-" + String(n + 1).padStart(2, "0") + ".mp3";
  const playScene = (n, onEnd) => {
    let a = audioRef.current;
    if (!a) {
      a = new Audio();
      audioRef.current = a;
    }
    let fell = false;
    const fallback = () => {
      if (fell) return;
      fell = true;
      speak(COTTAGE_SCENES[n].t, onEnd);
    };
    try {
      a.pause();
      a.onended = onEnd;
      a.onerror = fallback;
      a.src = clip(n);
      a.currentTime = 0;
      const pr = a.play();
      if (pr && pr.catch) pr.catch(fallback);
    } catch {
      fallback();
    }
  };
  useEffect(() => {
    if (!playing) {
      stopVoice();
      return;
    }
    playScene(i, () => {
      setI((n) => {
        if (n + 1 >= COTTAGE_SCENES.length) {
          setPlaying(false);
          return n;
        }
        return n + 1;
      });
    });
    return stopVoice;
  }, [playing, i]);

  useEffect(() => {
    if (!playing || i + 1 >= COTTAGE_SCENES.length) return;
    const pre = new Audio();
    pre.preload = "auto";
    pre.src = clip(i + 1);
  }, [playing, i]);

  useEffect(() => () => {
    stopVoice();
    stopAllAudio();
  }, []);

  const go = (d) => {
    stopVoice();
    setI((n) => Math.min(COTTAGE_SCENES.length - 1, Math.max(0, n + d)));
  };
  const toggleMix = (k) => {
    buzz(6);
    const on = (levels[k] || 0) > 0.05;
    setLevels({ ...levels, [k]: on ? 0 : k === "thunder" ? 0.28 : k === "fire" ? 0.22 : k === "wind" ? 0.18 : 0.5 });
  };

  return h(
    "div",
    { className: "sk41-cottage" },
    h("button", { type: "button", className: "sk-back", onClick: onBack, style: { marginBlockEnd: 10 } }, "رجوع"),
    h(
      "div",
      { className: "sk41-stage" },
      h(CottageScene, { cam: scene.cam, stormy: scene.cam === "window" }),
    ),
    h("div", { className: "sk41-mix" },
      h("button", { type: "button", className: "sk41-chip " + (mixOn ? "is-on" : ""), onClick: () => { buzz(6); setMixOn((v) => !v); } }, h(Icon, { name: mixOn ? "waves" : "headphones", size: 13 }), mixOn ? "الأصوات" : "مقفولة"),
      ["rain", "thunder", "fire", "wind"].map((k) =>
      h("button", { key: k, type: "button", className: "sk41-chip " + ((levels[k] || 0) > 0.05 ? "is-on" : ""), onClick: () => toggleMix(k) },
        k === "rain" ? "مطر" : k === "thunder" ? "رعد" : k === "fire" ? "دفاية" : "رياح"),
    )),
    h("div", { className: "sk41-line", key: i }, h("p", null, scene.t)),
    h(
      "div",
      { className: "sk41-nav" },
      h("button", { type: "button", className: "sk-btn sk41-nav-side", onClick: () => go(-1), disabled: i === 0, "aria-label": "اللي قبله" }, "السابق"),
      h(
        "button",
        {
          type: "button",
          className: "sk-btn sk-btn-strong sk41-nav-main",
          onClick: () => {
            buzz(10);
            if (playing) {
              setPlaying(false);
            } else {
              if (i === COTTAGE_SCENES.length - 1) setI(0);
              setPlaying(true);
            }
          },
        },
        playing ? "وقفي الحكاية" : i === COTTAGE_SCENES.length - 1 ? "من الأول" : "اقريها لي",
      ),
      h("button", { type: "button", className: "sk-btn sk41-nav-side", onClick: () => go(1), disabled: i === COTTAGE_SCENES.length - 1, "aria-label": "اللي بعده" }, "التالي"),
    ),
    h("div", { className: "sk41-dots" }, COTTAGE_SCENES.map((_, n) => h("span", { key: n, className: n === i ? "is-on" : "" }))),
    h("p", { className: "sk-soft" }, "الحكاية بصوت دافي مسجّل، ولو الملف مش موجود بتتقرا بصوت التليفون. الأصوات بتتعمل جوّه التطبيق، من غير نت."),
  );
}

/* ---------- ٣) لوّني ---------- */
const PALETTE = ["#f7a8b8", "#f6c98f", "#ffe08a", "#b7e4a8", "#8fd3c7", "#9ec9f5", "#b8a8f0", "#f4a3a3", "#d9b45f", "#c9a27a", "#fffdf7", "#3a3a44"];
const PAGES = [
  {
    id: "heart",
    name: "قلب",
    shapes: [
      { d: "M150 236 C64 180 46 116 94 88 C124 70 146 90 150 108 C154 90 176 70 206 88 C254 116 236 180 150 236 Z" },
      { d: "M150 108 C160 128 168 140 176 146 C164 152 140 152 126 146 C136 138 144 126 150 108 Z" },
      { d: "M60 70 a16 16 0 1 0 0.1 0 Z" },
      { d: "M244 64 a13 13 0 1 0 0.1 0 Z" },
      { d: "M236 196 a18 18 0 1 0 0.1 0 Z" },
      { d: "M58 176 a11 11 0 1 0 0.1 0 Z" },
      { d: "M96 40 q18 -18 36 0 q-18 18 -36 0 Z" },
      { d: "M198 44 q16 -16 32 0 q-16 16 -32 0 Z" },
    ],
  },
  {
    id: "moon",
    name: "قمر",
    shapes: [
      { d: "M176 52 a74 74 0 1 0 0 148 a58 58 0 1 1 0 -148 Z" },
      { d: "M232 64 l7 15 16 2 -12 11 3 16 -14 -8 -14 8 3 -16 -12 -11 16 -2 Z" },
      { d: "M86 62 l6 13 14 2 -10 9 2 14 -12 -7 -12 7 2 -14 -10 -9 14 -2 Z" },
      { d: "M246 158 l5 11 12 1 -9 8 2 12 -10 -6 -10 6 2 -12 -9 -8 12 -1 Z" },
      { d: "M108 196 a10 10 0 1 0 0.1 0 Z" },
      { d: "M204 214 a7 7 0 1 0 0.1 0 Z" },
      { d: "M60 140 a8 8 0 1 0 0.1 0 Z" },
      { d: "M150 240 q10 -22 22 -4 q-12 12 -22 4 Z" },
    ],
  },
  {
    id: "cup",
    name: "كوباية",
    shapes: [
      { d: "M92 128 h116 v56 a40 40 0 0 1 -40 40 h-36 a40 40 0 0 1 -40 -40 Z" },
      { d: "M208 138 q34 6 34 30 q0 24 -34 28 l0 -18 q16 -2 16 -12 q0 -10 -16 -12 Z" },
      { d: "M74 232 h152 a10 10 0 0 1 -10 10 h-132 a10 10 0 0 1 -10 -10 Z" },
      { d: "M120 100 q10 -18 0 -32 q-8 -12 2 -24 q6 10 0 20 q-8 14 2 26 Z" },
      { d: "M150 96 q10 -16 0 -28 q-8 -12 2 -22 q6 10 0 18 q-8 12 2 22 Z" },
      { d: "M180 100 q10 -18 0 -32 q-8 -12 2 -24 q6 10 0 20 q-8 14 2 26 Z" },
      { d: "M60 60 a12 12 0 1 0 0.1 0 Z" },
      { d: "M240 60 a9 9 0 1 0 0.1 0 Z" },
    ],
  },
  {
    id: "flower",
    name: "وردة",
    shapes: [
      { d: "M150 128 a20 20 0 1 0 0.1 0 Z" },
      { d: "M150 128 q-30 -46 0 -58 q30 12 0 58 Z" },
      { d: "M150 128 q46 -30 58 0 q-12 30 -58 0 Z" },
      { d: "M150 128 q30 46 0 58 q-30 -12 0 -58 Z" },
      { d: "M150 128 q-46 30 -58 0 q12 -30 58 0 Z" },
      { d: "M150 128 q-52 -22 -54 -44 q30 2 54 44 Z" },
      { d: "M150 128 q52 22 54 44 q-30 -2 -54 -44 Z" },
      { d: "M150 186 q2 30 -2 56" },
      { d: "M148 206 q-34 -6 -40 22 q34 8 40 -22 Z" },
      { d: "M150 226 q34 -8 40 20 q-34 8 -40 -20 Z" },
    ],
  },
];
function ColourPage({ page, fills, onFill }) {
  return h(
    "svg",
    { viewBox: "0 0 300 280", className: "sk41-colour-svg", role: "img", "aria-label": "صفحة تلوين: " + page.name },
    h("rect", { width: 300, height: 280, fill: "#fffdf7" }),
    page.shapes.map((s, n) =>
      h("path", {
        key: n,
        d: s.d,
        fill: fills[n] || "#fffdf7",
        stroke: "#5b4a3a",
        strokeWidth: 2.2,
        strokeLinejoin: "round",
        strokeLinecap: "round",
        onPointerDown: (ev) => {
          ev.preventDefault();
          onFill(n);
        },
      }),
    ),
  );
}
function Colour({ onBack }) {
  const [pageIdx, setPageIdx] = useState(0);
  const [colour, setColour] = useState(PALETTE[0]);
  const [all, setAll] = useStore("sk41.colour.v1", {});
  const page = PAGES[pageIdx];
  const fills = all[page.id] || {};
  const setFill = (n) => {
    buzz(5);
    setAll({ ...all, [page.id]: { ...fills, [n]: colour } });
  };
  const reset = () => {
    buzz(8);
    setAll({ ...all, [page.id]: {} });
  };
  return h(
    "div",
    null,
    h("button", { type: "button", className: "sk-back", onClick: onBack, style: { marginBlockEnd: 10 } }, "رجوع"),
    h("h2", { className: "sk-act-title", style: { marginBlockStart: 0 } }, "لوّني"),
    h("p", { className: "sk-act-hint" }, "دوسي على أي حتة في الرسمة تتلوّن باللون اللي تحت. الرسمة بتتحفظ على تليفونك لوحدها."),
    h("div", { className: "sk41-colour-tabs" }, PAGES.map((p, n) =>
      h("button", { key: p.id, type: "button", className: "sk41-tab " + (n === pageIdx ? "is-on" : ""), onClick: () => { buzz(6); setPageIdx(n); } }, p.name),
    )),
    h("div", { className: "sk41-colour-page" }, h(ColourPage, { page, fills, onFill: setFill })),
    h("div", { className: "sk41-colour-row" },
      h(Btn, { onClick: reset }, "امسحي الصفحة"),
    ),
    h("div", { className: "sk41-palette" }, PALETTE.map((c) =>
      h("button", {
        key: c,
        type: "button",
        className: "sk41-swatch " + (c === colour ? "is-on" : ""),
        style: { "--sw": c },
        "aria-label": "لون " + c,
        onClick: () => { buzz(4); setColour(c); },
      }),
    )),
  );
}

/* ---------- ٤) نوم ---------- */
const ar = (n) => String(n).replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
const SLEEP_STEPS = [
  { t: "اقفلي الشاشة العالية، وسيبي نور واطي في الأوضة." },
  { t: "كوباية مية صغيرة جنب السرير." },
  { t: "اكتبي أي حاجة في دماغك في «مساحتي»، وبعدها اسبيها لـ بكرة." },
  { t: "افتحي حكاية هادية، وخلي الصوت واطي، وسيبي العين تقفل لوحدها." },
];
function Sleep({ onBack, onOpen }) {
  const [mins, setMins] = useState(0);
  const [left, setLeft] = useState(0);
  const [done, setDone] = useStore("sk41.sleep.steps.v1", []);
  const timer = useRef(null);

  const stop = useCallback(() => {
    if (timer.current) window.clearInterval(timer.current);
    timer.current = null;
    stopAllAudio();
    setMins(0);
    setLeft(0);
  }, []);

  useEffect(() => () => {
    if (timer.current) window.clearInterval(timer.current);
    stopAllAudio();
  }, []);

  const start = (m) => {
    buzz(10);
    if (timer.current) window.clearInterval(timer.current);
    const total = m * 60;
    setMins(m);
    setLeft(total);
    setLayer("rain", 0.45);
    setLayer("hush", 0.3);
    setLayer("fire", 0.12);
    setLayer("thunder", 0.1);
    timer.current = window.setInterval(() => {
      setLeft((l) => {
        const n = l - 5;
        if (n <= 0) {
          if (timer.current) window.clearInterval(timer.current);
          timer.current = null;
          stopAllAudio();
          setMins(0);
          return 0;
        }
        const f = n / total;
        setLayer("rain", 0.45 * f);
        setLayer("hush", 0.3 * f);
        setLayer("fire", 0.12 * f);
        setLayer("thunder", 0.1 * f);
        return n;
      });
    }, 5000);
  };

  const mmss = (s) => {
    const m = Math.floor(s / 60);
    const r = s % 60;
    return (m > 0 ? ar(m) + " د " : "") + ar(r) + " ث";
  };
  const toggleStep = (n) => {
    buzz(6);
    setDone(done.indexOf(n) > -1 ? done.filter((x) => x !== n) : done.concat([n]));
  };

  return h(
    "div",
    null,
    h("button", { type: "button", className: "sk-back", onClick: () => { stop(); onBack(); }, style: { marginBlockEnd: 10 } }, "رجوع"),
    h(
      "div",
      { className: "sk41-sleep-hero" },
      h("span", { className: "sk41-moon" }, h(Icon, { name: "moon", size: 26 })),
      h("strong", null, "نوم على مهله"),
      h("p", null, "أصوات هادية بتقل شوية بشوية لحد ما تسكت لوحدها. إنتي مش محتاجة تعملي حاجة."),
      h("div", { className: "sk41-timer" }, [15, 30, 45, 60].map((m) =>
        h("button", { key: m, type: "button", className: mins === m ? "is-on" : "", onClick: () => start(m) }, ar(m) + " دقيقة"),
      )),
      mins > 0
        ? h("div", { className: "sk41-sleep-now" }, "فاضل " + mmss(left) + " والصوت هيخف لوحده. ", h("button", { type: "button", className: "sk41-chip", onClick: stop, style: { marginInlineStart: 6 } }, "وقفي"))
        : h("div", { className: "sk41-sleep-now" }, "اختاري وقت، والصوت هيبدأ يخف من أول ثانية."),
    ),
    h("h3", { className: "sk-set-group", style: { marginBlockStart: 18 } }, "قبل ما تنامي"),
    h("div", { className: "sk41-steps" }, SLEEP_STEPS.map((s, n) =>
      h("button", { key: n, type: "button", className: "sk41-step " + (done.indexOf(n) > -1 ? "is-done" : ""), onClick: () => toggleStep(n) },
        h("span", { className: "sk41-step-num" }, done.indexOf(n) > -1 ? "✓" : n + 1),
        h("span", null, s.t),
      ),
    )),
    h("div", { className: "sk-row", style: { flexWrap: "wrap" } },
      h(Btn, { onClick: () => onOpen("cottage") }, "افتحي الكوخ"),
      h(Btn, { onClick: () => onOpen("story") }, "حكاية للنوم"),
    ),
    h("p", { className: "sk-soft" }, "ده كلام تهدية وروتين بسيط، مش علاج. لو النوم مش بيجي بقاله فترة طويلة، الكلام مع دكتور أحسن."),
  );
}

/* ---------- ٥) بحر حقيقي ---------- */
function SeaScene({ amp }) {
  const wave = (y, a) => "M-140 " + y + " q70 -" + a + " 140 0 t140 0 t140 0 t140 0 t140 0 t140 0 V300 H-140 Z";
  const foam = (y, a) => "M-140 " + (y + 3) + " q70 -" + a + " 140 0 t140 0 t140 0 t140 0 t140 0 t140 0";
  const bands = [
    { y: 138, a: 5, fill: "url(#sk41-sea-1)", cls: "sk41-wave-a", foam: 0.35 },
    { y: 156, a: 7 * amp, fill: "url(#sk41-sea-2)", cls: "sk41-wave-b", foam: 0.45 },
    { y: 176, a: 9 * amp, fill: "url(#sk41-sea-3)", cls: "sk41-wave-a", foam: 0.5 },
    { y: 200, a: 12 * amp, fill: "url(#sk41-sea-4)", cls: "sk41-wave-c", foam: 0.6 },
    { y: 228, a: 15 * amp, fill: "url(#sk41-sea-5)", cls: "sk41-wave-b", foam: 0.7 },
  ];
  return h(
    "svg",
    { viewBox: "0 0 360 280", preserveAspectRatio: "xMidYMid slice", "aria-hidden": "true" },
    h(
      "defs",
      null,
      h("linearGradient", { id: "sk41-sea-sky", x1: "0", y1: "0", x2: "0", y2: "1" }, h("stop", { offset: "0%", stopColor: "#7cb8dd" }), h("stop", { offset: "48%", stopColor: "#c6e2f0" }), h("stop", { offset: "78%", stopColor: "#f0e2cc" }), h("stop", { offset: "100%", stopColor: "#f7e6cd" })),
      h("linearGradient", { id: "sk41-sea-1", x1: "0", y1: "0", x2: "0", y2: "1" }, h("stop", { offset: "0%", stopColor: "#4f9dc0" }), h("stop", { offset: "100%", stopColor: "#3a86ab" })),
      h("linearGradient", { id: "sk41-sea-2", x1: "0", y1: "0", x2: "0", y2: "1" }, h("stop", { offset: "0%", stopColor: "#3b8db4" }), h("stop", { offset: "100%", stopColor: "#2a7096" })),
      h("linearGradient", { id: "sk41-sea-3", x1: "0", y1: "0", x2: "0", y2: "1" }, h("stop", { offset: "0%", stopColor: "#2b7ba3" }), h("stop", { offset: "100%", stopColor: "#1d5d80" })),
      h("linearGradient", { id: "sk41-sea-4", x1: "0", y1: "0", x2: "0", y2: "1" }, h("stop", { offset: "0%", stopColor: "#1f6a91" }), h("stop", { offset: "100%", stopColor: "#14496b" })),
      h("linearGradient", { id: "sk41-sea-5", x1: "0", y1: "0", x2: "0", y2: "1" }, h("stop", { offset: "0%", stopColor: "#175b7f" }), h("stop", { offset: "100%", stopColor: "#0a3350" })),
      h("radialGradient", { id: "sk41-sun", cx: "0.5", cy: "0.5", r: "0.5" }, h("stop", { offset: "0%", stopColor: "#fff7e0", stopOpacity: "0.98" }), h("stop", { offset: "60%", stopColor: "#ffeec4", stopOpacity: "0.35" }), h("stop", { offset: "100%", stopColor: "#ffe6b0", stopOpacity: "0" })),
    ),
    h("rect", { width: 360, height: 152, fill: "url(#sk41-sea-sky)" }),
    h("g", { opacity: 0.5, fill: "#ffffff" },
      h("ellipse", { cx: 86, cy: 44, rx: 46, ry: 12 }),
      h("ellipse", { cx: 118, cy: 38, rx: 30, ry: 10 }),
      h("ellipse", { cx: 236, cy: 30, rx: 38, ry: 9 }),
    ),
    h("circle", { cx: 264, cy: 104, r: 62, fill: "url(#sk41-sun)" }),
    h("circle", { cx: 264, cy: 104, r: 15, fill: "#fffaee" }),
    h("g", { className: "sk41-glint" },
      h("ellipse", { cx: 264, cy: 152, rx: 22, ry: 3.4, fill: "#fff8de", opacity: 0.85 }),
      h("ellipse", { cx: 258, cy: 170, rx: 30, ry: 3, fill: "#fff8de", opacity: 0.6 }),
      h("ellipse", { cx: 268, cy: 194, rx: 40, ry: 3, fill: "#fff8de", opacity: 0.45 }),
      h("ellipse", { cx: 260, cy: 222, rx: 50, ry: 3, fill: "#fff8de", opacity: 0.3 }),
    ),
    bands.map((b, n) =>
      h("g", { key: n, className: b.cls },
        h("path", { d: wave(b.y, b.a), fill: b.fill }),
        h("path", { d: foam(b.y, b.a), fill: "none", stroke: "#ffffff", strokeOpacity: b.foam, strokeWidth: 1.6, strokeLinecap: "round" }),
        h("path", { d: foam(b.y + 7, b.a * 0.9), fill: "none", stroke: "#ffffff", strokeOpacity: b.foam * 0.45, strokeWidth: 1 }),
      ),
    ),
    h("g", { fill: "#ffffff", opacity: 0.55 },
      [30, 78, 132, 186, 240, 300, 342].map((x, n) => h("circle", { key: "f" + n, cx: x, cy: 214 + (n % 4) * 14, r: 1.8 - (n % 3) * 0.4 })),
    ),
  );
}

function Sea({ onBack }) {
  const [on, setOn] = useState(true);
  const [levels, setLevels] = useStore("sk41.sea.mix.v1", { waves: 0.55, wind: 0.2 });
  useEffect(() => {
    if (!on) {
      stopAllAudio();
      return;
    }
    setLayer("waves", levels.waves);
    setLayer("wind", levels.wind);
    return () => stopAllAudio();
  }, [on, levels.waves, levels.wind]);
  const set = (k, v) => setLevels({ ...levels, [k]: v });
  return h(
    "div",
    null,
    h("button", { type: "button", className: "sk-back", onClick: () => { stopAllAudio(); onBack(); }, style: { marginBlockEnd: 10 } }, "رجوع"),
    h("div", { className: "sk41-sea" }, h(SeaScene, { amp: 0.7 + levels.waves })),
    h("div", { className: "sk-mixer", style: { marginBlockStart: 12 } },
      h("div", { className: "sk-mixer-head" },
        h("span", null, "صوت البحر"),
        h("button", { type: "button", className: "sk-round " + (on ? "is-on" : ""), onClick: () => { buzz(8); setOn((v) => !v); }, "aria-pressed": on },
          h(Icon, { name: on ? "waves" : "headphones", size: 18 }), h("span", null, on ? "شغّال" : "واقف")),
      ),
      [["waves", "موج"], ["wind", "هوا"]].map(([k, label]) =>
        h("label", { key: k, className: "sk-slider" },
          h("span", { className: "sk-slider-name" }, label),
          h("input", { type: "range", min: 0, max: 100, value: Math.round((levels[k] || 0) * 100), onChange: (e) => set(k, Number(e.target.value) / 100) }),
          h("span", { className: "sk-slider-val" }, Math.round((levels[k] || 0) * 100)),
        ),
      ),
    ),
    h("p", { className: "sk-soft" }, "الموج بيتحرك على الشاشة، والصوت بيتعمل جوّه التطبيق — مفيش فيديو ولا نت."),
  );
}

/* ---------- التسجيل ---------- */
window.SK41 = {
  version: 41,
  views: { calm: Calm, cottage: Cottage, colour: Colour, sleep: Sleep, sea: Sea },
  homeLead: HomeLead,
};
