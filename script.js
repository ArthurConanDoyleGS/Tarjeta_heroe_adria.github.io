const $ = (s) => document.querySelector(s);

// Perfils exclusius d'Adria Gibert — cap referència a altres persones
const profiles = [
  {
    name: "Adria Gibert",
    role: "Domador de Flexbox i Mestre de Media Queries",
    status: "Épic",
    cls: "Hechicero del Layout",
    affinity: "Neó-Català",
    power: "S+",
    energy: 98,
    precisionPct: 95,
    rankPct: 92,
    letter: { precision: "A+", rank: "Épic" },
    hash: "#ADRIA-CSS",
    mission: { 
      title: "Missió activa", 
      body: "Crear dissenys responsius sense trencar el flux natural del document." 
    }
  },
  {
    name: "Adria Gibert",
    role: "Arquitecte de Grids i Responsive Ninja",
    status: "Legendari",
    cls: "Tàctic UI",
    affinity: "Cian Digital",
    power: "S+",
    energy: 97,
    precisionPct: 96,
    rankPct: 94,
    letter: { precision: "A+", rank: "S" },
    hash: "#GRID-ADRIA",
    mission: { 
      title: "Repte de la Rejilla", 
      body: "Construeix un layout complex amb CSS Grid sense cap media query." 
    }
  },
  {
    name: "Adria Gibert",
    role: "Forjador d’Animacions i Microinteraccions",
    status: "Épic",
    cls: "Il·lusionista Frontend",
    affinity: "Violeta Dinàmic",
    power: "A+",
    energy: 92,
    precisionPct: 89,
    rankPct: 86,
    letter: { precision: "A", rank: "Épic" },
    hash: "#ANIM-ADRI",
    mission: { 
      title: "Fluidesa Mànica", 
      body: "Fes que cada element respongui amb suavitat al tocar-lo, veure’l o perdre’l." 
    }
  },
  {
    name: "Adria Gibert",
    role: "Guardià de l’Accessibilitat i Bon Codi",
    status: "Novato Prometedor",
    cls: "Defensor Semàntic",
    affinity: "Verd Ètic",
    power: "A",
    energy: 88,
    precisionPct: 85,
    rankPct: 82,
    letter: { precision: "B+", rank: "A" },
    hash: "#A11Y-ADRI",
    mission: { 
      title: "Codi per a Tots", 
      body: "Assegura que cada component sigui usable amb teclat, lector de pantalla i sense JS." 
    }
  },
  {
    name: "Adria Gibert",
    role: "Optimitzador de Perfomance i Clean Coder",
    status: "Legendari",
    cls: "Enginyer de Lligereza",
    affinity: "Plata Eficient",
    power: "S",
    energy: 95,
    precisionPct: 93,
    rankPct: 90,
    letter: { precision: "A+", rank: "S" },
    hash: "#PERF-ADRI",
    mission: { 
      title: "0ms de Latència", 
      body: "Redueix el bundle, elimina repaints i fes que carregui abans del que parpellegis." 
    }
  }
];

function clamp(n, a, b) {
  return Math.max(a, Math.min(b, n));
}

function setBar(el, pct) {
  const v = clamp(pct, 0, 100) / 100;
  el.style.setProperty("--p", String(v));
}

