/* NexStore site — the three things this static site needs.
   1. the language switch (Arabic by default, English on request), on every page
   2. one WhatsApp number, used by every call to action
   3. the till film: play it quietly, or let the reader stop it
   Everything else is the kit's own scripts: the menu, the motion layer, the
   dealt moment. */

/* -------------------------------------------------------------------------
   THE ONE NUMBER. Replace the digits with the shop's real WhatsApp number in
   international form, no + and no spaces (20 100 123 4567 -> 201001234567).
   This is a placeholder until the client gives the real one.
   ------------------------------------------------------------------------- */
const WHATSAPP_NUMBER = "201000000000";

const WA_TEXT = {
  ar: "السلام عليكم، شفت NexStore وعايز أعرف أكتر عن نظام الكاشير والمتجر الأونلاين.",
  en: "Hi, I saw NexStore and I would like to know more about the POS and online store."
};

const HEAD = {
  ar: {
    title: "NexStore — كاشير ومتجر أونلاين في نظام واحد",
    desc: "نظام كاشير ومتجر أونلاين لأصحاب المحلات: المخزون والتقارير والحسابات على قاعدة بيانات واحدة، والبيع في الفرع وأونلاين في نفس الوقت.",
    langLabel: "التبديل إلى الإنجليزية"
  },
  en: {
    title: "NexStore — One till and one online store on one database",
    desc: "Point of sale and online store software for shop owners: stock, reports and the books on one database, selling at the counter and online at the same time.",
    langLabel: "Switch to Arabic"
  }
};

const FILM_LABEL = {
  ar: { play: "شغّل التسجيل", pause: "وقّف التسجيل" },
  en: { play: "Play the film", pause: "Pause the film" }
};

const STORE_KEY = "nexstore-lang";
const root = document.documentElement;
const film = document.querySelector("[data-film]");
const filmBtn = document.querySelector("[data-film-toggle]");
const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

function readLang() {
  const fromUrl = new URLSearchParams(location.search).get("lang");
  if (fromUrl === "ar" || fromUrl === "en") return fromUrl;
  try {
    const saved = localStorage.getItem(STORE_KEY);
    if (saved === "ar" || saved === "en") return saved;
  } catch (err) {
    /* storage blocked: the page keeps its Arabic default */
  }
  return "ar";
}

/* a page may name its own title and description (privacy, terms); the landing
   page falls back to the pair above */
function pageText(lang, key, fallback) {
  const own = root.getAttribute("data-" + key + "-" + lang);
  return own || fallback;
}

function filmLabel(paused) {
  if (!filmBtn) return;
  const set = FILM_LABEL[root.lang] || FILM_LABEL.ar;
  filmBtn.setAttribute("aria-pressed", paused ? "true" : "false");
  filmBtn.setAttribute("aria-label", paused ? set.play : set.pause);
}

function playFilm() {
  if (!film) return;
  const started = film.play();
  if (started && started.catch) started.catch(function () {});
  filmLabel(false);
}

function pauseFilm() {
  if (!film) return;
  film.pause();
  filmLabel(true);
}

function applyLang(lang) {
  const dict = HEAD[lang] || HEAD.ar;
  root.lang = lang;
  root.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = pageText(lang, "title", dict.title);

  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute("content", pageText(lang, "desc", dict.desc));

  document.querySelectorAll("[data-wa]").forEach((link) => {
    link.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(WA_TEXT[lang] || WA_TEXT.ar);
  });

  const toggle = document.querySelector("[data-lang-toggle]");
  if (toggle) {
    toggle.setAttribute("aria-label", dict.langLabel);
    toggle.setAttribute("lang", lang === "ar" ? "en" : "ar");
    toggle.textContent = lang === "ar" ? "EN" : "ع";
  }

  if (film) filmLabel(film.paused);

  try {
    localStorage.setItem(STORE_KEY, lang);
  } catch (err) {
    /* a blocked storage keeps the choice for this visit only */
  }
}

const langToggle = document.querySelector("[data-lang-toggle]");
if (langToggle) {
  langToggle.addEventListener("click", () => {
    applyLang(root.lang === "ar" ? "en" : "ar");
  });
}

/* the film: silent, looping, played once the page is up; a reader who asked for
   less motion keeps the poster and sees no movement until they press play */
if (film) {
  if (filmBtn) {
    filmBtn.addEventListener("click", () => {
      if (film.paused) playFilm();
      else pauseFilm();
    });
  }
  if (calm.matches) {
    filmLabel(true);
  } else {
    playFilm();
  }
  if (calm.addEventListener) {
    calm.addEventListener("change", (event) => {
      if (event.matches) pauseFilm();
    });
  }
}

applyLang(readLang());

/* external links open in a new tab, never take the reader off the page */
document.querySelectorAll('a[href^="https://wa.me/"]').forEach((a) => {
  a.target = "_blank";
  a.rel = "noopener";
});
