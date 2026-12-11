import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext.jsx";
import { views } from "../../data/views.js";
import { CloseIcon, MenuIcon } from "../Icons/Icons.jsx";
import "./MobileMenu.css";

const pad = (n) => String(n).padStart(2, "0");

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { t } = useLanguage();

  // Se cierra al cambiar de vista
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Mientras está abierto, bloquea el scroll de la página
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="menu-button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
      >
        {open ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
      </button>

      <div id="mobile-menu" className={`mobile-menu${open ? " is-open" : ""}`}>
        <nav aria-label={t.a11y.mainNav}>
          <ul>
            {views.map((view, index) => (
              <li key={view.id}>
                <NavLink
                  to={view.path}
                  end={view.path === "/"}
                  className={({ isActive }) =>
                    `mobile-menu__link${isActive ? " is-active" : ""}`
                  }
                >
                  <span>{pad(index + 1)}</span>
                  {t.nav[view.id]}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
