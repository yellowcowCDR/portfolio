import * as React from "react";
import { useText } from "../i18n";

export default function Experience() {
  const t = useText().experience;
  return (
    <>
      <section id="experience" className="career lower">
        <div className="wrap section-grid">
          <div>
            <p className="section-tag">
              <i></i>EXPERIENCE
            </p>
            <h2>{t.title}</h2>
          </div>
          <div className="career-list">
            {t.jobs.map(({ date, company, role, body }) => (
              <article key={date}>
                <div className="job-date">{date}</div>
                <div>
                  <h3>{company}</h3>
                  <p className="job-role">{role}</p>
                  <p>{body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
