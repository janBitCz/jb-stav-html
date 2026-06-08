// ---------- Data ----------

const icons = {
  Home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M9 22V12h6v10"/>',
  Building2: '<path d="M6 22V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v18Z"/><path d="M6 12H4a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h2"/><path d="M18 9h2a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-2"/><path d="M10 6h4M10 10h4M10 14h4M10 18h4"/>',
  Layers: '<path d="m12.83 2.18 8.49 4.24a1 1 0 0 1 0 1.79l-8.49 4.25a2 2 0 0 1-1.66 0L2.68 8.21a1 1 0 0 1 0-1.79l8.49-4.24a2 2 0 0 1 1.66 0Z"/><path d="m22 17.65-9.17 4.59a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.59a2 2 0 0 1-1.66 0L2 12.65"/>',
  PanelTop: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/>',
  Zap: '<path d="M13 2 3 14h7l-1 8 10-12h-7z"/>',
  Wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  Cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"/>',
  Camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  DoorOpen: '<path d="M13 4h3a2 2 0 0 1 2 2v14"/><path d="M2 20h3"/><path d="M13 20h9"/><path d="M10 12v.01"/><path d="M13 4.562v16.157a1 1 0 0 1-1.242.97L5 20V5.562a2 2 0 0 1 1.515-1.94l4-1A2 2 0 0 1 13 4.561Z"/>',
  Wifi: '<path d="M5 13a10 10 0 0 1 14 0"/><path d="M8.5 16.5a5 5 0 0 1 7 0"/><path d="M2 8.82a15 15 0 0 1 20 0"/><line x1="12" y1="20" x2="12.01" y2="20"/>',
  Network: '<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',
  Tv: '<rect x="2" y="7" width="20" height="15" rx="2"/><path d="m17 2-5 5-5-5"/>',
  Flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  Shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>',
  Users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  MapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  Cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
};

function svg(iconKey, size = 22) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" width="${size}" height="${size}">${icons[iconKey] || icons.Home}</svg>`;
}

const buildingServices = [
  { icon: "Home", title: "Rekonstrukce bytů & domů", description: "Kompletní přestavby od projektu po předání. Byt, rodinný dům nebo chalupa — vše zvládneme pod jednou střechou." },
  { icon: "Building2", title: "Fasády & omítky", description: "Vnější fasády, zateplení, vnitřní omítky. Kvalitní provedení s důrazem na trvanlivost a estetiku." },
  { icon: "Layers", title: "Podlahy", description: "Vinylové, dřevěné, plovoucí podlahy i dlažba. Poradíme s výběrem a provedeme pokládku na klíč." },
  { icon: "PanelTop", title: "Sádrokartony", description: "Příčky, podhledy a sádrokartonové systémy. Rychlé, čisté a přesné provedení." },
  { icon: "Zap", title: "Elektroinstalace", description: "Kompletní elektrikářské práce — od rozvodnic po zásuvky. Vše dle platných norem." },
  { icon: "Wrench", title: "Instalatérské práce", description: "Rozvody vody, topení a kanalizace. Rekonstrukce koupelen a kuchyní včetně vodoinstalace." },
  { icon: "Flame", title: "Svařování & zámečnické práce", description: "Svařovací metody MIG & MAG, MMA i TIG. Kompletní zámečnické práce — výroba a montáž kovových konstrukcí, bran, zábradlí a dalších prvků na míru." },
  { icon: "Layers", title: "Pronájem lešení", description: "Pronájem stavebního lešení s montáží i bez. Rychlá dostupnost v celém Libereckém kraji." },
];

