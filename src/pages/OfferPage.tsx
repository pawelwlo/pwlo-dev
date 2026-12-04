import { useCallback, useMemo, useState, type FormEvent } from "react";
import { ArrowLeft } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

import { OfferExperience } from "@/components/offers/OfferExperience";
import type { OfferEnquirePayload } from "@/components/offers/projectConfig";
import type { ProjectEnquiryFormValues } from "@/components/offers/ProjectEnquiryForm";
import { ContactWindow } from "@/components/portfolio/UtilityWindows";
import type { OfferCategoryId } from "@/data/offers";
import { getOfferCopy } from "@/i18n/offersCopy";
import { copyByLocale, type Locale } from "@/i18n/translations";
import {
  buildProjectEnquiryMessage,
  buildProjectEnquiryProjectType,
  configSnapshotFromPayload,
} from "@/lib/projectConfigurator";
import {
  getLocaleFromPath,
  getLocalePath,
  getOfferPagePath,
  parseOfferCategoryFromPath,
} from "@/lib/localeRouting";
import { trackContactFormError, trackContactFormSubmit } from "@/lib/analytics";
import { submitLead } from "@/lib/leadsApi";
import "@/styles/offers.css";
import "@/styles/tokens.css";
import "@/styles/background.css";

type ContactDefaults = {
  projectType?: string;
  message?: string;
};

