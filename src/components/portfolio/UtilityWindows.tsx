import { ArrowRight, Github, Mail, CheckCircle2 } from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";
import {
  ProjectEnquiryForm,
  type ProjectEnquiryFormValues,
} from "@/components/offers/ProjectEnquiryForm";
import type { ProjectConfigPayload } from "@/components/offers/projectConfig";
import { getOfferCopy } from "@/i18n/offersCopy";
import { ContactPrivacyNotice } from "@/components/privacy/ContactPrivacyNotice";
import { ANALYTICS_EVENTS, trackAnalyticsEvent } from "@/lib/analytics";
import { submitLead } from "@/lib/leadsApi";
import type { Locale } from "@/i18n/translations";
import { isSupabaseConfigured } from "@/lib/supabase";
import { TechIcon, type TechIconId } from "@/components/portfolio/TechIcons";
import "@/styles/offers.css";

type CopyProps = {
  locale: Locale;
  copy: {
    about: {
      eyebrow: string;
      title: string;
      name: string;
      role: string;
      location: string;
      photoPlaceholder: string;
      bio: string[];
      clientsHeading: string;
      clients: string[];
      resumeAction: string;
      page: {
        intro: string;
        facts: Array<{ title: string; body: string }>;
        processTitle: string;
        processSteps: Array<{ title: string; body: string }>;
        priceSplitTitle: string;
        offersCta: string;
        contactCta: string;
      };
    };
    techStack: {
      eyebrow: string;
      title: string;
      columns: Array<{
        title: string;
        items: Array<{ name: string; purpose: string; icon: TechIconId; projectsCount?: number }>;
      }>;
    };
    speed: {
      eyebrow: string;
      title: string;
      subtitle: string;
      description: string;
      items: string[];
      cta: string;
      ctaSubject: string;
      scoreLabel: string;
      scoreValue: string;
      domain: string;
      domainPlaceholder: string;
      email: string;
      emailPlaceholder: string;
      message: string;
      messagePlaceholder: string;
      sendRequest: string;
      sendingRequest: string;
      submitSuccess: string;
      submitError: string;
    };
    contact: {
      eyebrow: string;
      title: string;
      name: string;
      namePlaceholder: string;
      email: string;
      projectType: string;
      projectTypePlaceholder: string;
      message: string;
      messagePlaceholder: string;
      sendInquiry: string;
      sendingInquiry: string;
      missingConfig: string;
      submitSuccess: string;
      submitError: string;
      privacyNoticeBeforeLink: string;
      privacyNoticeLinkLabel: string;
      privacyNoticeAfterLink: string;
    };
  };
};

type AboutWindowProps = CopyProps & {
  onOpenOffers?: () => void;
  onOpenContact?: () => void;
};

