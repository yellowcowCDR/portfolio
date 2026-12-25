import * as React from "react";
import { withPrefix } from "gatsby";
import Icon from "./Icon";
import { LANGUAGE_KEY, locales, useLocale, useText } from "../i18n";

function LanguageLinks() {
  const current = useLocale();
  const label = useText().header.language;

  function remember(id) {
    try {
      localStorage.setItem(LANGUAGE_KEY, id);
    } catch {
      // Storage can be blocked; the link itself still works.
    }
  }

  return (
    <div className="languages" role="group" aria-label={label}>
      {locales.map(({ id, label: name, path }) => (
        <a
          key={id}
          href={withPrefix(path) + (id === "ko" ? "?lang=ko" : "")}
          lang={id}
          hrefLang={id}
          aria-label={name}
          aria-current={id === current ? "page" : undefined}
          onClick={() => remember(id)}
        >
          {id.toUpperCase()}
        </a>
      ))}
    </div>
  );
}

export default function Header() {
  const t = useText().header;
  return (
    <>
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <header className="topbar">
        <div className="wrap nav-inner">
          <a className="wordmark" href="#main" aria-label={t.home}>
            <img src={withPrefix("/mark.svg")} width="31" height="31" alt="" />
            DR.CHOI
          </a>
          <nav aria-label={t.menu}>
            <a href="#projects">{t.projects}</a>
            <a href="#experience">{t.experience}</a>
            <a href="#awards">{t.awards}</a>
            <a href="#skills">{t.skills}</a>
          </nav>
          <LanguageLinks />
          <button
            onClick={() => window.print()}
            type="button"
            className="print"
            aria-label={t.print}
          >
            <Icon name="print" />
            {t.print}
          </button>
        </div>
      </header>
    </>
  );
}
