import * as React from "react";
import { withPrefix } from "gatsby";
import Header from "./Header";
import Overview from "./Overview";
import Projects from "./Projects";
import Experience from "./Experience";
import Awards from "./Awards";
import Skills from "./Skills";
import Footer from "./Footer";
import { mountIllustrations } from "./illustrations";
import {
  LocaleProvider,
  getText,
  locales,
  regionRedirectScript,
} from "../i18n";
import "../styles/portfolio.css";

export default function Portfolio({ locale }) {
  const page = React.useRef(null);
  React.useEffect(() => mountIllustrations(page.current), []);

  return (
    <LocaleProvider value={locale}>
      <div ref={page}>
        <Header />
        <main id="main">
          <Overview />
          <Projects />
          <Experience />
          <Awards />
          <Skills />
        </main>
        <Footer />
      </div>
    </LocaleProvider>
  );
}

export function PortfolioHead({ locale, siteUrl }) {
  const { title, description } = getText(locale).seo;
  const { path } = locales.find(({ id }) => id === locale);
  return (
    <>
      <html lang={locale} />
      {path === "/" && (
        <script
          dangerouslySetInnerHTML={{
            __html: regionRedirectScript(withPrefix("/")),
          }}
        />
      )}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="theme-color" content="#f9f9f5" />
      <link rel="canonical" href={siteUrl + path} />
      {locales.map((item) => (
        <link
          key={item.id}
          rel="alternate"
          hrefLang={item.id}
          href={siteUrl + item.path}
        />
      ))}
      <link rel="icon" href={withPrefix("/mark.svg")} type="image/svg+xml" />
    </>
  );
}
