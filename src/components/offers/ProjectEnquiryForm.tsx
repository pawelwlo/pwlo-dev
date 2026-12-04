import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

import type { ProjectConfigPayload } from "@/components/offers/projectConfig";
import { ContactPrivacyNotice } from "@/components/privacy/ContactPrivacyNotice";
import { getOfferCopy } from "@/i18n/offersCopy";
import { copyByLocale, type Locale } from "@/i18n/translations";
import type { DomainStatus, ProjectEnquiry, ProjectIntent } from "@/lib/projectConfigurator";

export type ProjectEnquiryFormValues = ProjectEnquiry;

type ProjectEnquiryFormProps = {
  locale: string;
  config: ProjectConfigPayload;
  onEditConfiguration?: () => void;
  onSubmit: (
    values: ProjectEnquiryFormValues,
    meta: { website: string; startedAt: number },
  ) => void | Promise<void>;
  isSubmitting: boolean;
  statusTone: "success" | "error" | null;
  statusMessage: string | null;
  draft?: Partial<ProjectEnquiryFormValues> | null;
};

const EMPTY_FORM: Omit<ProjectEnquiryFormValues, "domainStatus"> & {
  domainStatus?: DomainStatus;
} = {
  fullName: "",
  email: "",
  company: "",
  phone: "",
  industry: "",
  existingDomain: "",
  projectIntent: undefined,
  preferredDomain: "",
  message: "",
  preferredDeadline: "",
  budgetRange: "",
};

