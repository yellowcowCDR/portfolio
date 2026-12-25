import * as React from "react";
import PhotoGallery from "./PhotoGallery";
import { useText } from "../i18n";

export default function Awards() {
  const t = useText().awards;
  return (
    <>
      <section
        id="awards"
        className="lower awards"
        aria-labelledby="awards-title"
      >
        <div className="wrap">
          <div className="award-head">
            <p className="section-tag">
              <i></i>AWARDS
            </p>
            <h2 id="awards-title">{t.title}</h2>
          </div>
          <article className="award-entry">
            <div className="award-info">
              <p className="meta">
                <time dateTime="2026-12-05">{t.date}</time> <span>·</span>{" "}
                {t.meta[0]} <span>·</span> {t.meta[1]}
              </p>
              <h3>
                DevFest AFKATHON <strong>{t.rank}</strong>
              </h3>
              <p className="award-host">{t.host}</p>
              <div className="award-project">
                <h4>{t.project}</h4>
                {t.body.map((text) => (
                  <p key={text}>{text}</p>
                ))}
                <h5>{t.roleTitle}</h5>
                <p>{t.role}</p>
                <div className="award-sources">
                  <a href="https://github.com/junha-research/2026AFKATHON">
                    {t.repo}
                  </a>
                  <a href="https://github.com/junha-research/2026AFKATHON/commit/20ac0e611b498fbea66a22134ac1b4a68219b402">
                    {t.commit}
                  </a>
                </div>
              </div>
            </div>
            <PhotoGallery />
          </article>
        </div>
      </section>
    </>
  );
}
