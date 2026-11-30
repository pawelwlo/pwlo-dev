import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import {
  ArrowLeft,
  CalendarDays,
  FolderKanban,
  Gauge,
  CircleHelp,
  Languages,
  Mail,
  BadgePercent,
  UserRound,
  type LucideIcon,
} from "lucide-react";

import { BootSequence } from "@/components/BootSequence";
import { DesktopIcon } from "@/components/os/DesktopIcon";
import { Desktop } from "@/components/Desktop";
import { Hero } from "@/components/Hero";
import { ScrollAnimation, type ScrollAnimationHandle } from "@/components/ScrollAnimation";
import { NeonHero } from "@/components/portfolio/NeonHero";
import { OffersWindow, type OfferEnquirePayload } from "@/components/portfolio/OffersWindow";
import type { ProjectConfigPayload } from "@/components/offers/projectConfig";
import type { ProjectEnquiryFormValues } from "@/components/offers/ProjectEnquiryForm";
import { getOfferCopy } from "@/i18n/offersCopy";
import {
  buildProjectEnquiryMessage,
  buildProjectEnquiryProjectType,
  configSnapshotFromPayload,
} from "@/lib/projectConfigurator";
import { OsHomeLayout } from "@/components/portfolio/OsHomeLayout";
import { ProjectsWindow } from "@/components/portfolio/ProjectsWindow";
import {
  AboutWindow,
  ContactWindow,
  SpeedWindow,
  TechStackWindow,
} from "@/components/portfolio/UtilityWindows";
import { desktopIcons, type WindowId } from "@/data/portfolioData";
import { copyByLocale, localeOptions, type Locale } from "@/i18n/translations";
import { getLocalePath } from "@/lib/localeRouting";
import { persistLocalePreference } from "@/lib/geoLocale";
import {
  clearLocaleBootSession,
  hasPendingLocaleBoot,
  localeBootMessageStorageKey,
  markLocaleBootPending,
} from "@/lib/localeBoot";
import { submitLead } from "@/lib/leadsApi";
import { useDesktopStore } from "@/store/desktopStore";

const iconMap: Record<WindowId, LucideIcon> = {
  projects: FolderKanban,
  about: UserRound,
  tech: CircleHelp,
  contact: Mail,
  speed: Gauge,
  offers: BadgePercent,
};

const compactLayoutBreakpoint = 1280;

function getIsCompactLayout() {
  if (typeof window === "undefined") {
    return false;
  }

  if (typeof window.matchMedia === "function") {
    return window.matchMedia(`(max-width: ${compactLayoutBreakpoint}px)`).matches;
  }

  return window.innerWidth <= compactLayoutBreakpoint;
}
const isSupabaseConfigured = Boolean(
  import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY,
);
const desktopPrivacyConsentStorageKey = "pwlo-desktop-privacy-consent";

type ContactStatus = {
  tone: "success" | "error";
  message: string;
} | null;