const techServices = [
  { icon: "Cpu", title: "Smart Home (iHome)", description: "Komplexní automatizace domácnosti na míru. Osvětlení, topení, bezpečnost — vše ovládáte z jedné aplikace." },
  { icon: "Camera", title: "Kamerové systémy", description: "Bezpečnostní IP kamery, NVR záznam a vzdálený přístup. Chráníme váš majetek 24/7." },
  { icon: "DoorOpen", title: "Intercomy & přístupy", description: "Videotelefony, přístupové systémy a elektronické zámky. Bezpečný vstup pro váš dům i firmu." },
  { icon: "Tv", title: "STA, satelity & TV antény", description: "Rozvody společné televizní antény (STA), instalace satelitů a TV antén — pouze pro bytové domy a SVJ." },
  { icon: "Wifi", title: "Optické sítě", description: "Montáž optických kabelů a páteřních datových rozvodů. Rychlé a spolehlivé připojení." },
  { icon: "Network", title: "Metalické sítě", description: "Strukturovaná kabeláž a LAN sítě pro domácnosti i firmy. Projektujeme i realizujeme." },
];

const whyUsPoints = [
  { icon: "Users", title: "30+ let praxe v týmu", description: "Naši odborníci mají dohromady desítky let zkušeností v každém oboru — od elektrikáře po smart home technika." },
  { icon: "Cloud", title: "Digitální stavba — průběh online", description: "Celý postup prací průběžně dokumentujeme a ukládáme do cloudu. Máte k dokumentaci přístup a kdykoli si můžete zkontrolovat, jak zakázka postupuje." },
  { icon: "Shield", title: "Zodpovídáme za svoji práci", description: "Stojíme za každou zakázkou i po předání. Žádné vymlouvání — pokud něco nesedí, přijdeme a vyřešíme to." },
  { icon: "Cpu", title: "Stavba + technologie", description: "Jako jedni z mála v regionu zvládneme rekonstrukci i smart home pod jednou střechou — bez koordinace více firem." },
  { icon: "MapPin", title: "Lokální firma z Liberce", description: "Jsme odtud, znáte nás. Rychlá reakce na poptávku a operativa v celém Libereckém kraji a Severních Čechách." },
];

const references = [
  { title: "Rekonstrukce rodinného domu", category: "Stavba", year: 2024, location: "Liberec-Rochlice", description: "Kompletní rekonstrukce rodinného domu — nové omítky, podlahy, koupelna, elektroinstalace a fasáda. Předáno na klíč.", tags: ["Rekonstrukce", "Omítky", "Podlahy", "Elektroinstalace"] },
  { title: "Smart home + rekonstrukce bytu", category: "Stavba + Tech", year: 2023, location: "Jablonec nad Nisou", description: "Rekonstrukce bytu 3+1 s plnou integrací iHome systému — automatické osvětlení, kamerové zabezpečení a přístupový systém.", tags: ["Rekonstrukce", "Smart Home", "Kamery", "iHome"] },
  { title: "Fasáda bytového domu", category: "Stavba", year: 2023, location: "Česká Lípa", description: "Zateplení a nová fasáda bytového domu o 8 bytových jednotkách. Montáž lešení, zateplení, omítky a finální nátěr.", tags: ["Fasáda", "Zateplení", "Lešení"] },
  { title: "Kamerový systém rodinného domu", category: "Technologie", year: 2024, location: "Liberec", description: "Instalace 12 IP kamer s NVR záznamem a vzdáleným přístupem přes mobilní aplikaci. Kompletní bezpečnostní řešení.", tags: ["Kamery", "Bezpečnost", "IP systém"] },
  { title: "Optická páteřní síť", category: "Technologie", year: 2022, location: "Hrádek nad Nisou", description: "Montáž optické páteřní sítě a LAN infrastruktury v průmyslovém areálu. Datové rozvody po celém objektu.", tags: ["Optika", "LAN", "Datové rozvody"] },
  { title: "Lešení + fasáda bytového domu", category: "Stavba", year: 2022, location: "Frýdlant", description: "Dodávka a montáž stavebního lešení a kompletní renovace fasády bytového domu. Realizace v jednom týmu bez subdodavatelů.", tags: ["Lešení", "Fasáda", "Omítky"] },
];

