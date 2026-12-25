import * as React from "react";
import { withPrefix } from "gatsby";
import { useText } from "../i18n";

export default function Footer() {
  const t = useText();
  return (
    <>
      <footer className="footer">
        <div className="wrap">
          <a className="wordmark" href="#main" aria-label={t.footer.home}>
            <img src={withPrefix("/mark.svg")} width="25" height="25" alt="" />
            DR.CHOI
          </a>
          <span>{t.overview.name} · Backend Engineer</span>
        </div>
      </footer>
    </>
  );
}
