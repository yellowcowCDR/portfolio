import * as React from "react";
import projects from "./data/projects.json";
import ko from "./locales/ko.json";
import en from "./locales/en.json";
import ja from "./locales/ja.json";

/** Korean lives at the site root; it is also the text source for projects.json. */
export const locales = [
  { id: "ko", label: "한국어", path: "/" },
  { id: "en", label: "English", path: "/en/" },
  { id: "ja", label: "日本語", path: "/ja/" },
];

const messages = { ko, en, ja };
const LocaleContext = React.createContext("ko");
export const LocaleProvider = LocaleContext.Provider;
export const useLocale = () => React.useContext(LocaleContext);
export const useText = () => messages[useLocale()];
export const getText = (locale) => messages[locale];

export function useProjects() {
  const translated = useText().projects.items || {};
  return projects.map((project) => ({ ...project, ...translated[project.id] }));
}

export const LANGUAGE_KEY = "portfolio-language";

/**
 * Runs in <head> on the root page only, before anything is painted.
 * GitHub Pages cannot see the visitor's country, so the region comes from the
 * device time zone. A language picked in the header always wins, and
 * "?lang=ko" opens the Korean page anywhere.
 */
export function regionRedirectScript(root) {
  return `(function () {
  var paths = { en: "en/", ja: "ja/" };
  var asked = new URLSearchParams(location.search).get("lang");
  var saved = null;
  try { saved = localStorage.getItem("${LANGUAGE_KEY}"); } catch (e) {}
  var zone = "";
  try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
  var region = { "Asia/Seoul": "ko", ROK: "ko", "Asia/Tokyo": "ja", Japan: "ja" }[zone] || "en";
  var known = /^(ko|en|ja)$/;
  var lang = known.test(asked) ? asked : known.test(saved) ? saved : region;
  if (/bot|crawl|spider/i.test(navigator.userAgent) && !asked) lang = "ko";
  if (paths[lang]) location.replace(${JSON.stringify(root)} + paths[lang] + location.hash);
})();`;
}
