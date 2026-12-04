import { lazy, Suspense } from "react";
import { useLanguage } from "../../context/LanguageContext.jsx";
import { profile } from "../../data/profile.js";
import Button from "../../components/Button/Button.jsx";
import "./Home.css";
// Vista 01 · Inicio

const Scene = lazy(() => import("../../components/Scene3D/Scene.jsx"));
export default function Home() {
  const { t } = useLanguage();

  return (
    <section className="home container">
      <div className="home__content">
        <p className="eyebrow">
          <span className="dot" />
          {t.hero.available}
        </p>

        <h1 className="home__title">
          {profile.nameLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h1>

        <p className="home__role">{t.hero.role}</p>

        <div className="home__actions">
          <Button to="/proyectos" size="lg">
            {t.hero.viewProjects}
          </Button>
          <Button href={profile.cvPath} download variant="outline" size="lg">
            {t.hero.downloadCv}
          </Button>
        </div>
      </div>
      <div className="home__scene">
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
        <span className="home__hint">{t.hero.dragHint}</span>
      </div>
    </section>
  );
}