export default function Home() {
  const {
    locale,
    setLocale,
    setTheme,
    openWindows,
    activeWindow,
    selectedProjectId,
    openWindow,
    closeWindow,
    selectProject,
  } = useDesktopStore();
  const copy = copyByLocale[locale];
  const [isSubmittingInquiry, setIsSubmittingInquiry] = useState(false);
  const [contactStatus, setContactStatus] = useState<ContactStatus>(null);
  const [contactFormDefaults, setContactFormDefaults] = useState<{
    projectType?: string;
    message?: string;
  } | null>(null);
  const [contactFormKey, setContactFormKey] = useState(0);
  const [contactMode, setContactMode] = useState<"standard" | "project">("standard");
  const [projectConfig, setProjectConfig] = useState<ProjectConfigPayload | null>(null);
  const [projectEnquiryDraft, setProjectEnquiryDraft] = useState<Partial<ProjectEnquiryFormValues> | null>(
    null,
  );
  const [localTime, setLocalTime] = useState(() =>
    new Intl.DateTimeFormat("en", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date()),
  );
  const [isCompactLayout, setIsCompactLayout] = useState(getIsCompactLayout);
  const [desktopLockscreenState, setDesktopLockscreenState] = useState<"booting" | "locked" | "unlocking" | "unlocked">(() => {
    if (typeof window === "undefined") {
      return "booting";
    }

    try {
      if (hasPendingLocaleBoot()) {
        return "booting";
      }
      return window.localStorage.getItem(desktopPrivacyConsentStorageKey) === "true" ? "unlocked" : "locked";
    } catch {
      return "unlocked";
    }
  });
  const [bootMessage, setBootMessage] = useState<string>(() => {
    if (typeof window === "undefined") {
      return copy.bootMessages.system;
    }
    try {
      return window.sessionStorage.getItem(localeBootMessageStorageKey) || copy.bootMessages.system;
    } catch {
      return copy.bootMessages.system;
    }
  });
  const [isBootExiting, setIsBootExiting] = useState(false);
  const [isDesktopPrivacyInfoExpanded, setIsDesktopPrivacyInfoExpanded] = useState(false);
  const [isLocaleMenuOpen, setIsLocaleMenuOpen] = useState(false);
  const portfolioShellRef = useRef<HTMLElement | null>(null);
  const scrollAnimationRef = useRef<ScrollAnimationHandle | null>(null);
  const localeMenuRef = useRef<HTMLDivElement | null>(null);
  const desktopSurfaceRef = useRef<HTMLDivElement | null>(null);
  const desktopUnlockTimerRef = useRef<number | null>(null);
  const appTransitionTimerRef = useRef<number | null>(null);
  const appStackRef = useRef<WindowId[]>([]);
  const [appTransitionState, setAppTransitionState] = useState<"idle" | "opening" | "closing">("idle");

  const handleLocaleChange = useCallback(
    (nextLocale: Locale) => {
      if (nextLocale === locale) {
        return;
      }

      const nextPath = getLocalePath(nextLocale);
      const nextCopy = copyByLocale[nextLocale];
      let bootMsg = nextCopy.bootMessages.system;
      if (nextLocale === "en") bootMsg = nextCopy.bootMessages.langEn;
      if (nextLocale === "pl") bootMsg = nextCopy.bootMessages.langPl;
      if (nextLocale === "de") bootMsg = nextCopy.bootMessages.langDe;

      markLocaleBootPending(bootMsg);
      persistLocalePreference(nextLocale);
      window.location.assign(nextPath);
    },
    [locale],
  );

  // BootSequence controls the booting -> unlocked transition.

  const completeDesktopBootSequence = useCallback(() => {
    clearLocaleBootSession();
    setIsBootExiting(false);
    setDesktopLockscreenState("unlocked");
  }, []);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (!isLocaleMenuOpen) {
        return;
      }

      if (event.target instanceof Node && localeMenuRef.current && !localeMenuRef.current.contains(event.target)) {
        setIsLocaleMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsLocaleMenuOpen(false);
      }
    };

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isLocaleMenuOpen]);

  useEffect(() => {
    setTheme("dark");
    document.documentElement.dataset.theme = "dark";
    window.localStorage.setItem("pwlo-theme", "dark");
  }, [setTheme]);

  useEffect(() => {
    persistLocalePreference(locale);
    document.documentElement.lang = locale;
  }, [locale]);

  const now = new Date();
  const desktopDate = new Intl.DateTimeFormat(locale, {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(now);
  const desktopDateDay = new Intl.DateTimeFormat(locale, { day: "numeric" }).format(now);
  const desktopDateLabel = new Intl.DateTimeFormat(locale, {
    weekday: "short",
    month: "short",
  }).format(now);
  const isDesktopLockscreenVisible = desktopLockscreenState !== "unlocked";

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat(locale, {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    let isMounted = true;

    const updateTime = () => {
      if (!isMounted) {
        return;
      }

      setLocalTime(formatter.format(new Date()));
    };

    updateTime();

    const intervalId = window.setInterval(updateTime, 1000);

    return () => {
      isMounted = false;
      window.clearInterval(intervalId);
    };
  }, [locale]);

  useEffect(
    () => () => {
      if (desktopUnlockTimerRef.current) {
        window.clearTimeout(desktopUnlockTimerRef.current);
      }
    },
    [],
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(`(max-width: ${compactLayoutBreakpoint}px)`);
    const updateLayoutMode = () => {
      setIsCompactLayout(mediaQuery.matches);
    };

    updateLayoutMode();

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", updateLayoutMode);
      return () => mediaQuery.removeEventListener("change", updateLayoutMode);
    }

    mediaQuery.addListener(updateLayoutMode);
    return () => mediaQuery.removeListener(updateLayoutMode);
  }, []);

  const beginAppTransition = useCallback((mode: "opening" | "closing" = "opening") => {
    if (appTransitionTimerRef.current) {
      window.clearTimeout(appTransitionTimerRef.current);
    }

    setAppTransitionState(mode);
    appTransitionTimerRef.current = window.setTimeout(() => {
      setAppTransitionState("idle");
    }, mode === "closing" ? 240 : 280);
  }, []);

  const resetStandardContact = useCallback(() => {
    setContactMode("standard");
    setProjectConfig(null);
    setProjectEnquiryDraft(null);
    setContactFormDefaults(null);
    setContactStatus(null);
    setContactFormKey((value) => value + 1);
  }, []);

  /** Open from home icons: reset stack to a single app. */
  const openFromIcon = useCallback((windowId: WindowId) => {
    if (windowId === "contact") {
      resetStandardContact();
    }

    appStackRef.current = [windowId];

    openWindows.forEach((openId) => {
      if (openId !== windowId) {
        closeWindow(openId);
      }
    });

    openWindow(windowId);
    beginAppTransition("opening");
  }, [beginAppTransition, closeWindow, openWindow, openWindows, resetStandardContact]);

  /** In-app navigation (e.g. Offers → Contact): push onto the stack. */
  const pushDesktopApp = useCallback((windowId: WindowId) => {
    const nextStack = appStackRef.current.filter((id) => id !== windowId);
    nextStack.push(windowId);
    appStackRef.current = nextStack;
    openWindow(windowId);
    beginAppTransition("opening");
  }, [beginAppTransition, openWindow]);

  const handleContactSubmit = useCallback(async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isSupabaseConfigured) {
      setContactStatus({
        tone: "error",
        message: copy.contact.missingConfig,
      });
      return;
    }

    if (isSubmittingInquiry) {
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(event.currentTarget);
    const projectType = String(formData.get("projectType") ?? "");
    const submissionDurationMs = Math.max(0, Date.now() - Number(formData.get("startedAt") ?? Date.now()));
    setIsSubmittingInquiry(true);
    setContactStatus(null);

    try {
      await submitLead({
        name: String(formData.get("name") ?? ""),
        email: String(formData.get("email") ?? ""),
        projectType,
        message: String(formData.get("message") ?? ""),
        locale,
        pageOrigin: window.location.href,
        website: String(formData.get("website") ?? ""),
        submissionDurationMs,
      });
    } catch (error) {
      console.error("Failed to submit lead", error);
      setContactStatus({
        tone: "error",
        message: error instanceof Error ? error.message : copy.contact.submitError,
      });
      setIsSubmittingInquiry(false);
      return;
    }

    form.reset();
    setContactStatus({
      tone: "success",
      message: copy.contact.submitSuccess,
    });
    setIsSubmittingInquiry(false);
  }, [copy.contact.missingConfig, copy.contact.submitError, copy.contact.submitSuccess, isSubmittingInquiry, locale]);

  const handleOfferEnquire = useCallback(
    (payload: OfferEnquirePayload) => {
      setProjectConfig(payload);
      setContactMode("project");
      setContactFormDefaults(null);
      setContactStatus(null);
      pushDesktopApp("contact");
    },
    [pushDesktopApp],
  );

  const handleEditConfiguration = useCallback(() => {
    closeWindow("contact");
    appStackRef.current = appStackRef.current.filter((id) => id !== "contact");
    if (appStackRef.current[appStackRef.current.length - 1] !== "offers") {
      pushDesktopApp("offers");
      return;
    }
    openWindow("offers");
    beginAppTransition("opening");
  }, [beginAppTransition, closeWindow, openWindow, pushDesktopApp]);

  const handleProjectEnquirySubmit = useCallback(
    async (values: ProjectEnquiryFormValues, meta: { website: string; startedAt: number }) => {
      if (!isSupabaseConfigured || !projectConfig) {
        setContactStatus({
          tone: "error",
          message: copy.contact.missingConfig,
        });
        return;
      }

      if (isSubmittingInquiry) {
        return;
      }

      setProjectEnquiryDraft(values);
      setIsSubmittingInquiry(true);
      setContactStatus(null);

      const offerCopy = getOfferCopy(locale);
      const snapshot = configSnapshotFromPayload(
        projectConfig,
        offerCopy.categories[projectConfig.categoryId].label,
        locale,
      );
      const projectType = buildProjectEnquiryProjectType(snapshot, locale);
      const message = buildProjectEnquiryMessage(values, snapshot, locale);
      const submissionDurationMs = Math.max(0, Date.now() - meta.startedAt);

      try {
        await submitLead({
          name: values.fullName,
          email: values.email,
          projectType,
          message,
          locale,
          pageOrigin: window.location.href,
          website: meta.website,
          submissionDurationMs,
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
                ? {
                    domain: values.existingDomain,
                    intent: values.projectIntent,
                  }
                : undefined,
            preferredDeadline: values.preferredDeadline || undefined,
            budgetRange: values.budgetRange || undefined,
            industry: values.industry || undefined,
            company: values.company || undefined,
            phone: values.phone || undefined,
          },
        });
      } catch (error) {
        console.error("Failed to submit project enquiry", error);
        setContactStatus({
          tone: "error",
          message: error instanceof Error ? error.message : offerCopy.enquiry.errorBody,
        });
        setIsSubmittingInquiry(false);
        return;
      }

      setContactStatus({
        tone: "success",
        message: offerCopy.enquiry.successBody,
      });
      setProjectEnquiryDraft(null);
      setProjectConfig(null);
      setContactMode("standard");
      setContactFormKey((value) => value + 1);
      setIsSubmittingInquiry(false);
    },
    [
      copy.contact.missingConfig,
      isSubmittingInquiry,
      locale,
      projectConfig,
    ],
  );

  const closeDesktopApp = useCallback(() => {
    if (!activeWindow) {
      return;
    }

    const stack = appStackRef.current;
    const previousId = stack.length > 1 ? stack[stack.length - 2] : null;

    // One level back when nested (Offers → Contact → Back → Offers).
    if (previousId) {
      const closingId = activeWindow;
      appStackRef.current = stack.slice(0, -1);
      closeWindow(closingId);
      openWindow(previousId);
      beginAppTransition("opening");
      return;
    }

    if (appTransitionTimerRef.current) {
      window.clearTimeout(appTransitionTimerRef.current);
    }

    const closingId = activeWindow;
    setAppTransitionState("closing");
    appTransitionTimerRef.current = window.setTimeout(() => {
      appStackRef.current = [];
      closeWindow(closingId);
      useDesktopStore.getState().openWindows.forEach((id) => closeWindow(id));
      setAppTransitionState("idle");
    }, 240);
  }, [activeWindow, beginAppTransition, closeWindow, openWindow]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && activeWindow) {
        closeDesktopApp();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeWindow, closeDesktopApp]);

  useEffect(
    () => () => {
      if (appTransitionTimerRef.current) {
        window.clearTimeout(appTransitionTimerRef.current);
      }
    },
    [],
  );

  const windowContent = useMemo<Record<WindowId, JSX.Element>>(
    () => ({
      projects: (
        <ProjectsWindow
          locale={locale}
          copy={copy.projects}
          onSelectProject={(projectId) => {
            selectProject(projectId);
            openFromIcon("projects");
          }}
        />
      ),
      about: <AboutWindow locale={locale} copy={copy} />,
      tech: <TechStackWindow locale={locale} copy={copy} />,
      contact: (
        <ContactWindow
          key={contactFormKey}
          copy={copy}
          locale={locale}
          mode={contactMode}
          projectConfig={projectConfig}
          projectDraft={projectEnquiryDraft}
          onEditConfiguration={handleEditConfiguration}
          onSubmitProject={handleProjectEnquirySubmit}
          defaults={contactFormDefaults ?? undefined}
          onSubmit={handleContactSubmit}
          isSubmitting={isSubmittingInquiry}
          statusMessage={contactStatus?.message ?? null}
          statusTone={contactStatus?.tone ?? null}
        />
      ),
      speed: <SpeedWindow locale={locale} copy={copy} />,
      offers: (
        <OffersWindow locale={locale} onEnquire={handleOfferEnquire} />
      ),
    }),
  [
    contactFormDefaults,
    contactFormKey,
    contactStatus?.message,
    contactStatus?.tone,
    copy,
    handleContactSubmit,
    contactMode,
    handleEditConfiguration,
    handleOfferEnquire,
    handleProjectEnquirySubmit,
    isSubmittingInquiry,
    locale,
    projectConfig,
    projectEnquiryDraft,
    openFromIcon,
    selectProject,
    selectedProjectId,
  ],
  );

  const acceptDesktopPrivacyNotice = () => {
    try {
      window.localStorage.setItem(desktopPrivacyConsentStorageKey, "true");
    } catch {
      // Ignore storage write errors and continue unlocking the workspace.
    }

    if (desktopUnlockTimerRef.current) {
      window.clearTimeout(desktopUnlockTimerRef.current);
    }

    setDesktopLockscreenState("unlocking");
    desktopUnlockTimerRef.current = window.setTimeout(() => {
      setDesktopLockscreenState("booting");
    }, 320);
  };

  useEffect(() => {
    if (isCompactLayout || desktopLockscreenState !== "unlocked") {
      return;
    }

    const revealDesktop = () => {
      scrollAnimationRef.current?.revealDesktop();
    };

    const frameId = window.requestAnimationFrame(revealDesktop);
    const timeoutId = window.setTimeout(revealDesktop, 120);
    const fallbackId = window.setTimeout(revealDesktop, 900);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(timeoutId);
      window.clearTimeout(fallbackId);
    };
  }, [desktopLockscreenState, isCompactLayout]);

  if (isCompactLayout) {
    return (
      <OsHomeLayout
        locale={locale}
        copy={copy}
        localTime={localTime}
        selectedProjectId={selectedProjectId}
        onSelectProject={selectProject}
        onSubmitContact={handleContactSubmit}
        isSubmittingInquiry={isSubmittingInquiry}
        contactStatusMessage={contactStatus?.message ?? null}
        contactStatusTone={contactStatus?.tone ?? null}
        onChangeLocale={handleLocaleChange}
        onOfferEnquire={handleOfferEnquire}
        onOpenContactFromHome={resetStandardContact}
        contactFormDefaults={contactFormDefaults}
        contactFormKey={contactFormKey}
        contactMode={contactMode}
        projectConfig={projectConfig}
        projectEnquiryDraft={projectEnquiryDraft}
        onEditConfiguration={handleEditConfiguration}
        onSubmitProjectEnquiry={handleProjectEnquirySubmit}
      />
    );
  }

  return (
    <main
      ref={portfolioShellRef}
      className={`portfolio-shell${isDesktopLockscreenVisible ? " portfolio-shell-locked" : ""}${desktopLockscreenState === "booting" ? " portfolio-shell-booting" : ""}${isBootExiting ? " portfolio-shell-boot-exit" : ""}`}
      onMouseMove={(event) => {
        const viewportWidth = window.innerWidth || 1;
        const viewportHeight = window.innerHeight || 1;

        portfolioShellRef.current?.style.setProperty(
          "--desktop-lockscreen-offset-x",
          `${((event.clientX / viewportWidth) - 0.5) * 6}px`,
        );
        portfolioShellRef.current?.style.setProperty(
          "--desktop-lockscreen-offset-y",
          `${((event.clientY / viewportHeight) - 0.5) * 6}px`,
        );
      }}
      onMouseLeave={() => {
        portfolioShellRef.current?.style.setProperty("--desktop-lockscreen-offset-x", "0px");
        portfolioShellRef.current?.style.setProperty("--desktop-lockscreen-offset-y", "0px");
      }}
    >
      <div className="desktop-wallpaper" aria-hidden="true">
        <div className="desktop-wallpaper-layer desktop-wallpaper-layer-base" />
        <div className="desktop-wallpaper-layer desktop-wallpaper-layer-warm" />
        <div className="desktop-wallpaper-layer desktop-wallpaper-layer-pink" />
        <div className="desktop-wallpaper-noise" />
        <div className="desktop-wallpaper-content-tint" />
      </div>
      <div className="shell-noise" aria-hidden="true" />
      <div className="shell-grid" aria-hidden="true" />

      {desktopLockscreenState === "booting" && (
        <BootSequence
          message={bootMessage}
          onExitStart={() => setIsBootExiting(true)}
          onComplete={completeDesktopBootSequence}
        />
      )}

      {isDesktopLockscreenVisible && desktopLockscreenState !== "booting" ? (
        <section
          className={`desktop-lockscreen${desktopLockscreenState === "unlocking" ? " desktop-lockscreen-unlocking" : ""}`}
          aria-label={copy.osLayout.lockscreen.title}
        >
          <div className="desktop-lockscreen-clock" aria-live="polite">
            <div className="desktop-lockscreen-time">{localTime}</div>
            <div className="desktop-lockscreen-date">{desktopDate}</div>
            <div className="desktop-lockscreen-welcome">
              {copy.osLayout.lockscreen.welcome.split('\n\n').map((line, i, arr) => (
                <div key={i} className={i === arr.length - 1 ? "desktop-lockscreen-credit" : "desktop-lockscreen-welcome-line"}>
                  {line}
                </div>
              ))}
            </div>
          </div>

          <section className="desktop-lockscreen-panel" aria-label={copy.osLayout.lockscreen.title}>
            <div className="desktop-lockscreen-panel-body">
              <div className="desktop-lockscreen-panel-copy">
                <h2>{copy.osLayout.lockscreen.title}</h2>
                <p>{copy.osLayout.lockscreen.message}</p>
                {isDesktopPrivacyInfoExpanded ? (
                  <p className="desktop-lockscreen-detail">{copy.osLayout.lockscreen.infoDetail}</p>
                ) : null}
              </div>

              <div className="desktop-lockscreen-actions">
                <button
                  className="desktop-lockscreen-button desktop-lockscreen-button-primary"
                  type="button"
                  onClick={acceptDesktopPrivacyNotice}
                >
                  {copy.osLayout.lockscreen.accept}
                </button>
                <button
                  className="desktop-lockscreen-button desktop-lockscreen-button-secondary"
                  type="button"
                  onClick={() => setIsDesktopPrivacyInfoExpanded((current) => !current)}
                >
                  {copy.osLayout.lockscreen.moreInfo}
                </button>
              </div>
            </div>
          </section>
        </section>
      ) : null}

      <div className="system-menu-bar" aria-label="macOS style menu bar">
        <div className="system-menu-bar-section system-menu-bar-left">
          <span className="system-status-item system-status-app system-status-brand" aria-label="pwlo.dev">
            <span className="system-status-brand-name">pwlo</span><span className="system-status-brand-tld">.dev</span>
            <span className="system-status-brand-icon" aria-hidden="true">&lt;/&gt;</span>
          </span>
        </div>
        <div className="system-menu-bar-section system-menu-bar-center" aria-hidden="true" />

        <div className="system-menu-bar-section system-menu-bar-right">
          <div className="system-menu-bar-controls">
            <div
              ref={localeMenuRef}
              className={`system-menu-bar-locale${isLocaleMenuOpen ? " system-menu-bar-locale-open" : ""}`}
            >
              <button
                className="system-status-item system-status-control"
                type="button"
                onClick={() => setIsLocaleMenuOpen((current) => !current)}
                aria-expanded={isLocaleMenuOpen}
                aria-controls="system-menu-bar-locale-menu"
                aria-label={copy.localeLabel}
                title={copy.localeLabel}
              >
                <Languages size={16} aria-hidden="true" />
              </button>
              {isLocaleMenuOpen ? (
                <div
                  className="system-menu-bar-locale-menu"
                  role="menu"
                  id="system-menu-bar-locale-menu"
                  aria-label={copy.localeLabel}
                >
                  {localeOptions.map((option) => (
                    <button
                      key={option.value}
                      className={`system-menu-bar-locale-menu-button${locale === option.value ? " system-menu-bar-locale-menu-button-active" : ""}`}
                      type="button"
                      onClick={() => {
                        setIsLocaleMenuOpen(false);
                        handleLocaleChange(option.value);
                      }}
                      role="menuitemradio"
                      aria-checked={locale === option.value}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
          <div className="system-status-date" aria-label={desktopDate}>
            <span className="system-status-date-icon" aria-hidden="true">
              <CalendarDays size={16} />
            </span>
            <span className="system-status-date-copy">
              <strong>{desktopDateDay}</strong>
              <span>{desktopDateLabel}</span>
            </span>
          </div>
        </div>
      </div>

      <ScrollAnimation
        ref={scrollAnimationRef}
        workspaceUnlocked={desktopLockscreenState === "unlocked"}
        hero={<Hero time={localTime} date={desktopDate} welcome={copy.osLayout.lockscreen.welcome} />}
        desktop={
          <Desktop surfaceRef={desktopSurfaceRef}>
            {desktopLockscreenState === "unlocked" ? (
              <NeonHero
                variant="desktop"
                brandSubtitle={copy.neonHero.brandSubtitle}
                appsAriaLabel={copy.osLayout.tabletTitle}
                apps={desktopIcons.map((item) => {
                  const Icon = iconMap[item.id];
                  const iconCopy = copy.desktopIcons[item.id];
                  return (
                    <DesktopIcon
                      key={item.id}
                      variant="home"
                      icon={Icon}
                      label={iconCopy.label}
                      subtitle={iconCopy.subtitle}
                      stat={item.stat}
                      isActive={activeWindow === item.id}
                      onOpen={() => openFromIcon(item.id)}
                    />
                  );
                })}
              />
            ) : null}
          </Desktop>
        }
      />

      {desktopLockscreenState === "unlocked" && activeWindow ? (
        <div
          className={`os-app-overlay portfolio-app-overlay${
            appTransitionState === "opening"
              ? " os-app-overlay-opening"
              : appTransitionState === "closing"
                ? " os-app-overlay-closing"
                : ""
          }`}
          aria-label={copy.windowTitles[activeWindow]}
        >
          <section
            className={`os-app-shell${
              appTransitionState === "opening"
                ? " os-app-shell-opening"
                : appTransitionState === "closing"
                  ? " os-app-shell-closing"
                  : ""
            }`}
          >
            <header className="os-app-nav">
              <button className="os-back" type="button" onClick={closeDesktopApp}>
                <ArrowLeft size={18} />
                <span>{copy.osLayout.back}</span>
              </button>
              <div className="os-app-nav-title">{copy.windowTitles[activeWindow]}</div>
              <span className="os-app-nav-spacer" aria-hidden="true" />
            </header>
            <div className="os-app-body">{windowContent[activeWindow]}</div>
          </section>
        </div>
      ) : null}

      <footer className="site-footer">
        <span>© 2026 Pawel Wlodarczyk</span>
        <span>{copy.footer.builtWith}</span>
        <span>pwlo.dev</span>
      </footer>
    </main>
  );
}
