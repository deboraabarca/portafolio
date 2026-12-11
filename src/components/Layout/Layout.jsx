import Header from "../Header/Header.jsx";
import Footer from "../Footer/Footer.jsx";
import { useLanguage } from "../../context/LanguageContext.jsx";
import "./Layout.css";

export default function Layout({ children }) {
  const { t } = useLanguage();

  return (
    <div className="layout">
      <a href="#contenido" className="skip-link">
        {t.a11y.skipToContent}
      </a>
      <Header />
      <main id="contenido" className="layout__main">
        {children}
      </main>
      <Footer />
    </div>
  );
}
