import { ArrowUpRightIcon } from "../../components/Icons/Icons.jsx";
import { useLanguage } from "../../context/LanguageContext.jsx";

export default function ProjectPreview({ project }) {
  const { t, localize } = useLanguage();
  if (!project) return null;

  return (
    <aside className="project-preview">
      <div className="project-preview__media" aria-hidden="true">
        {project.image ? (
          <img src={project.image} alt="" />
        ) : (
          <div className="project-preview__placeholder" />
        )}
        <span className="project-preview__label">
          {t.projects.viewProject}
          <ArrowUpRightIcon size={14} />
        </span>
      </div>
      <p className="project-preview__description">
        {localize(project.description)}
      </p>
    </aside>
  );
}
