/* SIBEVISUALS — content and translations, shared by every page */
window.SV = (() => {
  "use strict";

  const T = {
    nl: {
      "skip": "Naar de inhoud",
      "nav.work": "Werk", "nav.cases": "Cases", "nav.about": "Over", "nav.contact": "Contact",
      "hero.k1": "Branding, strategie & content",
      "hero.title": "Strong brand.<br>Strong visuals.",
      "hero.cta": "Bekijk het werk",
      "hero.sound": "Geluid aan", "hero.soundOff": "Geluid uit",

      "work.title": "Werk",
      "work.filter": "Filter op",
      "work.play": "Speel video",

      "cases.title": "Cases",
      "cases.intro": "Een kijk achter de film: het verhaal, de video en de foto's van één merk samen.",
      "cases.prev": "Vorige cases", "cases.next": "Volgende cases",
      "cases.view": "Bekijk de case",

      "about.title": "Over",
      "about.alt": "Sibe met een camera-gimbal op straat",
      "about.meTitle": "Over mij",
      "about.me1": "Ik ben Sibe, creative director en de maker achter SIBEVISUALS. Mijn werk komt neer op één ding: zorgen dat mensen jouw bedrijf zien, en onthouden.",
      "about.me2": "Een goed product of een sterke service verkoopt zichzelf niet meer. Wie online niet zichtbaar is, bestaat voor veel klanten simpelweg niet. Daarom maak ik content die opvalt, maar vooral content die klopt met wie je bent.",
      "about.coTitle": "Over SIBEVISUALS",
      "about.co1": "SIBEVISUALS helpt bedrijven, merken en personal brands om online zichtbaarder te worden met professionele foto- en videocontent die past bij hun brand.",
      "about.co2": "Het vertrekpunt is altijd je merkidentiteit: wat maakt jou anders, en hoe moet dat voelen? Van daaruit bouwen we een herkenbare visuele stijl op, zodat elke video, foto en post hetzelfde verhaal vertelt. Zo groeit niet alleen je bereik, maar ook het vertrouwen in je merk.",
      "about.co3": "Brand commercials, promovideo's, aftermovies, fotografie en social content: alles komt uit één hand en past in één lijn.",

      "clients.title": "Merken waarmee ik werkte",

      "contact.kicker": "Klaar om gezien te worden?",
      "contact.title": "Boek een<br>call",
      "contact.note": "Een gratis kennismaking van 30 minuten. Kies zelf een moment dat jou past.",
      "contact.mail": "Mail", "contact.tel": "Telefoon",
      "newtab": "(opent in een nieuw venster)",

      "foot.top": "Naar boven", "foot.place": "België",
      "close": "Sluiten",

      "case.back": "Alle cases",
      "case.service": "Dienst", "case.client": "Klant", "case.sector": "Sector",
      "case.photos": "Foto's",
      "case.more": "Meer cases",
      "case.notfound": "Deze case bestaat niet (meer).",
      "case.photo": "Foto",

      "cat.all": "Al het werk", "cat.brand": "Brand films", "cat.after": "Aftermovies",
    },
    en: {
      "skip": "Skip to content",
      "nav.work": "Work", "nav.cases": "Cases", "nav.about": "About", "nav.contact": "Contact",
      "hero.k1": "Branding, strategy & content",
      "hero.title": "Strong brand.<br>Strong visuals.",
      "hero.cta": "See the work",
      "hero.sound": "Sound on", "hero.soundOff": "Sound off",

      "work.title": "Work",
      "work.filter": "Filter by",
      "work.play": "Play video",

      "cases.title": "Cases",
      "cases.intro": "A look behind the film: the story, the video and the photos of one brand together.",
      "cases.prev": "Previous cases", "cases.next": "Next cases",
      "cases.view": "View the case",

      "about.title": "About",
      "about.alt": "Sibe with a camera gimbal on the street",
      "about.meTitle": "About me",
      "about.me1": "I'm Sibe, creative director and the maker behind SIBEVISUALS. My work comes down to one thing: making sure people see your business, and remember it.",
      "about.me2": "A good product or a strong service no longer sells itself. If you're not visible online, to many customers you simply don't exist. That's why I make content that stands out, but above all content that's true to who you are.",
      "about.coTitle": "About SIBEVISUALS",
      "about.co1": "SIBEVISUALS helps businesses, brands and personal brands become more visible online with professional photo and video content that fits their brand.",
      "about.co2": "The starting point is always your brand identity: what makes you different, and how should that feel? From there we build a recognisable visual style, so every video, photo and post tells the same story. That grows not just your reach, but also trust in your brand.",
      "about.co3": "Brand commercials, promo videos, aftermovies, photography and social content: all from one hand, all in one line.",

      "clients.title": "Brands I've worked with",

      "contact.kicker": "Ready to be seen?",
      "contact.title": "Book a<br>call",
      "contact.note": "A free 30-minute intro call. Pick a time that suits you.",
      "contact.mail": "Mail", "contact.tel": "Phone",
      "newtab": "(opens in a new window)",

      "foot.top": "Back to top", "foot.place": "Belgium",
      "close": "Close",

      "case.back": "All cases",
      "case.service": "Service", "case.client": "Client", "case.sector": "Sector",
      "case.photos": "Photos",
      "case.more": "More cases",
      "case.notfound": "This case doesn't exist (anymore).",
      "case.photo": "Photo",

      "cat.all": "All work", "cat.brand": "Brand films", "cat.after": "Aftermovies",
    },
  };

  const CATS = ["all", "brand", "after"];

  /* Every video, shown in the Work grid */
  const WORK = [
    { id: "yassin", title: "Yassin", cat: "brand", type: { nl: "Promofilm", en: "Promo film" } },
    { id: "esenzo", title: "Esenzo", cat: "after", type: { nl: "Aftermovie", en: "Aftermovie" } },
    { id: "getaway", title: "Getaway", cat: "brand", type: { nl: "Hotel showcase", en: "Hotel showcase" } },
    { id: "druka", title: "Druka", cat: "after", type: { nl: "Aftermovie", en: "Aftermovie" } },
    { id: "syntra", title: "Syntra", cat: "brand", type: { nl: "Promovideo", en: "Promo video" } },
    { id: "maurten", title: "Maurten", cat: "brand", type: { nl: "Brand film", en: "Brand film" } },
    { id: "kaffee-kadett", title: "Kaffee Kadett", cat: "after", type: { nl: "Aftermovie", en: "Aftermovie" } },
    { id: "vincent", title: "Vincent", cat: "brand", type: { nl: "Promofilm", en: "Promo film" } },
  ];

  /* Full cases: film + photos + story. Add a new one here when photos are ready. */
  const CASES = [
    {
      id: "esenzo", title: "Esenzo", video: "esenzo",
      cover: "assets/img/esenzo/esenzo-1.jpg",
      hero: "assets/img/esenzo/esenzo-2.jpg",
      heroPos: "50% 12%",   // focal point of the big photo: horizontal vertical
      service: { nl: "Aftermovie & fotografie", en: "Aftermovie & photography" },
      sector: { nl: "Mode & retail", en: "Fashion & retail" },
      intro: {
        nl: "Voor het event van Esenzo legden we de sfeer vast in een aftermovie en een fotoreeks: content om het moment te delen met wie er niet bij was, en om zin te geven in het volgende event.",
        en: "For the Esenzo event we captured the atmosphere in an aftermovie and a photo series: content to share the moment with those who missed it, and to build excitement for the next one.",
      },
      photos: [1, 2, 3, 4, 5].map(n => ({ src: `assets/img/esenzo/esenzo-${n}.jpg`, w: 1200, h: 1800 })),
    },
    {
      id: "yassin", title: "Yassin", video: "yassin",
      cover: "assets/img/yassin/yassin-1.jpg",
      hero: "assets/img/yassin/yassin-2.jpg",
      heroPos: "50% 30%",
      service: { nl: "Branding, strategie & content", en: "Branding, strategy & content" },
      sector: { nl: "Personal brand, fitness", en: "Personal brand, fitness" },
      intro: {
        nl: "Een personal brand bouwen begint bij het verhaal achter de persoon. Daarom ben ik eerst met Yassin gaan zitten: wat zijn zijn doelen, en waar staat zijn merk voor? Vanuit die antwoorden heb ik een strategie uitgewerkt en de content bedacht die zijn merk herkenbaar maakt en zijn verhaal sterk overbrengt.",
        en: "Building a personal brand starts with the story behind the person. That's why I first sat down with Yassin: what are his goals, and what does his brand stand for? From those answers I developed a strategy and came up with content that makes his brand recognisable and gets his story across with impact.",
      },
      photos: [1, 3, 4, 5, 6, 2].map(n => ({ src: `assets/img/yassin/yassin-${n}.jpg`, w: n === 2 ? 1800 : 1200, h: n === 2 ? 1200 : 1800 })),
    },
  ];

  /* ---------- language ---------- */
  let lang = localStorage.getItem("sv-lang") || (navigator.language || "nl").slice(0, 2);
  if (!T[lang]) lang = "nl";
  const listeners = [];
  const t = key => T[lang][key] ?? T.nl[key] ?? key;

  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-html]").forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    document.querySelectorAll("[data-i18n-alt]").forEach(el => { el.alt = t(el.dataset.i18nAlt); });
    document.querySelectorAll("[data-i18n-label]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.i18nLabel)); });
    document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    listeners.forEach(fn => fn(lang));
  }
  function onLang(fn) { listeners.push(fn); }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => {
      lang = b.dataset.lang; localStorage.setItem("sv-lang", lang); apply();
    }));
    const y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
  });

  /* ---------- shared video lightbox ---------- */
  function lightbox() {
    const dlg = document.getElementById("player");
    if (!dlg) return { open() {} };
    const box = dlg.querySelector(".player__media");
    const cap = dlg.querySelector(".player__caption");
    let back = null;
    dlg.querySelector(".player__close").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", () => { box.innerHTML = ""; document.dispatchEvent(new Event("sv:player-close")); if (back) back.focus(); });
    return {
      open(item, from) {
        back = from;
        cap.textContent = `${item.title} — ${item.type[lang]}`;
        box.innerHTML = `<video src="assets/video/${item.id}.mp4" controls playsinline preload="auto"></video>`;
        document.dispatchEvent(new Event("sv:player-open"));
        dlg.showModal();
        box.querySelector("video").play().catch(() => {});
      },
    };
  }

  return {
    T, CATS, WORK, CASES, t, apply, onLang, lightbox,
    get lang() { return lang; },
    reduceMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
  };
})();