const processSteps = [
  { number: "01", title: "Poptávka", description: "Vyplníte formulář nebo nám zavoláte. Probereme váš záměr, rozsah prací a termín realizace." },
  { number: "02", title: "Konzultace na místě", description: "Přijedeme se podívat osobně, zaměříme prostor a proberem všechny detaily — zdarma a bez závazků." },
  { number: "03", title: "Nabídka a plán", description: "Do pár dní dostanete jasnou cenovou nabídku a harmonogram celé realizace." },
  { number: "04", title: "Realizace a předání", description: "Postup prací průběžně dokumentujeme do cloudu, abyste vše měli pod kontrolou. Dílo předáme v domluveném termínu — a stojíme za ním i poté." },
];

const categoryClass = {
  "Stavba": "cat-stavba",
  "Technologie": "cat-tech",
  "Stavba + Tech": "cat-stavba-tech",
};

// ---------- Render ----------

function renderServiceCards(container, services, accent = false) {
  container.innerHTML = services.map(s => `
    <div class="service-card ${accent ? "accent-card" : ""}">
      <div class="service-icon ${accent ? "accent-icon" : ""}">${svg(s.icon)}</div>
      <h3 class="service-title">${s.title}</h3>
      <p class="service-desc">${s.description}</p>
    </div>
  `).join("");
}

function renderWhyUs(container) {
  container.innerHTML = whyUsPoints.map(p => `
    <div class="point">
      <div class="point-icon">${svg(p.icon, 20)}</div>
      <div>
        <h3 class="point-title">${p.title}</h3>
        <p class="point-text">${p.description}</p>
      </div>
    </div>
  `).join("");
}

function renderReferences(container) {
  container.innerHTML = references.map(r => `
    <div class="ref-card">
      <div class="ref-image">
        <span class="ref-image-label">Foto projektu</span>
        <span class="ref-category ${categoryClass[r.category] || ""}">${r.category}</span>
        <span class="ref-year">${r.year}</span>
      </div>
      <div class="ref-body">
        <div class="ref-location">${r.location}</div>
        <h3 class="ref-title">${r.title}</h3>
        <p class="ref-desc">${r.description}</p>
        <div class="ref-tags">${r.tags.map(t => `<span class="ref-tag">${t}</span>`).join("")}</div>
      </div>
    </div>
  `).join("");
}

function renderProcessSteps(container) {
  container.innerHTML = processSteps.map(s => `
    <div class="process-step">
      <div class="process-number">${s.number}</div>
      <h3 class="process-title">${s.title}</h3>
      <p class="process-text">${s.description}</p>
    </div>
  `).join("");
}

renderServiceCards(document.getElementById("building-services"), buildingServices, false);
renderServiceCards(document.getElementById("tech-services"), techServices, true);
renderWhyUs(document.getElementById("why-us-points"));
renderReferences(document.getElementById("references-grid"));
renderProcessSteps(document.getElementById("process-steps"));
document.getElementById("footer-year").textContent = new Date().getFullYear();

// ---------- Scroll-reveal animations ----------

function markReveal(el, delayMs = 0) {
  el.classList.add("reveal");
  if (delayMs) el.style.transitionDelay = `${delayMs}ms`;
}

document.querySelectorAll(
  ".kicker, .section-title, .section-text, .references-intro, .contact-intro, .cta-strip, .contact-info, .contact-form"
).forEach(el => markReveal(el));

document.querySelectorAll(".grid-services, .grid-services-3, .grid-2col, .grid-references, .grid-process").forEach(grid => {
  Array.from(grid.children).forEach((card, i) => markReveal(card, i * 80));
});

const revealEls = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

  revealEls.forEach(el => revealObserver.observe(el));
} else {
  revealEls.forEach(el => el.classList.add("is-visible"));
}

