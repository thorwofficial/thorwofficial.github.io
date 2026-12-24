const languageNavigation = document.querySelector("[data-language-switch]");
const languageLinks = languageNavigation.querySelectorAll("a");
const languageSections = document.querySelectorAll("main > section[lang]");
const homeLink = document.querySelector("[data-home]");

function showLanguage() {
  const language = location.hash === "#en" ? "en" : "ru";
  document.documentElement.lang = language;
  document.title = document.getElementById(language).dataset.title;
  languageNavigation.setAttribute("aria-label", language === "en" ? "Page language" : "Язык страницы");

  if (homeLink) homeLink.hash = language;

  for (const section of languageSections) {
    section.hidden = section.id !== language;
  }

  for (const link of languageLinks) {
    if (link.hash === "#" + language) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

showLanguage();
window.addEventListener("hashchange", showLanguage);
