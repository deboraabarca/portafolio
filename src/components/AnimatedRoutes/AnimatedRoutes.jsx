import { useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { views } from "../../data/views.js";
import Contact from "../../pages/Contact/Contact.jsx";
import Experience from "../../pages/Experience/Experience.jsx";
import Home from "../../pages/Home/Home.jsx";
import Projects from "../../pages/Projects/Projects.jsx";
import PageTransition from "../PageTransition/PageTransition.jsx";

// Relaciona el id de cada vista (data/views.js) con su componente.
const pages = {
  home: Home,
  projects: Projects,
  experience: Experience,
  contact: Contact,
};

export default function AnimatedRoutes() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {views.map((view) => {
          const Page = pages[view.id];
          return (
            <Route
              key={view.id}
              path={view.path}
              element={
                <PageTransition>
                  <Page />
                </PageTransition>
              }
            />
          );
        })}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}
