import { useLanguage } from "../../context/LanguageContext.jsx";

const pad = (n) => String(n).padStart(2, "0");

// Una fila de la lista, avisa a la vista cuando el usuario pasa el mouse o enfoca.
export default function ProjectRow({ project, index, isActive, onActivate }) {
  const { localize } = useLanguage();
  const isExternal = project.url.startsWith("http");

  return (
    <a
      href={project.url}
      className={`project-row${isActive ? " is-active" : ""}`}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      {...(isExternal ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      <span className="project-row__number">{pad(index + 1)}</span>
      <span className="project-row__name">{localize(project.title)}</span>
      <span className="project-row__category">
        {localize(project.category)}
      </span>
      <span className="project-row__year">{project.year}</span>
    </a>
  );
}
