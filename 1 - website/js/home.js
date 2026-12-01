/* SIBEVISUALS — homepage */
(() => {
  "use strict";
  const { CATS, WORK, CASES, t, apply, onLang, lightbox, reduceMotion } = window.SV;
  let filter = "all";
  const player = lightbox();

  /* ---------- Work: tabs + compact grid ---------- */
  const tabs = document.querySelector(".tabs");
  const grid = document.getElementById("work-grid");

  function renderTabs() {
    tabs.innerHTML = "";
    CATS.forEach(c => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "tab";
      b.textContent = t("cat." + c);
      b.setAttribute("aria-pressed", String(c === filter));
      b.addEventListener("click", () => { filter = c; renderTabs(); applyFilter(); });
      tabs.append(b);
    });
  }
  function applyFilter() {
    grid.querySelectorAll(".work__item").forEach(li => { li.hidden = !(filter === "all" || li.dataset.cat === filter); });
  }
  function renderGrid(lang) {
    grid.innerHTML = "";
    WORK.forEach(item => {
      const li = document.createElement("li");
      li.className = "work__item"; li.dataset.cat = item.cat;
      li.innerHTML = `
        <button type="button" class="work__btn" aria-label="${t("work.play")}: ${item.title}, ${item.type[lang]}">
          <span class="work__media">
            <video src="assets/video/${item.id}.mp4#t=2" muted loop playsinline preload="metadata" aria-hidden="true" tabindex="-1"></video>
            <span class="work__play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span>
          </span>
          <span class="work__meta">
            <span class="work__name">${item.title}</span>
            <span class="work__type">${item.type[lang]}</span>
          </span>
        </button>`;
      const btn = li.querySelector("button"), v = li.querySelector("video");
      const play = () => { if (!reduceMotion) v.play().catch(() => {}); };
      const stop = () => v.pause();
      btn.addEventListener("mouseenter", play); btn.addEventListener("mouseleave", stop);
      btn.addEventListener("focus", play); btn.addEventListener("blur", stop);
      btn.addEventListener("click", () => player.open(item, btn));
      grid.append(li);
    });
    applyFilter();
  }

  /* ---------- Cases: card carousel ---------- */
  const track = document.getElementById("cases-track");
  function renderCases(lang) {
    track.innerHTML = CASES.map(c => `
      <li class="case-card">
        <a href="case.html?c=${c.id}">
          <img src="${c.cover}" alt="" loading="lazy" width="1200" height="1800">
          <span class="case-card__shade" aria-hidden="true"></span>
          <span class="case-card__text">
            <span class="case-card__name">${c.title}</span>
            <span class="case-card__type">${c.service[lang]}</span>
          </span>
          <span class="sr-only">, ${t("cases.view")}</span>
        </a>
      </li>`).join("");
    updateArrows();
  }
  const arrows = document.querySelectorAll(".arrow");
  function updateArrows() {
    const max = track.scrollWidth - track.clientWidth;
    document.querySelector(".arrows").hidden = max < 4;
    arrows[0].disabled = track.scrollLeft <= 2;
    arrows[1].disabled = track.scrollLeft >= max - 2;
  }
  arrows.forEach(b => b.addEventListener("click", () => {
    const card = track.querySelector(".case-card");
    const step = card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0) : 300;
    track.scrollBy({ left: step * Number(b.dataset.dir), behavior: reduceMotion ? "auto" : "smooth" });
  }));
  track.addEventListener("scroll", updateArrows, { passive: true });
  addEventListener("resize", updateArrows);

  /* ---------- Logos: seamless marquee ---------- */
  const row = document.querySelector(".marquee__row");
  const clone = row.cloneNode(true);
  clone.setAttribute("aria-hidden", "true");
  clone.querySelectorAll("img").forEach(i => { i.alt = ""; });
  row.after(clone);

  /* ---------- Hero video ---------- */
  const heroVideo = document.querySelector(".hero__video");
  const soundBtn = document.querySelector(".hero__sound");
  const soundLabel = () => {
    soundBtn.textContent = soundBtn.getAttribute("aria-pressed") === "true" ? t("hero.soundOff") : t("hero.sound");
  };
  soundBtn.addEventListener("click", () => {
    const on = soundBtn.getAttribute("aria-pressed") !== "true";
    heroVideo.muted = !on;
    if (on) heroVideo.play().catch(() => {});
    soundBtn.setAttribute("aria-pressed", String(on));
    soundLabel();
  });
  if (reduceMotion) { heroVideo.removeAttribute("autoplay"); heroVideo.pause(); }
  document.addEventListener("sv:player-open", () => heroVideo.pause());
  document.addEventListener("sv:player-close", () => { if (!reduceMotion) heroVideo.play().catch(() => {}); });

  /* ---------- Nav: solid once past the hero ---------- */
  const nav = document.querySelector(".nav");
  const navState = () => nav.classList.toggle("is-solid", scrollY > innerHeight * 0.6);
  addEventListener("scroll", navState, { passive: true }); navState();

  onLang(lang => { soundLabel(); renderTabs(); renderGrid(lang); renderCases(lang); });
  apply();
})();
