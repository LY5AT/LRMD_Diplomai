/* ============================================================
   LRMD WAL Contest diplomas — bendra logika (LT + EN)
   ============================================================ */

// 60 Lietuvos savivaldybių herbų slug'ai (eilės tvarka pagal MUNICIPALITIES sąrašą).
// Pasiskirsto 19+11+19+11 aplink rėmą = 60 (~kvadratinės ląstelės vienodam dydžiui).
const HERBAI = [
  // Top row (left → right): 19
  "vilnius_miestas", "kaunas_miestas", "klaipeda_miestas", "siauliai_miestas",
  "panevezys_miestas", "alytus_miestas", "birstonas", "druskininkai",
  "elektrenai", "kalvarija", "kazlu_ruda", "marijampole", "neringa",
  "pagegiai", "palanga", "rietavas", "visaginas", "akmene", "alytus_rajonas",
  // Right column (top → bottom): 11
  "anyksciai", "birzai", "ignalina", "jonava", "joniskis", "jurbarkas",
  "kaisiadorys", "kaunas_rajonas", "kedainiai", "kelme", "klaipeda_rajonas",
  // Bottom row (left → right): 19
  "kretinga", "kupiskis", "lazdijai", "mazeikiai", "moletai", "pakruojis",
  "panevezys_rajonas", "pasvalys", "plunge", "prienai", "radviliskis",
  "raseiniai", "rokiskis", "skuodas", "sakiai", "salcininkai",
  "siauliai_rajonas", "silale", "silute",
  // Left column (top → bottom): 11
  "sirvintos", "svencionys", "taurage", "telsiai", "trakai", "ukmerge",
  "utena", "varena", "vilkaviskis", "vilnius_rajonas", "zarasai",
];

const TOP_COUNT = 19;
const SIDE_COUNT = 11;
const BOTTOM_COUNT = 19;
// total: 19+11+19+11 = 60

function loadBorder() {
  const top = HERBAI.slice(0, TOP_COUNT);
  const right = HERBAI.slice(TOP_COUNT, TOP_COUNT + SIDE_COUNT);
  const bottom = HERBAI.slice(TOP_COUNT + SIDE_COUNT, TOP_COUNT + SIDE_COUNT + BOTTOM_COUNT);
  const left = HERBAI.slice(TOP_COUNT + SIDE_COUNT + BOTTOM_COUNT);

  const fill = (sel, slugs) => {
    const el = document.querySelector(sel);
    if (!el) return;
    el.innerHTML = slugs
      .map((s) => `<img src="assets/herbai_png/${s}.png" alt="${s}" loading="eager">`)
      .join("");
  };

  fill(".border-top", top);
  fill(".border-right", right);
  fill(".border-bottom", bottom);
  fill(".border-left", left);
}

function bindFields() {
  const pairs = [
    ["f-recipient", "o-recipient"],
    ["f-place", "o-place"],
    ["f-category", "o-category"],
    ["f-year", "o-year"],
    ["f-city", "o-city"],
    ["f-pres-name", "o-pres-name"],
    ["f-coord-name", "o-coord-name"],
  ];
  for (const [inputId, outputId] of pairs) {
    const inp = document.getElementById(inputId);
    const out = document.getElementById(outputId);
    if (!inp || !out) continue;
    const sync = () => { out.textContent = inp.value; };
    inp.addEventListener("input", sync);
    inp.addEventListener("change", sync);
  }

  // Specialūs apdovanojimai (CW, SSB, QRP, jauniausias, moterys) — be „užėmęs X vietą"
  const cat = document.getElementById("f-category");
  const place = document.getElementById("f-place");
  const forLine = document.querySelector(".for-line");
  const placeLine = document.querySelector(".place-line");

  const awardLine = document.getElementById("o-award-line");

  function applyCategoryType() {
    if (!cat) return;
    const opt = cat.options[cat.selectedIndex];
    const type = opt && opt.dataset.type;
    const isSpecial = type === "special";
    if (forLine) forLine.style.display = isSpecial ? "none" : "";
    if (placeLine) placeLine.style.display = isSpecial ? "none" : "";
    if (place) {
      place.disabled = isSpecial;
      place.style.opacity = isSpecial ? "0.4" : "1";
    }
    // Lytis: jei kategorija turi „moterų" — keičiame „Apdovanojamas" → „Apdovanojama"
    if (awardLine && document.documentElement.lang === "lt") {
      const isFemale = opt && /moter/i.test(opt.value);
      awardLine.textContent = isFemale ? "Apdovanojama" : "Apdovanojamas";
    }
  }
  if (cat) {
    cat.addEventListener("change", applyCategoryType);
    applyCategoryType();
  }
}

// Mastelis peržiūrai: sutalpinti A4 lapą į langą.
// Spausdinant šis stilius išjungiamas (žr. @media print CSS'e).
function fitToViewport() {
  const wrap = document.querySelector(".scale-wrap");
  const diploma = document.querySelector(".diploma");
  const controls = document.querySelector(".controls");
  if (!wrap || !diploma) return;

  const horizontalPadding = 24;
  const verticalPadding = 24;
  const availableWidth = window.innerWidth - horizontalPadding;
  const availableHeight =
    window.innerHeight - (controls ? controls.offsetHeight : 0) - verticalPadding;

  const scaleW = availableWidth / diploma.offsetWidth;
  const scaleH = availableHeight / diploma.offsetHeight;
  const scale = Math.min(1, scaleW, scaleH);

  wrap.style.transform = `scale(${scale})`;
  wrap.style.height = diploma.offsetHeight * scale + "px";
  wrap.style.width = diploma.offsetWidth * scale + "px";
}

window.addEventListener("DOMContentLoaded", () => {
  loadBorder();
  bindFields();
  fitToViewport();
});
window.addEventListener("resize", fitToViewport);
window.addEventListener("load", fitToViewport);