export function AboutWindow({ locale, copy, onOpenOffers, onOpenContact }: AboutWindowProps) {
  const offerCopy = useMemo(() => getOfferCopy(locale), [locale]);
  const page = copy.about.page;

  return (
    <div className="about-layout">
      <header className="about-profile-header">
        <div className="about-avatar">
          <img
            className="about-avatar-image"
            src="/profile-picture.jpg"
            alt={copy.about.name}
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="about-profile-identity">
          <h3 className="about-profile-name">{copy.about.name}</h3>
          <p className="about-profile-role">{page.intro}</p>
        </div>
      </header>

      <div className="offer-experience about-offer-sections">
        <section className="offer-experience-section">
          <div className="offer-experience-benefits-grid about-facts-grid">
            {page.facts.map((item) => (
              <article key={item.title} className="offer-experience-benefit-card">
                <strong>{item.title}</strong>
                <p className="offer-experience-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="offer-experience-section">
          <h4>{page.processTitle}</h4>
          <div className="offer-experience-process about-process">
            {page.processSteps.map((step, index) => (
              <article key={step.title} className="offer-experience-process-step">
                <strong>
                  <span className="about-process-number" aria-hidden>
                    {index + 1}
                  </span>
                  {step.title}
                </strong>
                <p className="offer-experience-muted">{step.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="offer-experience-section offer-experience-ongoing">
          <h4>{page.priceSplitTitle}</h4>
          <div className="offer-experience-benefits-grid">
            {offerCopy.ongoingCosts.items.map((item) => (
              <article key={item.title} className="offer-experience-benefit-card">
                <strong>{item.title}</strong>
                <p className="offer-experience-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <div className="about-page-actions">
          {onOpenOffers ? (
            <button type="button" className="primary-button" onClick={onOpenOffers}>
              {page.offersCta}
              <ArrowRight size={16} />
            </button>
          ) : null}
          {onOpenContact ? (
            <button type="button" className="about-contact-link" onClick={onOpenContact}>
              {page.contactCta}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function TechStackGrid({ copy }: Pick<CopyProps, "copy">) {
  return (
    <div className="stack-grid">
      {copy.techStack.columns.map((column) => (
        <article key={column.title} className="stack-card">
          <h3 style={{ marginBottom: "16px", fontSize: "1.1rem" }}>{column.title}</h3>
          <ul className="bullet-list tech-list">
            {column.items.map((item) => (
              <li key={item.name} className="tech-item">
                <TechIcon id={item.icon} />
                <div className="tech-item-copy">
                  <div className="tech-item-name">{item.name}</div>
                  <div className="tech-item-purpose">{item.purpose}</div>
                </div>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

export function TechStackWindow({ locale, copy }: CopyProps) {
  const offerCopy = useMemo(() => getOfferCopy(locale), [locale]);

  return (
    <div className="tech-stack-layout">
      <div className="offer-experience tech-stack-faq">
        <section className="offer-experience-section offer-experience-faq">
          <h4>{offerCopy.faqSectionTitle}</h4>
          {offerCopy.faq.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p className="offer-experience-muted">{item.answer}</p>
            </details>
          ))}
        </section>
      </div>
    </div>
  );
}

export function SpeedTestForm({ locale, copy }: CopyProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [startedAt] = useState(() => Date.now());
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const buildAuditMessage = (domain: string, notes: string) => {
    const trimmedNotes = notes.trim();

    if (trimmedNotes.length > 0) {
      return `Speed audit request for: ${domain}\n\nAdditional notes:\n${trimmedNotes}`;
    }

    return `Speed audit request for: ${domain}`;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isSupabaseConfigured) {
      setStatus({ type: "error", message: copy.contact.missingConfig });
      return;
    }

    if (isSubmitting) {
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    const domain = String(formData.get("domain") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const notes = String(formData.get("message") ?? "").trim();
    const submissionDurationMs = Math.max(0, Date.now() - startedAt);

    setIsSubmitting(true);
    setStatus(null);

    try {
      await submitLead({
        name: "Speed Audit Request",
        email,
        projectType: copy.speed.ctaSubject,
        message: buildAuditMessage(domain, notes),
        locale,
        pageOrigin: window.location.href,
        website: String(formData.get("website") ?? ""),
        submissionDurationMs,
      });

      form.reset();
      setStatus({ type: "success", message: copy.speed.submitSuccess });
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : copy.speed.submitError,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isFormOpen) {
    return (
      <button
        type="button"
        className="primary-button"
        onClick={() => setIsFormOpen(true)}
      >
        {copy.speed.cta}
        <ArrowRight size={16} style={{ marginLeft: "6px" }} />
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="contact-form speed-test-form">
      <input className="contact-honeypot" name="website" type="text" tabIndex={-1} autoComplete="off" />
      <input name="startedAt" type="hidden" value={startedAt} />
      <label>
        <span>{copy.speed.domain}</span>
        <input
          type="text"
          name="domain"
          placeholder={copy.speed.domainPlaceholder}
          required
          autoComplete="url"
        />
      </label>
      <label>
        <span>{copy.speed.email}</span>
        <input
          type="email"
          name="email"
          placeholder={copy.speed.emailPlaceholder}
          required
          autoComplete="email"
        />
      </label>
      <label>
        <span>{copy.speed.message}</span>
        <textarea
          name="message"
          placeholder={copy.speed.messagePlaceholder}
          rows={2}
        />
      </label>

      {status ? (
        <p
          className={`contact-status ${status.type === "success" ? "contact-status-success" : "contact-status-error"}`}
          role="status"
          aria-live="polite"
        >
          {status.type === "success" ? <CheckCircle2 size={16} /> : null}
          {status.message}
        </p>
      ) : null}

      <ContactPrivacyNotice
        locale={locale}
        beforeLink={copy.contact.privacyNoticeBeforeLink}
        linkLabel={copy.contact.privacyNoticeLinkLabel}
        afterLink={copy.contact.privacyNoticeAfterLink}
      />

      <button
        type="submit"
        className="primary-button"
        disabled={isSubmitting}
        style={{ marginTop: "8px" }}
      >
        {isSubmitting ? copy.speed.sendingRequest : copy.speed.sendRequest}
        <ArrowRight size={16} />
      </button>
    </form>
  );
}

export function SpeedWindow({ locale, copy }: CopyProps) {

  return (
    <div className="speed-layout">
      <div className="speed-copy-block" style={{ marginBottom: "24px" }}>
        <h3 style={{ marginBottom: "8px" }}>{copy.speed.title}</h3>
        <p style={{ margin: 0, fontWeight: 300, fontSize: "0.95rem", color: "var(--text-secondary)" }}>
          {copy.speed.subtitle}
        </p>
      </div>

      <div className="os-speed-score-card">
        <div className="os-speed-score-ring">
          {copy.speed.scoreValue || 100}
        </div>
        <div>
          <div style={{ fontWeight: 600, fontSize: "1.1rem", marginBottom: "4px" }}>{copy.speed.scoreLabel}</div>
          <p style={{ fontWeight: 300, fontSize: "0.95rem", margin: 0 }}>{copy.speed.description}</p>
        </div>
      </div>

      <ul className="optimization-list" style={{ marginBottom: "24px" }}>
        {copy.speed.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div style={{ marginBottom: "24px" }}>
        <h3 style={{ marginBottom: "16px" }}>{copy.techStack.title}</h3>
        <TechStackGrid copy={copy} />
      </div>

      <SpeedTestForm locale={locale} copy={copy} />
    </div>
  );
}

type ContactWindowProps = {
  copy: CopyProps["copy"];
  locale?: string;
  mode?: "standard" | "project";
  projectConfig?: ProjectConfigPayload | null;
  projectDraft?: Partial<ProjectEnquiryFormValues> | null;
  onEditConfiguration?: () => void;
  onSubmitProject?: (
    values: ProjectEnquiryFormValues,
    meta: { website: string; startedAt: number },
  ) => void | Promise<void>;
  defaults?: {
    projectType?: string;
    message?: string;
  };
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  isSubmitting: boolean;
  statusMessage: string | null;
  statusTone: "success" | "error" | null;
};

export function ContactWindow({
  copy,
  locale = "en",
  mode = "standard",
  projectConfig,
  projectDraft,
  onEditConfiguration,
  onSubmitProject,
  defaults,
  onSubmit,
  isSubmitting,
  statusMessage,
  statusTone,
}: ContactWindowProps) {
  const [startedAt] = useState(() => Date.now());

  if (mode === "project" && projectConfig && onSubmitProject) {
    return (
      <div className="contact-layout contact-layout-project project-enquiry-root">
        <ProjectEnquiryForm
          locale={locale}
          config={projectConfig}
          draft={projectDraft}
          onEditConfiguration={onEditConfiguration}
          onSubmit={onSubmitProject}
          isSubmitting={isSubmitting}
          statusMessage={statusMessage}
          statusTone={statusTone}
        />
      </div>
    );
  }

  return (
    <div className="contact-layout">
      <div className="contact-intro">
        <a
          className="contact-email"
          href="mailto:contact@pwlo.dev"
          onClick={() => trackAnalyticsEvent(ANALYTICS_EVENTS.contactEmailClick)}
        >
          contact@pwlo.dev
        </a>

        <div className="social-row">
          <a href="https://github.com/pawelwlo" target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={18} />
          </a>
          <a
            href="mailto:contact@pwlo.dev"
            aria-label="Email"
            onClick={() => trackAnalyticsEvent(ANALYTICS_EVENTS.contactEmailClick)}
          >
            <Mail size={18} />
          </a>
        </div>
      </div>

      <form className="contact-form" onSubmit={onSubmit}>
        <input className="contact-honeypot" name="website" type="text" tabIndex={-1} autoComplete="off" />
        <input name="startedAt" type="hidden" value={startedAt} />
        <label>
          <span>{copy.contact.name}</span>
          <input name="name" type="text" placeholder={copy.contact.namePlaceholder} required />
        </label>
        <label>
          <span>{copy.contact.email}</span>
          <input name="email" type="email" placeholder="you@example.com" required />
        </label>
        <label>
          <span>{copy.contact.projectType}</span>
          <input
            name="projectType"
            type="text"
            placeholder={copy.contact.projectTypePlaceholder}
            defaultValue={defaults?.projectType}
            required
          />
        </label>
        <label>
          <span>{copy.contact.message}</span>
          <textarea
            name="message"
            rows={4}
            placeholder={copy.contact.messagePlaceholder}
            defaultValue={defaults?.message}
            required
          />
        </label>
        {statusMessage ? (
          <p
            className={`contact-status ${
              statusTone === "success" ? "contact-status-success" : "contact-status-error"
            }`}
            role="status"
            aria-live="polite"
          >
            {statusMessage}
          </p>
        ) : null}
        <ContactPrivacyNotice
          locale={(locale ?? "en") as Locale}
          beforeLink={copy.contact.privacyNoticeBeforeLink}
          linkLabel={copy.contact.privacyNoticeLinkLabel}
          afterLink={copy.contact.privacyNoticeAfterLink}
        />
        <button className="primary-button" type="submit" disabled={isSubmitting}>
          {isSubmitting ? copy.contact.sendingInquiry : copy.contact.sendInquiry}
          <ArrowRight size={16} />
        </button>
      </form>
    </div>
  );
}