function apply(p) {
  $("#heroName").textContent = p.name;
  $("#heroRole").textContent = p.role;
  $("#status").textContent = p.status;
  $("#className").textContent = p.cls;
  $("#affinity").textContent = p.affinity;
  $("#powerValue").textContent = p.power;
  $("#energy").textContent = `${p.energy}%`;
  $("#precision").textContent = p.letter.precision;
  $("#rank").textContent = p.letter.rank;

  setBar($("#barEnergy"), p.energy);
  setBar($("#barPrecision"), p.precisionPct);
  setBar($("#barRank"), p.rankPct);

  $("#hash").textContent = p.hash;
  $("#panelStatus").textContent = p.status;
  $("#panelClass").textContent = p.cls;
  $("#panelAffinity").textContent = p.affinity;

  $("#missionTitle").textContent = p.mission.title;
  $("#missionBody").textContent = p.mission.body;

  // ID dinàmic basat en el nom d'Adria
  $("#heroId").textContent = `ADRIA-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

  // Canvi de color del punt segons estat
  const dot = $(".badge__dot");
  if (p.status === "Legendari") {
    dot.style.background = "var(--good)";
    dot.style.boxShadow = "0 0 0 6px rgba(34,197,94,.14)";
  } else if (p.status === "Épic") {
    dot.style.background = "var(--warn)";
    dot.style.boxShadow = "0 0 0 6px rgba(245,158,11,.14)";
  } else {
    dot.style.background = "rgba(255,255,255,.4)";
    dot.style.boxShadow = "0 0 0 6px rgba(255,255,255,.1)";
  }
}

// Toast per feedback visual
function toast(msg) {
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  document.body.appendChild(el);
  requestAnimationFrame(() => el.classList.add("toast--in"));
  setTimeout(() => {
    el.classList.remove("toast--in");
    setTimeout(() => el.remove(), 250);
  }, 1200);
}

// Estil dinàmic per al toast
const style = document.createElement("style");
style.textContent = `
.toast{
  position: fixed;
  left: 50%;
  bottom: 18px;
  transform: translateX(-50%) translateY(12px);
  background: rgba(10,16,35,.72);
  border: 1px solid rgba(255,255,255,.18);
  border-radius: 999px;
  padding: 10px 14px;
  font-weight: 900;
  backdrop-filter: blur(12px);
  opacity: 0;
  transition: opacity .25s ease, transform .25s ease;
  z-index: 999;
  box-shadow: 0 16px 40px rgba(0,0,0,.35);
  color: white;
}
:root[data-theme="light"] .toast{
  background: rgba(255,255,255,.78);
  border-color: rgba(7,18,47,.16);
  color: rgba(7,18,47,.92);
}
.toast--in{ opacity: 1; transform: translateX(-50%) translateY(0); }
`;
document.head.appendChild(style);

// Re-rol: només variants d'Adria
function roll() {
  const p = profiles[Math.floor(Math.random() * profiles.length)];
  apply(p);
  toast("Nova variant d’Adria! ⚡");
}

// Nova missió dinàmica
$("#actionBtn").addEventListener("click", () => {
  const missions = [
    "Refactoritza aquest component amb només Flexbox.",
    "Afegeix una animació de càrrega subtil al botó.",
    "Assegura accessibilitat total amb només HTML i CSS.",
    "Optimitza per a mòbil sense cap punt de ruptura.",
    "Fes que el fons respiri en sinc amb les interaccions."
  ];
  $("#missionTitle").textContent = "Nova missió";
  $("#missionBody").textContent = missions[Math.floor(Math.random() * missions.length)];
  toast("Missió actualitzada ✨");
});

$("#allyBtn").addEventListener("click", () => toast("Aliança formada amb èxit! 🤝"));

// Canvi de tema
function setTheme(theme) {
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "light" ? "#f7f8ff" : "#070913");
}

$("#toggleTheme").addEventListener("click", (e) => {
  const root = document.documentElement;
  const isLight = root.getAttribute("data-theme") === "light";
  setTheme(isLight ? "dark" : "light");
  e.currentTarget.setAttribute("aria-pressed", String(!isLight));
  toast(isLight ? "Mode fosc activat" : "Mode clar activat");
});

// Efecte de tilt (3D al passar el ratolí)
const card = $("#heroCard");
function setTiltFromEvent(ev) {
  const rect = card.getBoundingClientRect();
  const x = (ev.clientX - rect.left) / rect.width;
  const y = (ev.clientY - rect.top) / rect.height;
  const tiltY = (x - 0.5) * 10;
  const tiltX = (0.5 - y) * 8;
  document.documentElement.style.setProperty("--tiltX", `${tiltX}deg`);
  document.documentElement.style.setProperty("--tiltY", `${tiltY}deg`);
  document.documentElement.style.setProperty("--mx", `${x * 100}%`);
  document.documentElement.style.setProperty("--my", `${y * 100}%`);
  document.documentElement.style.setProperty("--glow", "1");
}
function resetTilt() {
  document.documentElement.style.setProperty("--tiltX", "0deg");
  document.documentElement.style.setProperty("--tiltY", "0deg");
  document.documentElement.style.setProperty("--glow", ".95");
}
card.addEventListener("mousemove", setTiltFromEvent);
card.addEventListener("mouseleave", resetTilt);

// Inicialització
setTheme("dark");
apply(profiles[0]); // Carrega el primer perfil d'Adria
$("#randomize").addEventListener("click", roll);