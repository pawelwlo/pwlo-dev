import {
  AppWindow,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  FolderKanban,
  Gauge,
  Globe,
  CircleHelp,
  Languages,
  Mail,
  BadgePercent,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, type ComponentType, type FormEvent } from "react";

import { BootSequence } from "@/components/BootSequence";
import { NeonHero } from "@/components/portfolio/NeonHero";
import { OffersWindow, type OfferEnquirePayload } from "@/components/portfolio/OffersWindow";
import type { ProjectConfigPayload } from "@/components/offers/projectConfig";
import type { ProjectEnquiryFormValues } from "@/components/offers/ProjectEnquiryForm";
import { ProjectsWindow } from "@/components/portfolio/ProjectsWindow";
import {
  AboutWindow,
  ContactWindow,
  SpeedTestForm,
  TechStackWindow,
} from "@/components/portfolio/UtilityWindows";
import { TechIcon } from "@/components/portfolio/TechIcons";
import { MobileBackground } from "@/components/MobileBackground";
import { MobileAppIcon } from "@/components/MobileIcons";
import { projects } from "@/data/portfolioData";
import { getProjectTranslation, localeOptions, type Copy, type Locale } from "@/i18n/translations";
import {
  clearLocaleBootSession,
  hasPendingLocaleBoot,
  localeBootMessageStorageKey,
} from "@/lib/localeBoot";

type OsAppId =
  | "home"
  | "projects"
  | "openSource"
  | "seo"
  | "contact"
  | "tech"
  | "about"
  | "offers"
  | "settings";

type OsHomeLayoutProps = {
  locale: Locale;
  copy: Copy;
  localTime: string;
  selectedProjectId: string;
  onSelectProject: (projectId: string) => void;
  onSubmitContact: (event: FormEvent<HTMLFormElement>) => void;
  isSubmittingInquiry: boolean;
  contactStatusMessage: string | null;
  contactStatusTone: "success" | "error" | null;
  onChangeLocale: (locale: Locale) => void;
  onOfferEnquire: (payload: OfferEnquirePayload) => void;
  /** Reset to standard contact when opened from the home grid (not from offers). */
  onOpenContactFromHome?: () => void;
  contactFormDefaults: { projectType?: string; message?: string } | null;
  contactFormKey: number;
  contactMode: "standard" | "project";
  projectConfig: ProjectConfigPayload | null;
  projectEnquiryDraft: Partial<ProjectEnquiryFormValues> | null;
  onEditConfiguration: () => void;
  onSubmitProjectEnquiry: (
    values: ProjectEnquiryFormValues,
    meta: { website: string; startedAt: number },
  ) => void | Promise<void>;
};

type OsIconConfig = {
  id: Exclude<OsAppId, "home">;
  label: string;
  icon: ComponentType<{ size?: number | string }>;
  tintClass: string;
};

