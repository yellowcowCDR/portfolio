import * as React from "react";
import { useText } from "../i18n";

export default function Skills() {
  const t = useText().skills;
  return (
    <>
      <section id="skills" className="lower skills">
        <div className="wrap section-grid">
          <div>
            <p className="section-tag">
              <i></i>TOOLKIT
            </p>
            <h2>{t.title}</h2>
          </div>
          <div className="skill-list">
            <div>
              <h3>{t.languages}</h3>
              <p>Java, Kotlin, Spring Boot, JPA, QueryDSL, MyBatis, GraphQL</p>
            </div>
            <div>
              <h3>{t.data}</h3>
              <p>
                PostgreSQL, MySQL, Oracle, MongoDB, InfluxDB, DynamoDB, Redis
                Pub/Sub, RabbitMQ, Kinesis, Flink, WebSocket, STOMP
              </p>
            </div>
            <div>
              <h3>{t.infra}</h3>
              <p>OAuth 2.0, OIDC, SAML, Nginx, Cloudflare</p>
            </div>
            <div>
              <h3>{t.education}</h3>
              <p>
                {t.degree}
                <br />
                {t.certificate} <span className="muted">2016.11</span>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
