import * as React from "react";
import Modal from "./Modal";
import { useProjects, useText } from "../i18n";

const groups = ["work", "personal"];

function ServiceLink({ title, href }) {
  const t = useText().projects;
  if (!href) return null;
  return (
    <a
      className="service-link"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={title + " " + t.openSite}
    >
      {new URL(href).hostname.replace(/^www\./, "")}
      <span aria-hidden="true">↗</span>
    </a>
  );
}

function ProjectCard({ project, onOpen }) {
  const t = useText().projects;
  const { id, title, link, meta, summary, tags, illustrationAlt } = project;
  return (
    <article className="card">
      <div className={"art-panel " + id}>
        <canvas data-art={id} role="img" aria-label={illustrationAlt} />
      </div>
      <div className="card-body">
        <p className="meta">{meta}</p>
        <h3>{title}</h3>
        <p className="card-desc">{summary}</p>
        <ServiceLink title={title} href={link} />
        <div className="tags">
          {tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <button
          type="button"
          className="detail"
          aria-label={title + " " + t.detail}
          onClick={() => onOpen(project)}
        >
          {t.detail}
          <span aria-hidden="true">+</span>
        </button>
      </div>
    </article>
  );
}

export default function Projects() {
  const t = useText().projects;
  const projects = useProjects();
  const [active, setActive] = React.useState("work");
  const [selected, setSelected] = React.useState(null);
  const tabs = React.useRef([]);

  function changeByKey(event, index) {
    const target = {
      Home: 0,
      End: groups.length - 1,
      ArrowRight: (index + 1) % groups.length,
      ArrowLeft: (index - 1 + groups.length) % groups.length,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    setActive(groups[target]);
    tabs.current[target].focus();
  }

  return (
    <section id="projects" className="projects wrap">
      <div className="sec-head">
        <div>
          <p className="section-tag">
            <i />
            SELECTED WORK
          </p>
          <h2>{t.title}</h2>
        </div>
        <div role="tablist" aria-label={t.tabs} className="tabs">
          {groups.map((id, index) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={"tab-" + id}
              aria-controls={"panel-" + id}
              aria-selected={active === id}
              tabIndex={active === id ? 0 : -1}
              ref={(node) => {
                tabs.current[index] = node;
              }}
              onClick={() => setActive(id)}
              onKeyDown={(event) => changeByKey(event, index)}
            >
              {t[id]}{" "}
              <span>
                {projects.filter((project) => project.group === id).length}
              </span>
            </button>
          ))}
        </div>
      </div>
      {groups.map((id) => (
        <div
          key={id}
          role="tabpanel"
          id={"panel-" + id}
          aria-labelledby={"tab-" + id}
          hidden={active !== id}
          className="cards"
        >
          {projects
            .filter((project) => project.group === id)
            .map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={setSelected}
              />
            ))}
        </div>
      ))}
      {selected && (
        <Modal
          id="case-dialog"
          titleId="case-title"
          onDismiss={() => setSelected(null)}
        >
          <div className="dialog-top">
            <p className="section-tag">
              <i />
              PROJECT DETAIL
            </p>
            <button
              className="close"
              type="button"
              aria-label={t.close}
              onClick={() => setSelected(null)}
            >
              ×
            </button>
          </div>
          <div id="case-content">
            <h2 id="case-title">{selected.title}</h2>
            <p className="meta">{selected.meta}</p>
            <ServiceLink title={selected.title} href={selected.link} />
            <dl>
              {selected.details.map(([label, body]) => (
                <React.Fragment key={label}>
                  <dt>{label}</dt>
                  <dd>{body}</dd>
                </React.Fragment>
              ))}
            </dl>
          </div>
        </Modal>
      )}
    </section>
  );
}