const privacyConsentStorageKey = "pwlo-privacy-accepted-v2";

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export function OsHomeLayout({
  locale,
  copy,
  localTime,
  selectedProjectId,
  onSelectProject,
  onSubmitContact,
  isSubmittingInquiry,
  contactStatusMessage,
  contactStatusTone,
  onChangeLocale,
  onOfferEnquire,
  onOpenContactFromHome,
  contactFormDefaults,
  contactFormKey,
  contactMode,
  projectConfig,
  projectEnquiryDraft,
  onEditConfiguration,
  onSubmitProjectEnquiry,
}: OsHomeLayoutProps) {
  const [activeApp, setActiveApp] = useState<OsAppId>("home");
  const [appTransitionState, setAppTransitionState] = useState<"idle" | "opening" | "closing">("idle");
  const [projectView, setProjectView] = useState<"grid" | "detail">("grid");
  const [openSourceView, setOpenSourceView] = useState<"list" | "detail">("list");
  const [selectedOpenSource, setSelectedOpenSource] = useState<any>(null);
  const transitionTimerRef = useRef<number | null>(null);
  const unlockTimerRef = useRef<number | null>(null);
  const appStackRef = useRef<OsAppId[]>([]);
  const [lockscreenState, setLockscreenState] = useState<"locked" | "unlocking" | "booting" | "unlocked">(() => {
    if (typeof window === "undefined") {
      return "locked";
    }

    try {
      if (hasPendingLocaleBoot()) {
        return "booting";
      }
      return window.localStorage.getItem(privacyConsentStorageKey) === "true" ? "unlocked" : "locked";
    } catch {
      return "locked";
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
  const [isPrivacyInfoExpanded, setIsPrivacyInfoExpanded] = useState(false);
  const [isTablet, setIsTablet] = useState(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return false;
    }

    return window.matchMedia("(min-width: 768px)").matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const updateTabletMode = () => {
      setIsTablet(mediaQuery.matches);
    };

    updateTabletMode();

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", updateTabletMode);
      return () => mediaQuery.removeEventListener("change", updateTabletMode);
    }

    mediaQuery.addListener(updateTabletMode);
    return () => mediaQuery.removeListener(updateTabletMode);
  }, []);
  const homeTitle = isTablet ? copy.osLayout.tabletTitle : copy.osLayout.mobileTitle;
  const isLockscreenVisible = lockscreenState !== "unlocked";

  const completeMobileBootSequence = useCallback(() => {
    clearLocaleBootSession();
    setIsBootExiting(false);
    setLockscreenState("unlocked");
  }, []);

  const selectedProject = useMemo(
    () => projects.find((project) => project.id === selectedProjectId) ?? projects[0],
    [selectedProjectId],
  );
  const lockscreenNow = new Date();
  const lockscreenDate = new Intl.DateTimeFormat(locale, {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(lockscreenNow);

  const icons: OsIconConfig[] = [
    {
      id: "projects",
      label: copy.osLayout.apps.projects,
      icon: FolderKanban,
      tintClass: "os-icon-tint-blue",
    },
    {
      id: "openSource",
      label: copy.osLayout.apps.openSource,
      icon: Globe,
      tintClass: "os-icon-tint-indigo",
    },
    {
      id: "seo",
      label: copy.osLayout.apps.seo,
      icon: Gauge,
      tintClass: "os-icon-tint-green",
    },
    {
      id: "contact",
      label: copy.osLayout.apps.contact,
      icon: Mail,
      tintClass: "os-icon-tint-amber",
    },
    {
      id: "tech",
      label: copy.osLayout.apps.tech,
      icon: CircleHelp,
      tintClass: "os-icon-tint-violet",
    },
    {
      id: "about",
      label: copy.osLayout.apps.about,
      icon: UserRound,
      tintClass: "os-icon-tint-gray",
    },
    {
      id: "offers",
      label: copy.osLayout.apps.offers,
      icon: BadgePercent,
      tintClass: "os-icon-tint-green",
    },
    {
      id: "settings",
      label: copy.localeLabel,
      icon: Languages,
      tintClass: "os-icon-tint-gray",
    },
  ];

  const topbarIcons: OsIconConfig[] = [
    icons.find((item) => item.id === "settings")!,
  ];

  const homeDesktopIcons: OsIconConfig[] = [
    icons.find((item) => item.id === "projects")!,
    icons.find((item) => item.id === "about")!,
    icons.find((item) => item.id === "tech")!,
    icons.find((item) => item.id === "contact")!,
    icons.find((item) => item.id === "seo")!,
    icons.find((item) => item.id === "offers")!,
  ];

  const openSourceCards = useMemo(
    () =>
      copy.techStack.columns.map((column, index) => {
        const iconConfig = [
          { icon: AppWindow, tintClass: "os-icon-tint-blue" },
          { icon: Sparkles, tintClass: "os-icon-tint-violet" },
          { icon: Gauge, tintClass: "os-icon-tint-green" },
          { icon: ShieldCheck, tintClass: "os-icon-tint-gray" },
        ][index % 4];

        return {
          ...column,
          description: column.items.slice(0, 2).map(item => item.name).join(" • "),
          icon: iconConfig.icon,
          tintClass: iconConfig.tintClass,
        };
      }),
    [copy.techStack.columns],
  );

  useEffect(
    () => () => {
      if (transitionTimerRef.current) {
        window.clearTimeout(transitionTimerRef.current);
      }

      if (unlockTimerRef.current) {
        window.clearTimeout(unlockTimerRef.current);
      }
    },
    [],
  );

  const beginAppTransition = (mode: "opening" | "closing") => {
    if (transitionTimerRef.current) {
      window.clearTimeout(transitionTimerRef.current);
    }

    setAppTransitionState(mode);
    transitionTimerRef.current = window.setTimeout(() => {
      setAppTransitionState("idle");
    }, mode === "closing" ? 240 : 280);
  };

  /** Open from home / topbar: reset stack to a single app. */
  const openApp = (appId: OsAppId) => {
    if (appId === "contact") {
      onOpenContactFromHome?.();
    }

    appStackRef.current = [appId];
    setActiveApp(appId);
    setProjectView("grid");
    scrollToTop();
    beginAppTransition("opening");
  };

  /** In-app navigation (e.g. Offers → Contact): push onto the stack. */
  const pushApp = (appId: OsAppId) => {
    const nextStack = appStackRef.current.filter((id) => id !== appId);
    nextStack.push(appId);
    appStackRef.current = nextStack;
    setActiveApp(appId);
    setProjectView("grid");
    scrollToTop();
    beginAppTransition("opening");
  };

  const closeApp = () => {
    const stack = appStackRef.current;
    const previousId = stack.length > 1 ? stack[stack.length - 2] : null;

    // One level back when nested (Offers → Contact → Back → Offers).
    if (previousId) {
      appStackRef.current = stack.slice(0, -1);
      setActiveApp(previousId);
      setProjectView("grid");
      scrollToTop();
      beginAppTransition("opening");
      return;
    }

    if (transitionTimerRef.current) {
      window.clearTimeout(transitionTimerRef.current);
    }

    scrollToTop();
    setAppTransitionState("closing");
    transitionTimerRef.current = window.setTimeout(() => {
      appStackRef.current = [];
      setActiveApp("home");
      setProjectView("grid");
      setAppTransitionState("idle");
    }, 240);
  };

  const acceptPrivacyNotice = () => {
    if (unlockTimerRef.current) {
      window.clearTimeout(unlockTimerRef.current);
    }

    try {
      window.localStorage.setItem(privacyConsentStorageKey, "true");
    } catch {
      // Ignore storage errors and continue to unlock the UI.
    }

    setIsPrivacyInfoExpanded(false);
    setLockscreenState("unlocking");
    unlockTimerRef.current = window.setTimeout(() => {
      setLockscreenState("booting");
    }, 380);
  };

  const appShellClassName =
    appTransitionState === "closing"
      ? "os-app-shell os-app-shell-closing"
      : appTransitionState === "opening"
        ? "os-app-shell os-app-shell-opening"
        : "os-app-shell";

  const overlayClassName =
    appTransitionState === "closing"
      ? "os-app-overlay os-app-overlay-closing"
      : appTransitionState === "opening"
        ? "os-app-overlay os-app-overlay-opening"
        : "os-app-overlay";

  const navTitle = activeApp === "home" ? homeTitle : copy.osLayout.apps[activeApp as Exclude<OsAppId, "home">];
  const isHomeActive = activeApp === "home";

  return (
    <main
      className={`os-shell ${isLockscreenVisible ? "os-shell-locked" : ""}${lockscreenState === "booting" ? " os-shell-booting" : ""}${isBootExiting ? " os-shell-boot-exit" : ""}`}
      data-os-mode={activeApp === "home" ? "home" : "app"}
    >
      <MobileBackground />

      {lockscreenState === "booting" && (
        <BootSequence
          message={bootMessage}
          onExitStart={() => setIsBootExiting(true)}
          onComplete={completeMobileBootSequence}
        />
      )}

      {isLockscreenVisible && lockscreenState !== "booting" ? (
        <div
          className={`os-lockscreen ${lockscreenState === "unlocking" ? "os-lockscreen-unlocking" : ""}`}
          aria-label={copy.osLayout.lockscreen.title}
        >
          <div className="os-lockscreen-header">
            <div className="os-lockscreen-clock" aria-live="polite">
              <div className="os-lockscreen-time">{localTime}</div>
              <div className="os-lockscreen-date">{lockscreenDate}</div>
              <div className="os-lockscreen-welcome">
                {copy.osLayout.lockscreen.welcome.split("\n\n").map((line, i, arr) => (
                  <div
                    key={i}
                    className={i === arr.length - 1 ? "os-lockscreen-credit" : "os-lockscreen-welcome-line"}
                  >
                    {line}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <section className="os-lockscreen-panel" aria-label={copy.osLayout.lockscreen.title}>
            <div className="os-lockscreen-panel-body">
              <div className="os-lockscreen-panel-copy">
                <h2>{copy.osLayout.lockscreen.title}</h2>
                <p>{copy.osLayout.lockscreen.message}</p>
              </div>

              {isPrivacyInfoExpanded ? (
                <p className="os-lockscreen-detail">{copy.osLayout.lockscreen.infoDetail}</p>
              ) : null}

              <div className="os-lockscreen-actions">
                <button className="os-lockscreen-button os-lockscreen-button-primary" type="button" onClick={acceptPrivacyNotice}>
                  {copy.osLayout.lockscreen.accept}
                </button>
                <button
                  className="os-lockscreen-button os-lockscreen-button-secondary"
                  type="button"
                  onClick={() => setIsPrivacyInfoExpanded((current) => !current)}
                  aria-expanded={isPrivacyInfoExpanded}
                >
                  {copy.osLayout.lockscreen.moreInfo}
                </button>
              </div>
            </div>
          </section>
        </div>
      ) : null}

      <header className="os-topbar mobile-status-bar" aria-label={homeTitle} aria-hidden={isLockscreenVisible}>
        <div className="os-topbar-left">
          {!isHomeActive ? (
            <span className="os-topbar-brand" aria-label="pwlo.dev">
              <span className="os-topbar-brand-name">pwlo</span>
              <span className="os-topbar-brand-tld">.dev</span>
              <span className="os-topbar-brand-icon" aria-hidden="true">
                &lt;/&gt;
              </span>
            </span>
          ) : null}
        </div>
        <div className="os-topbar-title" aria-hidden="true" />
        <div className="os-topbar-right os-topbar-actions">
          {topbarIcons.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                className={`os-topbar-action${activeApp === item.id ? " os-topbar-action--active" : ""}`}
                aria-label={item.label}
                disabled={isLockscreenVisible}
                onClick={() => openApp(item.id)}
              >
                <Icon size={16} />
              </button>
            );
          })}
        </div>
      </header>

      <div
        className={`os-home-surface ${isHomeActive ? "" : "os-home-surface-hidden"}`}
        aria-hidden={!isHomeActive || isLockscreenVisible}
      >
        <div className="os-home-layout os-home-layout--hero">
          {lockscreenState === "unlocked" ? (
            <div className="os-home-brand-slot">
              <NeonHero
                variant="mobile"
                brandSubtitle={copy.neonHero.brandSubtitle}
                appsAriaLabel={homeTitle}
                apps={homeDesktopIcons.map((item) => (
                  <MobileAppIcon
                    key={item.id}
                    label={item.label}
                    tintClass={item.tintClass}
                    icon={item.icon}
                    onClick={() => openApp(item.id)}
                  />
                ))}
              />
            </div>
          ) : null}
        </div>
      </div>

      {!isHomeActive && lockscreenState === "unlocked" ? (
        <div className={overlayClassName} aria-label={navTitle} aria-hidden={isLockscreenVisible}>
          <section className={appShellClassName}>
            <header className="os-app-nav">
              <button className="os-back" type="button" onClick={closeApp}>
                <ArrowLeft size={18} />
                <span>{copy.osLayout.back}</span>
              </button>
              <div className="os-app-nav-title">{navTitle}</div>
              <span className="os-app-nav-spacer" aria-hidden="true" />
            </header>

            <div className="os-app-body">
              {activeApp === "projects" ? (
                <div className="os-projects">
                  {projectView === "grid" ? (
                    <ProjectsWindow
                      locale={locale}
                      copy={{
                        title: copy.projects.title,
                        toolsTitle: copy.projects.toolsTitle,
                        openProjectAction: copy.projects.openProjectAction,
                      }}
                    />
                  ) : (
                    <div className="os-project-detail">
                      <button className="os-inline-back" type="button" onClick={() => setProjectView("grid")}>
                        <ArrowLeft size={16} />
                        <span>{copy.osLayout.apps.projects}</span>
                      </button>

                      <article className="os-card os-project-detail-card">
                        <div className="os-project-detail-head">
                          <div>
                            <span className="eyebrow">{copy.projects.caseStudy}</span>
                            <h2>{getProjectTranslation(locale, selectedProject.id).title}</h2>
                          </div>
                          <a className="project-domain-link" href={selectedProject.previewUrl} target="_blank" rel="noreferrer">
                            {selectedProject.domain}
                            <ArrowUpRight size={14} />
                          </a>
                        </div>

                        <div className="os-project-detail-grid">
                          <div className="os-card os-subcard">
                            <span>{copy.projects.before}</span>
                            <strong>{getProjectTranslation(locale, selectedProject.id).caseStudy.before}</strong>
                          </div>
                          <div className="os-card os-subcard">
                            <span>{copy.projects.after}</span>
                            <strong>{getProjectTranslation(locale, selectedProject.id).caseStudy.after}</strong>
                          </div>
                          <div className="os-card os-subcard os-subcard-full">
                            <h3>{copy.projects.seoImprovements}</h3>
                            <ul className="bullet-list">
                              {getProjectTranslation(locale, selectedProject.id).caseStudy.seo.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </div>
                          <div className="os-card os-subcard os-subcard-full">
                            <h3>{copy.projects.deploymentStack}</h3>
                            <ul className="bullet-list">
                              {getProjectTranslation(locale, selectedProject.id).caseStudy.deployment.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </article>
                    </div>
                  )}
                </div>
              ) : null}

              {activeApp === "openSource" ? (
                <div className="os-projects">
                  {openSourceView === "list" ? (
                    <div className="os-stack-list">
                      {openSourceCards.map((column) => (
                        <button
                          key={column.title}
                          className="os-stack-card"
                          type="button"
                          onClick={() => {
                            setSelectedOpenSource(column);
                            setOpenSourceView("detail");
                            scrollToTop();
                          }}
                        >
                          <h3 className="os-stack-title">{column.title}</h3>
                          <div className="os-stack-tools">
                            {column.items.map((item: any) => (
                              <p key={item.name} className="os-stack-tool">
                                {item.name}
                              </p>
                            ))}
                          </div>
                          <div className="os-stack-caption">Tools I use for {column.title.toLowerCase()}</div>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="os-project-detail">
                      <button className="os-inline-back" type="button" onClick={() => setOpenSourceView("list")}>
                        <ArrowLeft size={16} />
                        <span>{copy.osLayout.apps.openSource}</span>
                      </button>

                      <article className="os-card os-project-detail-card">
                        <div className="os-project-detail-head">
                          <div>
                            <span className="eyebrow">Tech Stack</span>
                            <h2>{selectedOpenSource?.title}</h2>
                          </div>
                        </div>

                        <div className="os-project-detail-content">
                          <div className="stack-card">
                            {selectedOpenSource?.items.map((item) => (
                              <div key={item.name} className="tech-item" style={{ marginBottom: "14px" }}>
                                <TechIcon id={item.icon} />
                                <div className="tech-item-copy">
                                  <div className="tech-item-name">{item.name}</div>
                                  <div className="tech-item-purpose">{item.purpose}</div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="os-project-actions">
                          <button
                            className="primary-button button-link"
                            type="button"
                            onClick={() => {
                              setActiveApp("projects");
                            }}
                          >
                            View projects using this
                            <ArrowRight size={16} />
                          </button>
                        </div>
                      </article>
                    </div>
                  )}
                </div>
              ) : null}

              {activeApp === "seo" ? (
                <div className="os-seo">
                  <article className="os-card os-seo-card os-seo-hero">
                    <span className="eyebrow">{copy.performancePage.eyebrow}</span>
                    <h2>{copy.performancePage.heading}</h2>
                    <p className="os-seo-hero-body">{copy.performancePage.body}</p>
                  </article>

                  <div className="os-seo-outcomes">
                    {copy.performancePage.outcomes.map((outcome) => (
                      <article key={outcome.title} className="os-card os-seo-card os-seo-outcome">
                        <h3>{outcome.title}</h3>
                        <p className="os-seo-outcome-proof">{outcome.proof}</p>
                      </article>
                    ))}
                  </div>

                  <div className="os-seo-cta">
                    <SpeedTestForm locale={locale} copy={copy} />
                  </div>

                  <article className="os-card os-seo-card os-seo-how">
                    <span className="eyebrow">{copy.performancePage.howLabel}</span>
                    <p className="os-seo-how-intro">{copy.performancePage.howIntro}</p>
                    <ul className="os-seo-tools">
                      {copy.performancePage.tools.map((tool) => (
                        <li key={tool}>{tool}</li>
                      ))}
                    </ul>
                    <p className="os-seo-ai-note">{copy.performancePage.aiNote}</p>
                  </article>
                </div>
              ) : null}

              {activeApp === "contact" ? (
                <div className="os-contact">
                  <ContactWindow
                    key={contactFormKey}
                    copy={copy}
                    locale={locale}
                    mode={contactMode}
                    projectConfig={projectConfig}
                    projectDraft={projectEnquiryDraft}
                    onEditConfiguration={() => {
                      onEditConfiguration();
                      appStackRef.current = ["offers"];
                      setActiveApp("offers");
                      beginAppTransition("opening");
                    }}
                    onSubmitProject={onSubmitProjectEnquiry}
                    defaults={contactFormDefaults ?? undefined}
                    onSubmit={onSubmitContact}
                    isSubmitting={isSubmittingInquiry}
                    statusMessage={contactStatusMessage}
                    statusTone={contactStatusTone}
                  />
                </div>
              ) : null}

              {activeApp === "tech" ? (
                <div className="os-app-window">
                  <TechStackWindow copy={copy} locale={locale} />
                </div>
              ) : null}

              {activeApp === "about" ? (
                <div className="os-app-window">
                  <AboutWindow
                    copy={copy}
                    locale={locale}
                    onOpenOffers={() => {
                      appStackRef.current = ["about"];
                      setActiveApp("offers");
                      beginAppTransition("opening");
                    }}
                    onOpenContact={() => {
                      appStackRef.current = ["about"];
                      setActiveApp("contact");
                      beginAppTransition("opening");
                    }}
                  />
                </div>
              ) : null}

              {activeApp === "offers" ? (
                <div className="os-app-window">
                  <OffersWindow
                    locale={locale}
                    onEnquire={(payload) => {
                      onOfferEnquire(payload);
                      pushApp("contact");
                    }}
                  />
                </div>
              ) : null}

              {activeApp === "settings" ? (
                <div className="os-settings">
                  <article className="os-card os-settings-card">
                    <div className="os-settings-section">
                      <h4>{copy.localeLabel}</h4>
                      <div className="os-segmented-control">
                        {localeOptions.map((opt) => (
                          <button
                            key={opt.value}
                            className={`os-segment ${locale === opt.value ? "active" : ""}`}
                            type="button"
                            onClick={() => {
                              if (opt.value === locale) return;
                              onChangeLocale(opt.value);
                            }}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </article>
                </div>
              ) : null}
            </div>
          </section>
        </div>
      ) : null}
    </main>
  );
}
