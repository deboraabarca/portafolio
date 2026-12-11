import { useLanguage } from "../../context/LanguageContext.jsx";
import { skills, timeline } from "../../data/experience.js";
import "./Experience.css";

// Vista 03 · Experiencia
export default function Experience() {
  const { t, localize } = useLanguage();

  return (
    <section className="experience view container">
      <p className="eyebrow">
        <span className="dot" />
        {t.experience.eyebrow}
      </p>

      <h1 className="page-title">{t.experience.title}</h1>

      <div className="experience__layout">
        <div>
          <p className="experience__about">{t.experience.about}</p>
          <h2 className="experience__heading">{t.experience.skills}</h2>
          <ul className="chips">
            {skills.map((skill) => (
              <li
                key={skill.name}
                className={`chip${skill.featured ? " chip--featured" : ""}`}
              >
                {skill.name}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="experience__heading">{t.experience.timeline}</h2>
          <ol className="timeline">
            {timeline.map((item) => (
              <li key={item.id} className="timeline__item">
                <span className="timeline__period">
                  {localize(item.period)}
                </span>
                <div>
                  <p className="timeline__role">{localize(item.role)}</p>
                  <p className="timeline__place">{localize(item.place)}</p>
                  <p className="timeline__description">
                    {localize(item.description)}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
