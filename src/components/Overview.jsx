import * as React from "react";
import Icon from "./Icon";
import { useText } from "../i18n";

export default function Overview() {
  const t = useText().overview;
  return (
    <>
      <section className="hero wrap" aria-labelledby="name">
        <div className="hero-copy">
          <p className="eyebrow">
            <i></i>BACKEND ENGINEER
          </p>
          <h1 id="name">
            {t.name}
            <span>.</span>
          </h1>
          <p className="intro">
            {t.intro[0]}
            <br className="wide" /> {t.intro[1]}
          </p>
          <div className="hero-actions">
            <a className="btn primary" href="#projects">
              <Icon name="folder" />
              {t.viewProjects}
            </a>
            <a className="btn secondary" href="#experience">
              {t.viewExperience}
            </a>
          </div>
        </div>
        <figure className="hero-art">
          <canvas
            data-art="server"
            width="620"
            height="356"
            role="img"
            aria-label={t.artAlt}
          ></canvas>
        </figure>
      </section>
      <div className="metrics-wrap">
        <section className="metrics wrap" aria-label={t.metricsLabel}>
          {t.metrics.map(({ value, unit, before, label }) => (
            <div key={label}>
              <div className="metric-num">
                {value}
                <span>{unit}</span>
                {before && <small>{before}</small>}
              </div>
              <p>{label}</p>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