export function ProjectEnquiryForm({
  locale,
  config,
  onEditConfiguration,
  onSubmit,
  isSubmitting,
  statusTone,
  statusMessage,
  draft,
}: ProjectEnquiryFormProps) {
  const copy = getOfferCopy(locale);
  const resolvedLocale: Locale = locale === "pl" || locale === "de" || locale === "en" ? locale : "en";
  const contactCopy = copyByLocale[resolvedLocale].contact;
  const enquiry = copy.enquiry;
  const [startedAt] = useState(() => Date.now());
  const [form, setForm] = useState<ProjectEnquiryFormValues>({
    ...EMPTY_FORM,
    ...draft,
  });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    await onSubmit(form, {
      website: String(formData.get("website") ?? ""),
      startedAt,
    });
  };

  const update = <K extends keyof ProjectEnquiryFormValues>(
    key: K,
    value: ProjectEnquiryFormValues[K],
  ) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  if (statusTone === "success") {
    return (
      <div className="project-enquiry-layout project-enquiry-success">
        <h3>{enquiry.successTitle}</h3>
        <p className="offer-experience-muted">{enquiry.successBody}</p>
        <div className="project-enquiry-summary-card">
          <h4>{enquiry.summaryTitle}</h4>
          <dl className="project-enquiry-dl">
            <dt>{enquiry.configCategory}</dt>
            <dd>
              {config.isCustomProject
                ? enquiry.customProjectLabel
                : copy.categories[config.categoryId].label}
            </dd>
            <dt>{enquiry.configPackage}</dt>
            <dd>{config.packageName}</dd>
            <dt>{enquiry.configExtras}</dt>
            <dd>
              {config.billableExtras && config.billableExtras.length > 0
                ? config.billableExtras
                    .map((extra) => {
                      const qty = extra.quantity > 1 ? ` × ${extra.quantity}` : "";
                      return `${extra.name}${qty} (${extra.priceLabel})`;
                    })
                    .join("; ")
                : enquiry.configNoExtras}
            </dd>
            {config.estimateLabel ? (
              <>
                <dt>{copy.projectSummary.estimateLabel}</dt>
                <dd>{config.estimateLabel}</dd>
              </>
            ) : null}
          </dl>
        </div>
      </div>
    );
  }

  return (
    <div className="project-enquiry-layout">
      <aside className="project-enquiry-summary" aria-labelledby="project-enquiry-summary-heading">
        <div className="project-enquiry-summary-card">
          <h4 id="project-enquiry-summary-heading">{enquiry.summaryTitle}</h4>
          <dl className="project-enquiry-dl">
            <dt>{enquiry.configCategory}</dt>
            <dd>
              {config.isCustomProject
                ? enquiry.customProjectLabel
                : copy.categories[config.categoryId].label}
            </dd>
            <dt>{enquiry.configPackage}</dt>
            <dd>{config.packageName}</dd>
            {config.priceLabel ? (
              <>
                <dt>{enquiry.indicativePriceNote}</dt>
                <dd>{config.priceLabel}</dd>
              </>
            ) : null}
            <dt>{enquiry.configExtras}</dt>
            <dd>
              {config.billableExtras && config.billableExtras.length > 0
                ? config.billableExtras
                    .map((extra) => {
                      const qty = extra.quantity > 1 ? ` × ${extra.quantity}` : "";
                      return `${extra.name}${qty} (${extra.priceLabel})`;
                    })
                    .join("; ")
                : enquiry.configNoExtras}
            </dd>
            {config.estimateLabel ? (
              <>
                <dt>{copy.projectSummary.estimateLabel}</dt>
                <dd>{config.estimateLabel}</dd>
              </>
            ) : null}
          </dl>
          {onEditConfiguration ? (
            <button
              type="button"
              className="offer-experience-ghost project-enquiry-edit"
              onClick={onEditConfiguration}
            >
              {enquiry.editConfiguration}
            </button>
          ) : null}
        </div>
      </aside>

      <form className="project-enquiry-form" onSubmit={handleSubmit}>
        <h3>{enquiry.title}</h3>
        <input className="contact-honeypot" name="website" type="text" tabIndex={-1} autoComplete="off" />
        <input type="hidden" name="startedAt" value={startedAt} readOnly />
        <label>
          <span>{enquiry.fullName}</span>
          <input
            type="text"
            name="fullName"
            required
            minLength={2}
            value={form.fullName}
            onChange={(event) => update("fullName", event.target.value)}
          />
        </label>
        <label>
          <span>{enquiry.email}</span>
          <input
            type="email"
            name="email"
            required
            value={form.email}
            onChange={(event) => update("email", event.target.value)}
          />
        </label>
        <label>
          <span>{enquiry.company}</span>
          <input
            type="text"
            name="company"
            value={form.company ?? ""}
            onChange={(event) => update("company", event.target.value)}
          />
        </label>
        <label>
          <span>{enquiry.phone}</span>
          <input
            type="tel"
            name="phone"
            value={form.phone ?? ""}
            onChange={(event) => update("phone", event.target.value)}
          />
        </label>
        <label className="project-enquiry-span-2">
          <span>{enquiry.industry}</span>
          <input
            type="text"
            name="industry"
            value={form.industry ?? ""}
            onChange={(event) => update("industry", event.target.value)}
          />
        </label>

        <fieldset className="project-enquiry-fieldset">
          <legend>{enquiry.domainSection}</legend>
          <ProjectDomainRadios
            name="domainStatus"
            value={form.domainStatus ?? ""}
            onChange={(value) =>
              update("domainStatus", value ? (value as DomainStatus) : undefined)
            }
            options={[
              { value: "existing", label: enquiry.domainExisting },
              { value: "new", label: enquiry.domainNew },
              { value: "unsure", label: enquiry.domainUnsure },
            ]}
          />
          {form.domainStatus === "existing" ? (
            <>
              <label>
                <span>{enquiry.domainExistingInput}</span>
                <input
                  type="text"
                  name="existingDomain"
                  value={form.existingDomain ?? ""}
                  onChange={(event) => update("existingDomain", event.target.value)}
                />
              </label>
              <label>
                <span>{enquiry.projectIntent}</span>
                <select
                  name="projectIntent"
                  value={form.projectIntent ?? ""}
                  onChange={(event) =>
                    update("projectIntent", (event.target.value || undefined) as ProjectIntent | undefined)
                  }
                >
                  <option value="">—</option>
                  {Object.entries(enquiry.projectIntentOptions).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
            </>
          ) : null}
          {form.domainStatus === "new" ? (
            <label>
              <span>{enquiry.domainNewInput}</span>
              <input
                type="text"
                name="preferredDomain"
                value={form.preferredDomain ?? ""}
                onChange={(event) => update("preferredDomain", event.target.value)}
              />
            </label>
          ) : null}
          {form.domainStatus === "unsure" ? (
            <p className="offer-experience-muted project-enquiry-helper">{enquiry.domainUnsureHelper}</p>
          ) : null}
        </fieldset>

        <label>
          <span>{enquiry.message}</span>
          <textarea
            name="message"
            rows={4}
            placeholder={enquiry.messagePlaceholder}
            value={form.message ?? ""}
            onChange={(event) => update("message", event.target.value)}
          />
        </label>

        <label className={config.isCustomProject ? undefined : "project-enquiry-span-2"}>
          <span>{enquiry.preferredDeadline}</span>
          <select
            name="preferredDeadline"
            value={form.preferredDeadline ?? ""}
            onChange={(event) => update("preferredDeadline", event.target.value)}
          >
            <option value="">—</option>
            {enquiry.deadlineOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        {config.isCustomProject ? (
          <label>
            <span>{enquiry.budgetRange}</span>
            <select
              name="budgetRange"
              value={form.budgetRange ?? ""}
              onChange={(event) => update("budgetRange", event.target.value)}
            >
              <option value="">—</option>
              {enquiry.budgetOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        ) : null}

        {statusMessage && statusTone === "error" ? (
          <p className="contact-status contact-status-error" role="alert">
            {statusMessage}
          </p>
        ) : null}

        <ContactPrivacyNotice
          locale={resolvedLocale}
          beforeLink={contactCopy.privacyNoticeBeforeLink}
          linkLabel={contactCopy.privacyNoticeLinkLabel}
          afterLink={contactCopy.privacyNoticeAfterLink}
        />

        <button className="primary-button" type="submit" disabled={isSubmitting}>
          {isSubmitting ? enquiry.sending : enquiry.submit}
          <ArrowRight size={16} />
        </button>
      </form>
    </div>
  );
}

function ProjectDomainRadios({
  name,
  value,
  onChange,
  options,
}: {
  name: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
}) {
  return (
    <div className="project-enquiry-radios">
      {options.map((option) => {
        const selected = value === option.value;
        return (
          <label
            key={option.value}
            className={`project-enquiry-radio${selected ? " project-enquiry-radio--selected" : ""}`}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={selected}
              onChange={() => onChange(option.value)}
            />
            <span className="project-enquiry-radio-label">{option.label}</span>
          </label>
        );
      })}
    </div>
  );
}