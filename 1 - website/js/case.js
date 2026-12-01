/* SIBEVISUALS — case page (case.html?c=<id>) */
(() => {
  "use strict";
  const { CASES, t, apply, onLang } = window.SV;
  const id = new URLSearchParams(location.search).get("c");
  const c = CASES.find(x => x.id === id);

  if (!c) {
    document.getElementById("main").innerHTML =
      `<section class="cs-intro"><div class="cs-intro__text"><p class="cs-lead" data-i18n="case.notfound"></p>
       <a class="link-line" href="index.html#cases" data-i18n="case.back"></a></div></section>`;
    apply();
    return;
  }

  // Static parts
  const heroImg = document.getElementById("cs-hero");
  heroImg.src = c.hero;
  heroImg.style.objectPosition = c.heroPos || "50% 50%";
  const video = document.getElementById("cs-video");
  video.src = `assets/video/${c.video}.mp4#t=1`;

  /* Photo grid on 3 columns: one large photo, landscapes take two cells.
     Cells are balanced so every row closes without a hole or a panorama crop. */
  function layout(photos) {
    const out = photos.map(p => ({ ...p, cls: p.w > p.h ? "wide" : "" }));
    if (!out.length) return out;
    if (!out[0].cls) out[0].cls = "big";
    const size = p => (p.cls === "big" ? 4 : p.cls === "wide" ? 2 : 1);
    const singles = () => [...out].reverse().filter(p => !p.cls);
    const rest = out.reduce((n, p) => n + size(p), 0) % 3;
    // "half" = half a row, so two portraits can share the last row without a hard crop
    if (rest === 2) {
      singles().slice(0, 2).forEach(p => { p.cls = "half"; });
    } else if (rest === 1) {
      const w = out.find(p => p.cls === "wide");
      if (w) w.cls = "";
      else singles().slice(0, 4).forEach(p => { p.cls = "half"; });
    }
    return out;
  }

  function render(lang) {
    document.title = `${c.title} — SIBEVISUALS`;
    document.getElementById("cs-hero").alt = `${c.title}, ${c.service[lang]}`;
    document.getElementById("cs-title").textContent = c.title;
    document.getElementById("cs-lead").textContent = c.intro[lang];
    document.getElementById("cs-service").textContent = c.service[lang];
    document.getElementById("cs-sector").textContent = c.sector[lang];
    video.setAttribute("aria-label", `${c.title}, ${c.service[lang]}`);

    document.getElementById("cs-grid").innerHTML = layout(c.photos).map((p, i) => `
      <li class="cs-grid__item ${p.cls}">
        <img src="${p.src}" alt="${c.title}, ${t("case.photo")} ${i + 1}" loading="lazy" width="${p.w}" height="${p.h}">
      </li>`).join("");

    const others = CASES.filter(x => x.id !== c.id);
    document.querySelector(".cs-more").hidden = !others.length;
    document.getElementById("cs-more").innerHTML = others.map(o => `
      <li class="case-card">
        <a href="case.html?c=${o.id}">
          <img src="${o.cover}" alt="" loading="lazy" width="1200" height="1800">
          <span class="case-card__shade" aria-hidden="true"></span>
          <span class="case-card__text">
            <span class="case-card__name">${o.title}</span>
            <span class="case-card__type">${o.service[lang]}</span>
          </span>
          <span class="sr-only">, ${t("cases.view")}</span>
        </a>
      </li>`).join("");
  }

  onLang(render);
  apply();
})();
