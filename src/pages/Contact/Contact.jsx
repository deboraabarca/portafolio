import { ArrowUpRightIcon } from "../../components/Icons/Icons.jsx";
import { useLanguage } from "../../context/LanguageContext.jsx";
import { profile } from "../../data/profile.js";
import "./Contact.css";

// Vista 04 · Contacto
export default function Contact() {
  const { t, localize } = useLanguage();

  return (
    <section className="contact view container">
      <p className="eyebrow">
        <span className="dot" />
        {t.contact.eyebrow}
      </p>

      <h1 className="contact__title">
        {t.contact.titleLines.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </h1>

      <a className="contact__email" href={`mailto:${profile.email}`}>
        {profile.email}
        <ArrowUpRightIcon size={36} />
      </a>

      <dl className="contact__links">
        {profile.socials.map((social) => (
          <div key={social.id}>
            <dt>{social.label}</dt>
            <dd>
              <a href={social.url} target="_blank" rel="noreferrer">
                {social.handle}
              </a>
            </dd>
          </div>
        ))}
        <div>
          <dt>{t.contact.location}</dt>
          <dd>{localize(profile.location)}</dd>
        </div>
      </dl>
    </section>
  );
}
