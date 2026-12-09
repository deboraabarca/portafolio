import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout/Layout.jsx";
import { views } from "./data/views.js";
import Home from "./pages/Home/Home.jsx";
import Projects from "./pages/Projects/Projects.jsx";
import Experience from "./pages/Experience/Experience.jsx";
import Contact from "./pages/Contact/Contact.jsx";

function Placeholder({ name }) {
  return (
    <section className="view container">
      <h1 className="page-title">{name}</h1>
    </section>
  );
}

// Relaciona el id de cada vista (data/views.js) con su componente.
const pages = {
  home: <Home />,
  projects: <Projects />,
  experience: <Experience />,
  contact: <Contact />,
};

export default function App() {
  return (
    <Layout>
      <Routes>
        {views.map((view) => (
          <Route key={view.id} path={view.path} element={pages[view.id]} />
        ))}

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
