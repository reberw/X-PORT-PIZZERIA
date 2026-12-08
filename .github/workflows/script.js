(() => {
  const TRANSLATIONS = {
    de: {
      tagline: "Frische Pizzen, Grillgerichte, Shawarma & Burger",
      siteTitle: "Offizielle Webseite",
      menuTitle: "Speisekarte & Preise",
      menuMeta: "Online-Menü ansehen",
      callTitle: "Jetzt anrufen",
      copyPhone: "Telefonnummer kopieren",
      copiedPhone: "Nummer kopiert: +41 33 221 1177",
    },
    en: {
      tagline: "Fresh Pizzas, Grill Dishes, Shawarma & Burgers",
      siteTitle: "Official Website",
      menuTitle: "Food Menu & Prices",
      menuMeta: "View online menu",
      callTitle: "Call Now",
      copyPhone: "Copy phone number",
      copiedPhone: "Copied: +41 33 221 1177",
    },
  };

  const langButtons = document.querySelectorAll(".lang-btn");
  const translatableEls = document.querySelectorAll("[data-i18n]");
  const copyBtn = document.getElementById("copy-phone-btn");
  const copyLabel = document.getElementById("copy-phone-label");

  let currentLang = "de";
  let copyTimer = null;

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "de";
    const dict = TRANSLATIONS[currentLang];

    document.documentElement.lang = currentLang;

    translatableEls.forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key]) {
        el.textContent = dict[key];
      }
    });

    langButtons.forEach((btn) => {
      const active = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      if (lang) applyLanguage(lang);
    });
  });

  if (copyBtn && copyLabel) {
    copyBtn.addEventListener("click", async () => {
      const phoneDisplay = "+41 33 221 1177";
      try {
        await navigator.clipboard.writeText(phoneDisplay);
      } catch {
        const helper = document.createElement("textarea");
        helper.value = phoneDisplay;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        document.body.removeChild(helper);
      }

      copyBtn.classList.add("is-copied");
      copyLabel.textContent = TRANSLATIONS[currentLang].copiedPhone;

      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copyBtn.classList.remove("is-copied");
        copyLabel.textContent = TRANSLATIONS[currentLang].copyPhone;
      }, 2200);
    });
  }

  try {
    localStorage.removeItem("xport_linktree_lang");
  } catch {
    // Ignore storage restrictions
  }

  applyLanguage("de");
})();