// ---------- Count-up animation for hero stats ----------

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function animateCount(el, target, suffix, duration = 1400) {
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target) + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

document.querySelectorAll("[data-count-to]").forEach(el => {
  const target = parseInt(el.dataset.countTo, 10);
  const suffix = el.dataset.suffix || "";
  if (prefersReducedMotion) {
    el.textContent = target + suffix;
  } else {
    setTimeout(() => animateCount(el, target, suffix), 700);
  }
});

// ---------- Smooth scroll for all [data-target] buttons ----------

document.querySelectorAll("[data-target]").forEach(el => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.querySelector(el.dataset.target);
    if (target) target.scrollIntoView({ behavior: "smooth" });
    closeMobileMenu();
  });
});

document.getElementById("logo-link").addEventListener("click", (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ---------- Navbar scroll effect ----------

const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 20);
});

// ---------- Mobile menu ----------

const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
const iconMenu = document.getElementById("icon-menu");
const iconClose = document.getElementById("icon-close");

function closeMobileMenu() {
  mobileMenu.classList.remove("open");
  iconMenu.style.display = "";
  iconClose.style.display = "none";
}

menuToggle.addEventListener("click", () => {
  const isOpen = mobileMenu.classList.toggle("open");
  iconMenu.style.display = isOpen ? "none" : "";
  iconClose.style.display = isOpen ? "" : "none";
});

// ---------- Contact form ----------

const form = document.getElementById("contact-form");
const formSuccess = document.getElementById("form-success");
const formError = document.getElementById("form-error");
const resetBtn = document.getElementById("form-reset");
const submitBtn = form.querySelector("button[type=submit]");

const WEB3FORMS_ACCESS_KEY = "75b14b7e-37a3-408f-a9c3-41f3f2df4690";

const validators = {
  name: (v) => (v.trim().length >= 2 ? "" : "Zadejte jméno a příjmení"),
  phone: (v) => (v.trim().length >= 9 ? "" : "Zadejte platné telefonní číslo"),
  email: (v) => (v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Zadejte platný e-mail"),
  serviceType: (v) => (v ? "" : "Vyberte typ zakázky"),
  location: (v) => (v.trim().length >= 2 ? "" : "Zadejte město nebo obec"),
  message: (v) => (v.trim().length >= 10 ? "" : "Popište prosím zakázku alespoň pár větami"),
};

function showError(field, message) {
  const el = form.querySelector(`[data-error-for="${field}"]`);
  if (el) el.textContent = message;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());

  let valid = true;
  for (const [field, validate] of Object.entries(validators)) {
    const message = validate((data[field] || "").toString());
    showError(field, message);
    if (message) valid = false;
  }
  if (!valid) return;

  if (formError) formError.style.display = "none";
  submitBtn.disabled = true;
  submitBtn.textContent = "Odesílám…";

  try {
    const payload = new FormData();
    payload.append("access_key", WEB3FORMS_ACCESS_KEY);
    payload.append("subject", `Poptávka: ${data.serviceType} — ${data.name}`);
    payload.append("from_name", data.name);
    payload.append("name", data.name);
    payload.append("phone", data.phone);
    payload.append("email", data.email || "neuvedeno");
    payload.append("Typ zakázky", data.serviceType);
    payload.append("Lokalita", data.location);
    payload.append("Popis zakázky", data.message);

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { Accept: "application/json" },
      body: payload,
    });
    const result = await response.json();
    if (!result.success) throw new Error(result.message || "Odeslání selhalo");

    form.style.display = "none";
    formSuccess.style.display = "flex";
  } catch (err) {
    if (formError) formError.style.display = "block";
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Odeslat poptávku";
  }
});

resetBtn.addEventListener("click", () => {
  form.reset();
  form.querySelectorAll(".form-error").forEach(el => (el.textContent = ""));
  form.style.display = "flex";
  formSuccess.style.display = "none";
});
