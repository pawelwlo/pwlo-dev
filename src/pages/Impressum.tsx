import { Link, useLocation } from "react-router-dom";

import { getImpressumCopy } from "@/i18n/impressumContent";
import { getLocaleFromPath, getLocalePath } from "@/lib/localeRouting";
import "@/styles/privacyPolicy.css";

export default function Impressum() {
  const location = useLocation();
  const locale = getLocaleFromPath(location.pathname);
  const homePath = getLocalePath(locale);
  const copy = getImpressumCopy(locale);

  return (
    <main className="privacy-page" lang={locale}>
      <div className="privacy-page__glow" aria-hidden="true" />
      <div className="privacy-page__shell">
        <header className="privacy-page__header">
          <Link className="privacy-page__back" to={homePath}>
            {copy.backLabel}
          </Link>
          <p className="privacy-page__eyebrow">{copy.eyebrow}</p>
          <h1>{copy.title}</h1>
          <p className="privacy-page__lede">{copy.lede}</p>
          <p className="privacy-page__updated">{copy.updatedLine}</p>
        </header>

        <article className="privacy-page__content">
          {copy.sections.map((section) => (
            <section key={section.id} id={section.id}>
              <h2>{section.title}</h2>
              {section.blocks.map((block, index) =>
                block.type === "ul" ? (
                  <ul key={`${section.id}-ul-${index}`}>
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p key={`${section.id}-p-${index}`}>{block.text}</p>
                ),
              )}
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}
