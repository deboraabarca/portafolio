import { useLanguage } from "../../context/LanguageContext.jsx";
import { profile } from "../../data/profile.js";

// Vista 01 · Inicio
export default function Home() {
  const { t } = useLanguage();

  return (
    <section className="home container">
      <div className="home__content">
        <p className="eyebrow">
          <span className="dot" />
        </p>

        <h1 className="home__tittle">
          {profile.nameLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h1>

        <p className="home__role">{t.hero.role}</p>
      </div>
    </section>
  );
}
