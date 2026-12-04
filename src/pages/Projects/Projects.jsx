import { useState } from "react";
import { useLanguage } from "../../context/LanguageContext.jsx";
import { projects } from "../../data/projects.js";
import ProjectPreview from "./ProjectPreview.jsx";
import ProjectRow from "./ProjectRow.jsx";
import "./Projects.css";

// Vista 02 · Proyectos
export default function Projects() {
  const { t } = useLanguage();
  // se guarda solo el id del proyecto activo; el resto se calcula a partir de él
  const [activeId, setActiveId] = useState(projects[0]?.id);
  const activeProject = projects.find((project) => project.id === activeId);

  return (
    <section className="projects view container">
      <p className="eyebrow">
        <span className="dot" />
        {t.projects.eyebrow}
      </p>

      <h1 className="page-title">
        {t.projects.title}
        <sup className="projects__count">
          ({String(projects.length).padStart(2, "0")})
        </sup>
      </h1>

      <div className="projects__layout">
        <ul className="projects__list">
          {projects.map((project, index) => (
            <li key={project.id}>
              <ProjectRow
                project={project}
                index={index}
                isActive={project.id === activeId}
                onActivate={() => setActiveId(project.id)}
              />
            </li>
          ))}
        </ul>

        <ProjectPreview project={activeProject} />
      </div>
    </section>
  );
}