export default function OfferPage() {
  const location = useLocation();
  const locale = getLocaleFromPath(location.pathname) as Locale;
  const copy = copyByLocale[locale];
  const categoryId = useMemo(
    () => parseOfferCategoryFromPath(location.pathname) ?? "specialists",
    [location.pathname],
  );
  const [contactOpen, setContactOpen] = useState(false);
  const [contactMode, setContactMode] = useState<"standard" | "project">("standard");
  const [projectConfig, setProjectConfig] = useState<OfferEnquirePayload | null>(null);
  const [projectEnquiryDraft, setProjectEnquiryDraft] = useState<Partial<ProjectEnquiryFormValues> | null>(
    null,
  );
  const [contactDefaults, setContactDefaults] = useState<ContactDefaults | null>(null);
  const [contactFormKey, setContactFormKey] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [statusTone, setStatusTone] = useState<"success" | "error" | null>(null);

  const homePath = getLocalePath(locale).replace(/\/$/, "") || "/";

  const handleEnquire = useCallback((payload: OfferEnquirePayload) => {
    setProjectConfig(payload);
    setContactMode("project");
    setContactDefaults(null);
    setContactFormKey((value) => value + 1);
    setContactOpen(true);
    setStatusMessage(null);
    setStatusTone(null);
  }, []);

  const handleEditConfiguration = useCallback(() => {
    setContactOpen(false);
    document.querySelector(".offer-experience")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const handleProjectSubmit = useCallback(
    async (values: ProjectEnquiryFormValues, meta: { website: string; startedAt: number }) => {
      if (!projectConfig) {
        return;
      }
      setProjectEnquiryDraft(values);
      setIsSubmitting(true);
      setStatusMessage(null);
      setStatusTone(null);

      const offerCopy = getOfferCopy(locale);
      const snapshot = configSnapshotFromPayload(
        projectConfig,
        offerCopy.categories[projectConfig.categoryId].label,
        locale,
      );
      const projectType = buildProjectEnquiryProjectType(snapshot, locale);
      const message = buildProjectEnquiryMessage(values, snapshot, locale);

      try {
        await submitLead({
          name: values.fullName,
          email: values.email,
          projectType,
          message,
          locale,
          pageOrigin: window.location.origin,
          website: meta.website,
          submissionDurationMs: Date.now() - meta.startedAt,
          projectConfig: {
            enquiryType: "project-configurator",
            customerCategory: offerCopy.categories[projectConfig.categoryId].label,
            selectedPackage: projectConfig.isCustomProject
              ? { id: "custom", name: projectConfig.packageName }
              : projectConfig.packageId
                ? {
                    id: projectConfig.packageId,
                    name: projectConfig.packageName,
                    minPrice: projectConfig.minPrice,
                    maxPrice: projectConfig.maxPrice,
                    currency: projectConfig.currency,
                  }
                : null,
            isCustomProject: projectConfig.isCustomProject,
            additionalModules:
              projectConfig.billableExtras?.map((extra) => ({
                id: extra.id,
                name: extra.name,
                quantity: extra.quantity,
                unitPrice: extra.unitPrice,
                lineTotal: extra.lineTotal,
                priceLabel: extra.priceLabel,
              })) ??
              projectConfig.moduleIds.map((id, index) => ({
                id,
                name: projectConfig.moduleNames[index] ?? id,
              })),
            estimateLabel: projectConfig.estimateLabel,
            estimateMin: projectConfig.estimateMin,
            estimateMax: projectConfig.estimateMax,
            existingWebsite:
              values.domainStatus === "existing"
                ? { domain: values.existingDomain, intent: values.projectIntent }
                : undefined,
            preferredDeadline: values.preferredDeadline || undefined,
            budgetRange: values.budgetRange || undefined,
            industry: values.industry || undefined,
            company: values.company || undefined,
            phone: values.phone || undefined,
          },
        });
        trackContactFormSubmit();
        setStatusTone("success");
        setStatusMessage(offerCopy.enquiry.successBody);
        setProjectEnquiryDraft(null);
        setProjectConfig(null);
        setContactMode("standard");
        setContactFormKey((value) => value + 1);
      } catch {
        trackContactFormError();
        setStatusTone("error");
        setStatusMessage(offerCopy.enquiry.errorBody);
      } finally {
        setIsSubmitting(false);
      }
    },
    [locale, projectConfig],
  );

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setIsSubmitting(true);
    setStatusMessage(null);
    setStatusTone(null);

    try {
      await submitLead({
        name: String(formData.get("name") ?? ""),
        email: String(formData.get("email") ?? ""),
        projectType: String(formData.get("projectType") ?? ""),
        message: String(formData.get("message") ?? ""),
        locale,
        pageOrigin: window.location.origin,
        website: String(formData.get("website") ?? ""),
        submissionDurationMs: Date.now() - Number(formData.get("startedAt") ?? Date.now()),
      });
      trackContactFormSubmit();
      setStatusTone("success");
      setStatusMessage(copy.contact.submitSuccess);
      form.reset();
    } catch {
      trackContactFormError();
      setStatusTone("error");
      setStatusMessage(copy.contact.submitError);
    } finally {
      setIsSubmitting(false);
    }
  };

  const otherCategory: OfferCategoryId =
    categoryId === "specialists" ? "local-business" : "specialists";

  return (
    <main className="offer-page">
      <Link className="offer-page-back" to={homePath}>
        <ArrowLeft size={16} aria-hidden />
        pwlo.dev
      </Link>
      <OfferExperience
        key={categoryId}
        locale={locale}
        initialCategoryId={categoryId}
        onEnquire={handleEnquire}
      />
      <p className="offer-experience-muted">
        <Link to={getOfferPagePath(locale, otherCategory)}>
          {getOfferCopy(locale).categories[otherCategory].label}
        </Link>
      </p>
      {contactOpen ? (
        <section className="offer-experience-section" aria-labelledby="offer-contact-heading">
          <h4 id="offer-contact-heading">{copy.contact.title}</h4>
          <ContactWindow
            key={contactFormKey}
            copy={copy}
            locale={locale}
            mode={contactMode}
            projectConfig={projectConfig}
            projectDraft={projectEnquiryDraft}
            onEditConfiguration={handleEditConfiguration}
            onSubmitProject={handleProjectSubmit}
            defaults={contactDefaults ?? undefined}
            onSubmit={handleContactSubmit}
            isSubmitting={isSubmitting}
            statusMessage={statusMessage}
            statusTone={statusTone}
          />
        </section>
      ) : null}
    </main>
  );
}