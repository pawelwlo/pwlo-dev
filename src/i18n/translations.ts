import type { WindowId, ProjectTechTagId } from "@/data/portfolioData";
import type { TechIconId } from "@/components/portfolio/TechIcons";

export type Locale = "en" | "pl" | "de";

type LocaleOption = {
  value: Locale;
  label: string;
};

type ProjectTranslation = {
  title: string;
  description: string;
  labels: string;
  linkLabel: string;
  performanceBadge: string;
  screenshotDetails: string[];
  caseStudy: {
    before: string;
    after: string;
    seo: string[];
    deployment: string[];
    testimonial: string;
  };
};

export type Copy = {
  localeLabel: string;
  themeLight: string;
  themeDark: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroModules: string[];
  viewProjects: string;
  contactMe: string;
  neonHero: {
    tagline: [string, string, string];
    brandSubtitle: string;
    introLine1: string;
    introLine2: string;
    explore: string;
    contact: string;
    scrollLabel: string;
  };
  speedPanelLabel: string;
  speedPanelTitle: string;
  performance: string;
  seo: string;
  bestPractices: string;
  loadsUnderSecond: string;
  coreWebVitals: string;
  statusBar: {
    localTime: string;
    os: string;
    performance: string;
    online: string;
  };
  desktop: {
    eyebrow: string;
    title: string;
  };
  footer: {
    builtWith: string;
    privacyPolicy: string;
    impressum: string;
    cookieSettings: string;
  };
  compactLayout: {
    menu: string;
    closeMenu: string;
    sections: {
      projects: string;
      openSource: string;
      seo: string;
      contact: string;
    };
    projectsEyebrow: string;
    projectsTitle: string;
    openSourceEyebrow: string;
    openSourceTitle: string;
    openSourceSubtitle: string;
    seoEyebrow: string;
    seoTitle: string;
    seoSubtitle: string;
  };
  osLayout: {
    mobileTitle: string;
    tabletTitle: string;
    back: string;
    settings: string;
    lockscreen: {
      title: string;
      message: string;
      welcome: string;
      consentAriaLabel: string;
      cookiesConsent: string;
      termsConsent: string;
      accept: string;
      decline: string;
      customize: string;
      savePreferences: string;
      back: string;
      infoDetail: string;
      moreDetails: string;
      hideDetails: string;
      essentialTitle: string;
      essentialBody: string;
      analyticsTitle: string;
      analyticsBody: string;
      alwaysOn: string;
      privacyPolicyLeadIn: string;
      privacyPolicyLinkLabel: string;
    };
    dock: {
      projects: string;
      contact: string;
      seo: string;
      openSource: string;
    };
    apps: {
      projects: string;
      openSource: string;
      seo: string;
      contact: string;
      tech: string;
      about: string;
      offers: string;
      settings: string;
    };
  };
  windowTitles: Record<WindowId, string>;
  desktopIcons: Record<WindowId, { label: string; subtitle: string }>;
  projects: {
    eyebrow: string;
    title: string;
    toolsTitle: string;
    openProjectAction: string;
    openCaseStudy: string;
    caseStudy: string;
    before: string;
    after: string;
    seoImprovements: string;
    deploymentStack: string;
    codeSnippet: string;
    clientTestimonial: string;
  };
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
    /** OS About app only — client-facing rewrite. */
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
      items: Array<{
        name: string;
        purpose: string;
        icon: TechIconId;
        projectsCount?: number;
      }>;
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
  /** OS Wydajność / Performance app only — outcomes first, tools second. */
  performancePage: {
    eyebrow: string;
    heading: string;
    body: string;
    outcomes: Array<{ title: string; proof: string }>;
    howLabel: string;
    howIntro: string;
    tools: string[];
    aiNote: string;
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
    submitSuccess: string;
    submitError: string;
    missingConfig: string;
    inquirySubjectSuffix: string;
    privacyNoticeBeforeLink: string;
    privacyNoticeLinkLabel: string;
    privacyNoticeAfterLink: string;
    mailLabels: {
      name: string;
      email: string;
      message: string;
    };
  };
  windowControls: {
    drag: (title: string) => string;
    minimize: string;
    maximize: string;
    restore: string;
    close: (title: string) => string;
    resize: (title: string) => string;
  };
  bootMessages: {
    system: string;
    themeDark: string;
    themeLight: string;
    langEn: string;
    langPl: string;
    langDe: string;
  };
};

export const localeOptions: LocaleOption[] = [
  { value: "en", label: "EN" },
  { value: "pl", label: "PL" },
  { value: "de", label: "DE" },
];

const projectTranslations: Record<Locale, Record<string, ProjectTranslation>> = {
  en: {
    "dieta-na-codzien": {
      title: "Dieta Na Co Dzień",
      description:
        "A dietitian’s site: offer, blog, and appointment booking in one place.",
      labels: "Dietitian · bookings · blog",
      linkLabel: "View site",
      performanceBadge: "Live preview",
      screenshotDetails: ["Dietitian", "bookings", "blog"],
      caseStudy: {
        before: "Original project details available on request",
        after: "Live production preview available now",
        seo: [
          "Live domain ready for review",
          "Case study details can be expanded",
          "SEO notes can be added per project",
        ],
        deployment: ["Live production domain", "External preview link", "Portfolio case study entry"],
        testimonial: "Live preview available at dietanacodzien.pl.",
      },
    },
    hekomimoto: {
      title: "Hekomimoto",
      description:
        "A PDR workshop site in Poznań: services, photo-based quotes, and simple contact.",
      labels: "Workshop · local site",
      linkLabel: "View site",
      performanceBadge: "Live preview",
      screenshotDetails: ["Workshop", "local site"],
      caseStudy: {
        before: "Project background available on request",
        after: "Live site preview available now",
        seo: [
          "Live domain ready for review",
          "Case study notes can be extended",
          "Direct preview improves portfolio flow",
        ],
        deployment: ["Live production domain", "External preview link", "Portfolio case study entry"],
        testimonial: "Live preview available at hekomimoto.com.",
      },
    },
    "hotel-worker": {
      title: "Hotel Worker",
      description:
        "A hotel-team tool for schedules, leave, and tasks. This is not a guest-facing website.",
      labels: "Hotel · team tool",
      linkLabel: "View app",
      performanceBadge: "Live preview",
      screenshotDetails: ["Hotel", "team tool"],
      caseStudy: {
        before: "Project background available on request",
        after: "Live application preview available now",
        seo: [
          "Live domain ready for review",
          "Case study notes can be extended",
          "Portfolio entry supports direct preview",
        ],
        deployment: ["Live production domain", "External preview link", "Portfolio case study entry"],
        testimonial: "Live preview available at hotelworker.app.",
      },
    },
    "poznaj-trojmiasto": {
      title: "Poznaj Trójmiasto",
      description:
        "A Tricity guide and trip planner: places, a map, and routes in one site.",
      labels: "Tricity · planner",
      linkLabel: "View site",
      performanceBadge: "Live preview",
      screenshotDetails: ["Tricity", "planner"],
      caseStudy: {
        before: "Project background available on request",
        after: "Live site preview available now",
        seo: [
          "Live domain ready for review",
          "Case study notes can be extended",
          "Portfolio entry supports direct preview",
        ],
        deployment: ["Live production domain", "External preview link", "Portfolio case study entry"],
        testimonial: "Live preview available at poznajtrojmiasto.pl.",
      },
    },
    "instant-jobs": {
      title: "Instant Jobs",
      description:
        "A local job board: listings and a map connect clients with workers.",
      labels: "Jobs · map",
      linkLabel: "View app",
      performanceBadge: "Live preview",
      screenshotDetails: ["Jobs", "map"],
      caseStudy: {
        before: "Project background available on request",
        after: "Live site preview available now",
        seo: [
          "Live domain ready for review",
          "Case study notes can be extended",
          "Direct preview improves portfolio flow",
        ],
        deployment: ["Live production domain", "External preview link", "Portfolio case study entry"],
        testimonial: "Live preview available at instant-jobs.com.",
      },
    },
    "magic-colouring-book": {
      title: "Magic Colouring Book",
      description:
        "A colouring-page app: a template is created from text or voice, and the result can be saved as a PDF.",
      labels: "Colouring pages · PDF",
      linkLabel: "View app",
      performanceBadge: "Live preview",
      screenshotDetails: ["Colouring pages", "PDF"],
      caseStudy: {
        before: "Project background available on request",
        after: "Live application preview available now",
        seo: [
          "Live domain ready for review",
          "Project notes can be customized",
          "Portfolio entry supports direct preview",
        ],
        deployment: ["Live production domain", "External preview link", "Portfolio case study entry"],
        testimonial: "Live preview available at magiccolouringbook.app.",
      },
    },
  },
  pl: {
    "dieta-na-codzien": {
      title: "Dieta Na Co Dzień",
      description:
        "Strona dla dietetyka: oferta, blog i rezerwacja wizyt w jednym miejscu.",
      labels: "Dietetyk · rezerwacje · blog",
      linkLabel: "Zobacz stronę",
      performanceBadge: "Podgląd na żywo",
      screenshotDetails: ["Dietetyk", "rezerwacje", "blog"],
      caseStudy: {
        before: "Szczegóły wyjściowe projektu dostępne na życzenie",
        after: "Podgląd produkcyjny jest już dostępny",
        seo: [
          "Domena na żywo gotowa do oceny",
          "Opis case study można rozbudować",
          "Notatki SEO można dopasować do projektu",
        ],
        deployment: ["Domena produkcyjna", "Zewnętrzny link podglądu", "Wpis case study w portfolio"],
        testimonial: "Podgląd na żywo jest dostępny pod adresem dietanacodzien.pl.",
      },
    },
    hekomimoto: {
      title: "Hekomimoto",
      description:
        "Strona warsztatu PDR w Poznaniu: oferta, wycena ze zdjęć i prosty kontakt.",
      labels: "Warsztat · strona lokalna",
      linkLabel: "Zobacz stronę",
      performanceBadge: "Podgląd na żywo",
      screenshotDetails: ["Warsztat", "strona lokalna"],
      caseStudy: {
        before: "Tło projektu dostępne na życzenie",
        after: "Podgląd strony jest już dostępny",
        seo: [
          "Domena na żywo gotowa do oceny",
          "Notatki case study można rozszerzyć",
          "Bezpośredni podgląd poprawia przepływ portfolio",
        ],
        deployment: ["Domena produkcyjna", "Zewnętrzny link podglądu", "Wpis case study w portfolio"],
        testimonial: "Podgląd na żywo jest dostępny pod adresem hekomimoto.com.",
      },
    },
    "hotel-worker": {
      title: "Hotel Worker",
      description:
        "Narzędzie dla zespołu hotelu: grafiki, urlopy i zadania. To nie jest strona dla gości.",
      labels: "Hotel · narzędzie dla zespołu",
      linkLabel: "Zobacz aplikację",
      performanceBadge: "Podgląd na żywo",
      screenshotDetails: ["Hotel", "narzędzie dla zespołu"],
      caseStudy: {
        before: "Tło projektu dostępne na życzenie",
        after: "Podgląd aplikacji jest już dostępny",
        seo: [
          "Domena na żywo gotowa do oceny",
          "Notatki case study można rozszerzyć",
          "Wpis w portfolio wspiera bezpośredni podgląd",
        ],
        deployment: ["Domena produkcyjna", "Zewnętrzny link podglądu", "Wpis case study w portfolio"],
        testimonial: "Podgląd na żywo jest dostępny pod adresem hotelworker.app.",
      },
    },
    "poznaj-trojmiasto": {
      title: "Poznaj Trójmiasto",
      description:
        "Przewodnik i planer wycieczek po Trójmieście: miejsca, mapa i trasy w jednym serwisie.",
      labels: "Trójmiasto · planer",
      linkLabel: "Zobacz stronę",
      performanceBadge: "Podgląd na żywo",
      screenshotDetails: ["Trójmiasto", "planer"],
      caseStudy: {
        before: "Tło projektu dostępne na życzenie",
        after: "Podgląd strony jest już dostępny",
        seo: [
          "Domena na żywo gotowa do oceny",
          "Notatki case study można rozszerzyć",
          "Wpis w portfolio wspiera bezpośredni podgląd",
        ],
        deployment: ["Domena produkcyjna", "Zewnętrzny link podglądu", "Wpis case study w portfolio"],
        testimonial: "Podgląd na żywo jest dostępny pod adresem poznajtrojmiasto.pl.",
      },
    },
    "instant-jobs": {
      title: "Instant Jobs",
      description:
        "Lokalna giełda zleceń: ogłoszenia i mapa łączą zleceniodawców z wykonawcami.",
      labels: "Zlecenia · mapa",
      linkLabel: "Zobacz aplikację",
      performanceBadge: "Podgląd na żywo",
      screenshotDetails: ["Zlecenia", "mapa"],
      caseStudy: {
        before: "Tło projektu dostępne na życzenie",
        after: "Podgląd strony jest już dostępny",
        seo: [
          "Domena na żywo gotowa do oceny",
          "Notatki case study można rozszerzyć",
          "Bezpośredni podgląd poprawia przepływ portfolio",
        ],
        deployment: ["Domena produkcyjna", "Zewnętrzny link podglądu", "Wpis case study w portfolio"],
        testimonial: "Podgląd na żywo jest dostępny pod adresem instant-jobs.com.",
      },
    },
    "magic-colouring-book": {
      title: "Magic Colouring Book",
      description:
        "Aplikacja do kolorowanek: szablon powstaje z tekstu lub głosu, a wynik można zapisać jako PDF.",
      labels: "Kolorowanki · PDF",
      linkLabel: "Zobacz aplikację",
      performanceBadge: "Podgląd na żywo",
      screenshotDetails: ["Kolorowanki", "PDF"],
      caseStudy: {
        before: "Tło projektu dostępne na życzenie",
        after: "Podgląd aplikacji jest już dostępny",
        seo: [
          "Domena na żywo gotowa do oceny",
          "Notatki do projektu można dopasować",
          "Wpis w portfolio wspiera bezpośredni podgląd",
        ],
        deployment: ["Domena produkcyjna", "Zewnętrzny link podglądu", "Wpis case study w portfolio"],
        testimonial: "Podgląd na żywo jest dostępny pod adresem magiccolouringbook.app.",
      },
    },
  },
  de: {
    "dieta-na-codzien": {
      title: "Dieta Na Co Dzień",
      description:
        "Website für eine Ernährungsberaterin: Angebot, Blog und Terminbuchung an einem Ort.",
      labels: "Ernährung · Termine · Blog",
      linkLabel: "Seite ansehen",
      performanceBadge: "Live-Vorschau",
      screenshotDetails: ["Ernährung", "Termine", "Blog"],
      caseStudy: {
        before: "Ursprüngliche Projektdetails auf Anfrage verfügbar",
        after: "Die Produktivvorschau ist jetzt verfügbar",
        seo: [
          "Live-Domain bereit zur Prüfung",
          "Case-Study-Details können erweitert werden",
          "SEO-Notizen können je Projekt ergänzt werden",
        ],
        deployment: ["Produktive Live-Domain", "Externer Vorschau-Link", "Portfolio-Case-Study-Eintrag"],
        testimonial: "Live-Vorschau verfügbar unter dietanacodzien.pl.",
      },
    },
    hekomimoto: {
      title: "Hekomimoto",
      description:
        "Website einer PDR-Werkstatt in Poznań: Angebot, Angebot aus Fotos und einfacher Kontakt.",
      labels: "Werkstatt · lokale Website",
      linkLabel: "Seite ansehen",
      performanceBadge: "Live-Vorschau",
      screenshotDetails: ["Werkstatt", "lokale Website"],
      caseStudy: {
        before: "Projektkontext auf Anfrage verfügbar",
        after: "Die Seitenvorschau ist jetzt verfügbar",
        seo: [
          "Live-Domain bereit zur Prüfung",
          "Case-Study-Notizen können erweitert werden",
          "Direkte Vorschau verbessert den Portfolio-Flow",
        ],
        deployment: ["Produktive Live-Domain", "Externer Vorschau-Link", "Portfolio-Case-Study-Eintrag"],
        testimonial: "Live-Vorschau verfügbar unter hekomimoto.com.",
      },
    },
    "hotel-worker": {
      title: "Hotel Worker",
      description:
        "Tool für das Hotelteam: Dienstpläne, Urlaub und Aufgaben. Das ist keine Gäste-Website.",
      labels: "Hotel · Team-Tool",
      linkLabel: "App ansehen",
      performanceBadge: "Live-Vorschau",
      screenshotDetails: ["Hotel", "Team-Tool"],
      caseStudy: {
        before: "Projektkontext auf Anfrage verfügbar",
        after: "Die App-Vorschau ist jetzt verfügbar",
        seo: [
          "Live-Domain bereit zur Prüfung",
          "Case-Study-Notizen können erweitert werden",
          "Portfolio-Eintrag unterstützt direkte Vorschau",
        ],
        deployment: ["Produktive Live-Domain", "Externer Vorschau-Link", "Portfolio-Case-Study-Eintrag"],
        testimonial: "Live-Vorschau verfügbar unter hotelworker.app.",
      },
    },
    "poznaj-trojmiasto": {
      title: "Poznaj Trójmiasto",
      description:
        "Reiseführer und Tourenplaner für die Dreistadt: Orte, Karte und Routen in einem Service.",
      labels: "Dreistadt · Planer",
      linkLabel: "Seite ansehen",
      performanceBadge: "Live-Vorschau",
      screenshotDetails: ["Dreistadt", "Planer"],
      caseStudy: {
        before: "Projektkontext auf Anfrage verfügbar",
        after: "Die Seitenvorschau ist jetzt verfügbar",
        seo: [
          "Live-Domain bereit zur Prüfung",
          "Case-Study-Notizen können erweitert werden",
          "Portfolio-Eintrag unterstützt direkte Vorschau",
        ],
        deployment: ["Produktive Live-Domain", "Externer Vorschau-Link", "Portfolio-Case-Study-Eintrag"],
        testimonial: "Live-Vorschau verfügbar unter poznajtrojmiasto.pl.",
      },
    },
    "instant-jobs": {
      title: "Instant Jobs",
      description:
        "Lokale Auftragsbörse: Anzeigen und Karte verbinden Auftraggeber mit Ausführenden.",
      labels: "Aufträge · Karte",
      linkLabel: "App ansehen",
      performanceBadge: "Live-Vorschau",
      screenshotDetails: ["Aufträge", "Karte"],
      caseStudy: {
        before: "Projektkontext auf Anfrage verfügbar",
        after: "Die Seitenvorschau ist jetzt verfügbar",
        seo: [
          "Live-Domain bereit zur Prüfung",
          "Case-Study-Notizen können erweitert werden",
          "Direkte Vorschau verbessert den Portfolio-Flow",
        ],
        deployment: ["Produktive Live-Domain", "Externer Vorschau-Link", "Portfolio-Case-Study-Eintrag"],
        testimonial: "Live-Vorschau verfügbar unter instant-jobs.com.",
      },
    },
    "magic-colouring-book": {
      title: "Magic Colouring Book",
      description:
        "Malbuch-App: eine Vorlage entsteht aus Text oder Sprache, das Ergebnis lässt sich als PDF speichern.",
      labels: "Malvorlagen · PDF",
      linkLabel: "App ansehen",
      performanceBadge: "Live-Vorschau",
      screenshotDetails: ["Malvorlagen", "PDF"],
      caseStudy: {
        before: "Projektkontext auf Anfrage verfügbar",
        after: "Die App-Vorschau ist jetzt verfügbar",
        seo: [
          "Live-Domain bereit zur Prüfung",
          "Projektnotizen können angepasst werden",
          "Portfolio-Eintrag unterstützt direkte Vorschau",
        ],
        deployment: ["Produktive Live-Domain", "Externer Vorschau-Link", "Portfolio-Case-Study-Eintrag"],
        testimonial: "Live-Vorschau verfügbar unter magiccolouringbook.app.",
      },
    },
  },
};

export const copyByLocale: Record<Locale, Copy> = {
  en: {
    localeLabel: "Language",
    themeLight: "Light mode",
    themeDark: "Dark mode",
    heroEyebrow: "Desktop workspace",
    heroTitle: "pwloOS System Overview",
    heroSubtitle: "System metrics, modules, and workspace access.",
    heroModules: ["Projects", "Tech Stack", "Speed", "Offers", "Contact"],
    viewProjects: "Open Projects",
    contactMe: "Open Contact",
    neonHero: {
      tagline: ["Build", "Create", "Innovate"],
      brandSubtitle: "Web Development",
      introLine1: "Software developer, dad, and lifelong learner.",
      introLine2: "Turning ideas into useful and beautiful products.",
      explore: "Explore my work",
      contact: "Get in touch",
      scrollLabel: "Scroll to continue",
    },
    speedPanelLabel: "Live speed panel",
    speedPanelTitle: "Precision tuned for Lighthouse and Core Web Vitals.",
    performance: "Performance",
    seo: "SEO",
    bestPractices: "Best Practices",
    loadsUnderSecond: "Loads in under 1 second",
    coreWebVitals: "Optimized for Core Web Vitals",
    statusBar: {
      localTime: "Local time",
      os: "pwloOS v1.0",
      performance: "Performance: 100",
      online: "Status: Online",
    },
    desktop: {
      eyebrow: "Desktop",
      title: "Open modules, inspect work, move through the system.",
    },
    footer: {
      builtWith: "Built with love and performance",
      privacyPolicy: "Privacy Policy",
      impressum: "Impressum",
      cookieSettings: "Cookie Settings",
    },
    compactLayout: {
      menu: "Menu",
      closeMenu: "Close menu",
      sections: {
        projects: "Projects",
        openSource: "Open Source",
        seo: "Performance",
        contact: "Contact",
      },
      projectsEyebrow: "Selected work",
      projectsTitle: "iOS-style project snapshots",
      openSourceEyebrow: "Open source stack",
      openSourceTitle: "Tools I ship with",
      openSourceSubtitle: "A curated toolkit for fast, maintainable builds.",
      seoEyebrow: "SEO and performance",
      seoTitle: "Readable, fast, conversion-focused pages.",
      seoSubtitle: "Clean structure, fast rendering, and measurable outcomes on every screen.",
    },
    osLayout: {
      mobileTitle: "pwloOS Mobile",
      tabletTitle: "pwloOS Tablet",
      back: "Back",
      settings: "Settings",
      lockscreen: {
        title: "Privacy Notice",
        message:
          "Essential site tech is on. Optional Vercel Analytics stays off until you opt in. You can reject it and still use the site.",
        welcome: "Welcome to pwloOS\n\nA modern web developer workspace\n\nDesigned by\nPaweł Jan Włodarczyk",
        consentAriaLabel: "Privacy consents",
        cookiesConsent: "I accept essential cookies required for system functionality.",
        termsConsent: "I accept the terms of use.",
        accept: "Accept optional analytics",
        decline: "Reject optional analytics",
        customize: "Customize",
        savePreferences: "Save preferences",
        back: "Back",
        infoDetail:
          "Essential technologies (language and privacy-preference storage) keep the site working. Optional analytics stays disabled until you choose Accept or enable it under Customize. Rejecting analytics does not block access. Your choice is stored locally so this notice does not reappear on every visit. Change it later via Cookie Settings.",
        moreDetails: "More details",
        hideDetails: "Hide details",
        essentialTitle: "Essential",
        essentialBody: "Required for basic site operation and security, including language and privacy preference storage. Always on.",
        analyticsTitle: "Optional Vercel Web Analytics",
        analyticsBody:
          "Vercel Web Analytics does not set conventional tracking cookies. It uses a short-lived request hash for aggregated page views. It is disabled by default and loads only if you opt in. No Google Analytics or Tag Manager is installed.",
        alwaysOn: "Always on",
        privacyPolicyLeadIn: "More information:",
        privacyPolicyLinkLabel: "Privacy Policy",
      },
      dock: {
        projects: "Projects",
        contact: "Contact",
        seo: "Performance",
        openSource: "Open Source",
      },
      apps: {
        projects: "Projects",
        openSource: "Open Source",
        seo: "Performance",
        contact: "Contact",
        tech: "FAQ",
        about: "About Me",
        offers: "Offers",
        settings: "Settings",
      },
    },
    windowTitles: {
      projects: "Projects",
      about: "About me",
      tech: "FAQ",
      contact: "Contact",
      speed: "Performance",
      offers: "Offers",
    },
    desktopIcons: {
      projects: { label: "Projects", subtitle: "Case studies" },
      about: { label: "About Me", subtitle: "Profile" },
      tech: { label: "FAQ", subtitle: "Q&A" },
      contact: { label: "Contact", subtitle: "Start a project" },
      speed: { label: "Performance", subtitle: "Audit lab" },
      offers: { label: "Offers", subtitle: "Packages" },
    },
    projects: {
      eyebrow: "PROJECTS",
      title: "Selected projects",
      toolsTitle: "Larger tools",
      openProjectAction: "Open project",
      openCaseStudy: "Open Case Study",
      caseStudy: "Case study",
      before: "Before",
      after: "After",
      seoImprovements: "SEO improvements",
      deploymentStack: "Deployment stack",
      codeSnippet: "Code snippet",
      clientTestimonial: "Client testimonial",
    },
    about: {
      eyebrow: "ABOUT ME",
      title: "About me",
      name: "Paweł Jan Włodarczyk",
      role: "Your partner in building modern websites.",
      location: "Garmisch-Partenkirchen, DE · Poznań, PL",
      photoPlaceholder: "Photo placeholder",
      bio: [
        "A freelancer specializing in fast, modern, and secure web apps.",
        "I help businesses grow online with scalable solutions.",
      ],
      clientsHeading: "Trusted by clients from:",
      clients: ["Germany (DE), Poland (PL)", "Asia and around the world."],
      resumeAction: "View resume",
      page: {
        intro:
          "I help specialists and local businesses.",
        facts: [
          {
            title: "One contact",
            body: "From the first conversation to launch, you write to me.",
          },
          {
            title: "Price before we start",
            body: "The offers page shows ranges. We agree the final price and scope before work begins.",
          },
          {
            title: "I show you how to use it",
            body: "After launch you get access, a short guide, and a walkthrough of the features in your package.",
          },
        ],
        processTitle: "How we work together",
        processSteps: [
          {
            title: "We talk about your business",
            body: "I learn your goals and how you work. We pick the right solution together.",
          },
          {
            title: "We agree scope and price",
            body: "Ranges are on the offers page. Before we start you get a detailed scope, final price, and expected timeline.",
          },
          {
            title: "I design and build",
            body: "I create your site or app and consult you on key decisions.",
          },
          {
            title: "You review and approve",
            body: "You check the result, share feedback, and approve before go-live.",
          },
          {
            title: "We launch",
            body: "I publish the project, hand over access and a short guide, then show you how to use the features in your package.",
          },
        ],
        priceSplitTitle: "What’s included — and what isn’t",
        offersCta: "View offers",
        contactCta: "Write to me",
      },
    },
    techStack: {
      eyebrow: "TECH STACK",
      title: "What these tools do for your business.",
      columns: [
        {
          title: "Frontend",
          items: [
            { name: "React / Next.js", purpose: "Modern interface", icon: "react" },
            { name: "Tailwind CSS", purpose: "Mobile-ready layouts", icon: "tailwind" },
            { name: "TypeScript", purpose: "Reliable, bug-resistant code", icon: "typescript" },
          ],
        },
        {
          title: "Backend & Data",
          items: [
            { name: "Node.js", purpose: "Fast data processing", icon: "nodejs" },
            { name: "Supabase / PostgreSQL", purpose: "Secure databases and user accounts", icon: "supabase" },
            { name: "AI integrations", purpose: "Practical AI-powered features", icon: "ai" },
          ],
        },
        {
          title: "Infrastructure",
          items: [
            { name: "Vercel & CDN", purpose: "Global, fast hosting", icon: "vercel" },
            { name: "Git / GitHub", purpose: "Safe backups and updates", icon: "git" },
            { name: "Figma", purpose: "Unique visual design", icon: "figma" },
          ],
        },
        {
          title: "Quality guarantee",
          items: [
            { name: "Google optimization", purpose: "100/100 speed test scores", icon: "google" },
            { name: "Responsiveness", purpose: "Smooth on every device", icon: "responsive" },
            { name: "Accessibility (a11y)", purpose: "Intuitive for everyone", icon: "a11y" },
          ],
        },
      ],
    },
    speed: {
      eyebrow: "SEO & SPEED",
      title: "Speed & Google Visibility",
      subtitle: "A fast website means more customers and higher sales.",
      description:
        "Nobody likes to wait. Your site will open instantly on every phone and computer. Visitors stay longer, leave for competitors less often, and are more likely to buy or send an inquiry.",
      items: [
        "Lightning-fast loading",
        "Strong Google visibility",
        "Images that load in a fraction of a second",
        "Smooth performance on phones",
        "Top Google score (100/100)",
        "More inquiries from customers",
      ],
      cta: "Check your website speed for free",
      ctaSubject: "Speed audit",
      scoreLabel: "Maximum Google speed score (100/100)",
      scoreValue: "100",
      domain: "Domain",
      domainPlaceholder: "yoursite.com",
      email: "Email",
      emailPlaceholder: "you@example.com",
      message: "Message",
      messagePlaceholder: "Optional message or specific concerns",
      sendRequest: "Send request",
      sendingRequest: "Sending...",
      submitSuccess: "Request sent successfully. I'll be in touch soon.",
      submitError: "Something went wrong. Please try again.",
    },
    performancePage: {
      eyebrow: "Performance",
      heading: "Speed that turns visitors into customers",
      body: "A fast site means more inquiries and higher sales. It should open right away on a phone, so people don’t leave for a competitor.",
      outcomes: [
        {
          title: "Opens right away on a phone",
          proof: "Fast hosting and content delivered close to the user.",
        },
        {
          title: "Comfortable on every screen",
          proof: "Designed for mobile from the start.",
        },
        {
          title: "Easy to find in Google",
          proof: "Basic optimization is in every package.",
        },
        {
          title: "Customer data is protected",
          proof: "Login and a database only when the package includes accounts or payments.",
        },
      ],
      howLabel: "How I do it",
      howIntro: "Tools I use. You don’t need to know them.",
      tools: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Node.js",
        "Vercel",
        "Supabase",
        "GitHub",
        "Figma",
      ],
      aiNote: "AI integrations are custom features, not part of a standard package.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Let’s build something fast.",
      name: "Name",
      namePlaceholder: "Your name",
      email: "Email",
      projectType: "Project Type",
      projectTypePlaceholder: "Landing page, redesign, app...",
      message: "Message",
      messagePlaceholder: "Tell me what you need.",
      sendInquiry: "Send inquiry",
      sendingInquiry: "Sending...",
      submitSuccess: "Inquiry sent successfully. You’ll also get a confirmation email.",
      submitError: "Something went wrong. Please try again.",
      missingConfig: "Supabase is not configured yet.",
      inquirySubjectSuffix: "enquiry",
      privacyNoticeBeforeLink:
        "By submitting this form, you acknowledge that your information will be processed to respond to your enquiry, as explained in our ",
      privacyNoticeLinkLabel: "Privacy Policy",
      privacyNoticeAfterLink: ".",
      mailLabels: {
        name: "Name",
        email: "Email",
        message: "Message",
      },
    },
    windowControls: {
      drag: (title) => `Drag ${title}`,
      minimize: "Minimize window",
      maximize: "Maximize window",
      restore: "Restore window",
      close: (title) => `Close ${title}`,
      resize: (title) => `Resize ${title}`,
    },
    bootMessages: {
      system: "loading…",
      themeDark: "loading dark mode",
      themeLight: "loading light mode",
      langEn: "loading english version",
      langPl: "loading polish version",
      langDe: "loading german version",
    },
  },
  pl: {
    localeLabel: "Język",
    themeLight: "Tryb jasny",
    themeDark: "Tryb ciemny",
    heroEyebrow: "Przestrzeń robocza desktop",
    heroTitle: "pwloOS System Overview",
    heroSubtitle: "Metryki systemu, moduły i dostęp do przestrzeni roboczej.",
    heroModules: ["Projekty", "Tech Stack", "Speed", "Oferty", "Kontakt"],
    viewProjects: "Otwórz projekty",
    contactMe: "Otwórz kontakt",
    neonHero: {
      tagline: ["Buduj", "Twórz", "Innowuj"],
      brandSubtitle: "Web Development",
      introLine1: "Programista, tata i wieczny uczeń.",
      introLine2: "Zamieniam pomysły w użyteczne i piękne produkty.",
      explore: "Zobacz moje prace",
      contact: "Napisz do mnie",
      scrollLabel: "Przewiń dalej",
    },
    speedPanelLabel: "Panel wydajności",
    speedPanelTitle: "Maksymalna prędkość i perfekcyjne SEO",
    performance: "Wydajność",
    seo: "SEO",
    bestPractices: "Dobre praktyki",
    loadsUnderSecond: "Ładowanie poniżej 1s",
    coreWebVitals: "Zgodne z normami Core Web Vitals",
    statusBar: {
      localTime: "Czas lokalny",
      os: "pwloOS v1.0",
      performance: "Wydajność: 100",
      online: "Status: Online",
    },
    desktop: {
      eyebrow: "Pulpit",
      title: "Otwieraj moduły, przeglądaj prace i poruszaj się po systemie.",
    },
    footer: {
      builtWith: "Zbudowane z myślą o jakości i wydajności",
      privacyPolicy: "Polityka prywatności",
      impressum: "Impressum",
      cookieSettings: "Ustawienia cookies",
    },
    compactLayout: {
      menu: "Menu",
      closeMenu: "Zamknij menu",
      sections: {
        projects: "Projekty",
        openSource: "Open Source",
        seo: "Wydajność",
        contact: "Kontakt",
      },
      projectsEyebrow: "Wybrane realizacje",
      projectsTitle: "Migawki projektów w stylu iOS",
      openSourceEyebrow: "Open source stack",
      openSourceTitle: "Narzędzia, z którymi wdrażam",
      openSourceSubtitle: "Starannie dobrany zestaw do szybkich i łatwych w utrzymaniu projektów.",
      seoEyebrow: "SEO i wydajność",
      seoTitle: "Czytelne, szybkie i nastawione na konwersje strony.",
      seoSubtitle: "Czysta struktura, szybkie renderowanie i mierzalne wyniki na każdym ekranie.",
    },
    osLayout: {
      mobileTitle: "pwloOS Mobile",
      tabletTitle: "pwloOS Tablet",
      back: "Wstecz",
      settings: "Ustawienia",
      lockscreen: {
        title: "Powiadomienie prywatności",
        message:
          "Niezbędne technologie witryny są włączone. Opcjonalna Vercel Analytics jest wyłączona, dopóki nie wyrazisz zgody. Możesz ją odrzucić i nadal korzystać z witryny.",
        welcome: "Witaj w pwloOS\n\nNowoczesne środowisko pracy programisty webowego\n\nZaprojektowane przez\nPaweł Jan Włodarczyk",
        consentAriaLabel: "Zgody prywatności",
        cookiesConsent: "Akceptuję minimalne cookies wymagane do działania systemu.",
        termsConsent: "Akceptuję regulamin.",
        accept: "Akceptuj opcjonalną analitykę",
        decline: "Odrzuć opcjonalną analitykę",
        customize: "Dostosuj",
        savePreferences: "Zapisz preferencje",
        back: "Wstecz",
        infoDetail:
          "Niezbędne technologie (język i zapis preferencji prywatności) utrzymują działanie witryny. Opcjonalna analityka pozostaje wyłączona, dopóki nie wybierzesz Akceptuj lub nie włączysz jej w Dostosuj. Odrzucenie analityki nie blokuje dostępu. Twój wybór jest zapisywany lokalnie, aby to powiadomienie nie pojawiało się przy każdej wizycie. Preferencje zmienisz później w Ustawieniach plików cookie.",
        moreDetails: "Więcej szczegółów",
        hideDetails: "Ukryj szczegóły",
        essentialTitle: "Niezbędne",
        essentialBody:
          "Wymagane do działania strony i bezpieczeństwa, w tym języka oraz zapisanych preferencji prywatności. Zawsze włączone.",
        analyticsTitle: "Opcjonalna Vercel Web Analytics",
        analyticsBody:
          "Vercel Web Analytics nie ustawia klasycznych cookies śledzących. Używa krótkoterminowego hasha żądania do zagregowanych odsłon. Domyślnie jest wyłączona i ładuje się tylko po wyrażeniu zgody. Google Analytics ani Tag Manager nie są zainstalowane.",
        alwaysOn: "Zawsze włączone",
        privacyPolicyLeadIn: "Więcej informacji:",
        privacyPolicyLinkLabel: "Polityka prywatności",
      },
      dock: {
        projects: "Projekty",
        contact: "Kontakt",
        seo: "Wydajność",
        openSource: "Open Source",
      },
      apps: {
        projects: "Projekty",
        openSource: "Open Source",
        seo: "Wydajność",
        contact: "Kontakt",
        tech: "FAQ",
        about: "O mnie",
        offers: "Oferty",
        settings: "Ustawienia",
      },
    },
    windowTitles: {
      projects: "Projekty",
      about: "O mnie",
      tech: "FAQ",
      contact: "Kontakt",
      speed: "Wydajność",
      offers: "Oferty",
    },
    desktopIcons: {
      projects: { label: "Projekty", subtitle: "Case studies" },
      about: { label: "O mnie", subtitle: "Profil" },
      tech: { label: "FAQ", subtitle: "Pytania" },
      contact: { label: "Kontakt", subtitle: "Rozpocznij projekt" },
      speed: { label: "Wydajność", subtitle: "Lab audytu" },
      offers: { label: "Oferty", subtitle: "Pakiety" },
    },
    projects: {
      eyebrow: "Case studies",
      title: "Wybrane projekty",
      toolsTitle: "Większe narzędzia",
      openProjectAction: "Otwórz projekt",
      openCaseStudy: "Otwórz case study",
      caseStudy: "Case study",
      before: "Przed",
      after: "Po",
      seoImprovements: "Ulepszenia SEO",
      deploymentStack: "Stack wdrożenia",
      codeSnippet: "Fragment kodu",
      clientTestimonial: "Opinia klienta",
    },
    about: {
      eyebrow: "Profil",
      title: "O mnie",
      name: "Paweł Jan Włodarczyk",
      role: "Twój partner w tworzeniu nowoczesnych stron i aplikacji internetowych.",
      location: "Garmisch-Partenkirchen, DE · Poznań, PL",
      photoPlaceholder: "Miejsce na zdjęcie",
      bio: [
        "Specjalizuję się w tworzeniu szybkich, bezpiecznych i nowoczesnych stron oraz aplikacji internetowych.",
        "Pomagam firmom skutecznie rozwijać biznes w sieci, dostarczając rozwiązania dopasowane do ich potrzeb.",
      ],
      clientsHeading: "Zaufali mi klienci z:",
      clients: ["Niemiec (DE), Polski (PL)", "Azji i z całego świata."],
      resumeAction: "Pobierz CV",
      page: {
        intro:
          "Pomagam specjalistom i lokalnym firmom.",
        facts: [
          {
            title: "Jeden rozmówca",
            body: "Od pierwszej rozmowy do uruchomienia piszesz do mnie.",
          },
          {
            title: "Cena przed startem",
            body: "Na stronie ofert są widełki. Ostateczną cenę i zakres ustalamy przed rozpoczęciem pracy.",
          },
          {
            title: "Pokazuję, jak z tego korzystać",
            body: "Po uruchomieniu dostajesz dostęp, krótką instrukcję i przejście przez funkcje objęte pakietem.",
          },
        ],
        processTitle: "Jak wygląda współpraca?",
        processSteps: [
          {
            title: "Rozmawiamy o Twoim biznesie",
            body: "Poznaję Twoje potrzeby, cele i sposób działania. Wspólnie ustalamy, jakie rozwiązanie będzie odpowiednie.",
          },
          {
            title: "Ustalamy zakres i cenę",
            body: "Widełki są na stronie ofert. Przed startem dostajesz szczegółowy zakres, ostateczną cenę i przewidywany termin.",
          },
          {
            title: "Projektuję i tworzę",
            body: "Projektuję i tworzę Twoją stronę lub aplikację, konsultując z Tobą najważniejsze decyzje.",
          },
          {
            title: "Sprawdzasz i akceptujesz",
            body: "Przeglądasz gotowe rozwiązanie, zgłaszasz uwagi i zatwierdzasz przed uruchomieniem.",
          },
          {
            title: "Uruchamiamy",
            body: "Publikuję projekt, przekazuję dostępy i krótką instrukcję, a potem pokazuję, jak korzystać z funkcji objętych pakietem.",
          },
        ],
        priceSplitTitle: "Co jest w cenie, a co nie",
        offersCta: "Zobacz oferty",
        contactCta: "Napisz do mnie",
      },
    },
    techStack: {
      eyebrow: "Narzędzia",
      title: "Co zyskujesz dzięki tym narzędziom.",
      columns: [
        {
          title: "Wygląd i Działanie",
          items: [
            { name: "React / Next.js", purpose: "Nowoczesny i płynny interfejs", icon: "react" },
            { name: "Tailwind CSS", purpose: "Perfekcyjny wygląd na telefonach i tabletach", icon: "tailwind" },
            { name: "TypeScript", purpose: "Stabilne i bezawaryjne działanie", icon: "typescript" },
          ],
        },
        {
          title: "Bazy Danych i Logika",
          items: [
            { name: "Node.js", purpose: "Błyskawiczne przetwarzanie danych", icon: "nodejs" },
            { name: "Supabase / PostgreSQL", purpose: "Bezpieczne konta użytkowników i baza danych", icon: "supabase" },
            { name: "Integracje AI", purpose: "Inteligentne funkcje automatyzujące pracę", icon: "ai" },
          ],
        },
        {
          title: "Hosting i Bezpieczeństwo",
          items: [
            { name: "Vercel & CDN", purpose: "Niezawodny i ultraszybki serwer (99.9% uptime)", icon: "vercel" },
            { name: "Git / GitHub", purpose: "Bezpieczne kopie zapasowe i łatwa rozbudowa", icon: "git" },
            { name: "Figma", purpose: "Indywidualny i unikalny projekt graficzny", icon: "figma" },
          ],
        },
        {
          title: "Gwarancja jakości",
          items: [
            { name: "Optymalizacja Google", purpose: "Maksymalna szybkość", icon: "google" },
            { name: "Responsywność", purpose: "Idealne dopasowanie do każdego ekranu", icon: "responsive" },
            { name: "Wygoda i Dostępność", purpose: "Intuicyjna obsługa dla każdego użytkownika", icon: "a11y" },
          ],
        },
      ],
    },
    speed: {
      eyebrow: "Filozofia wydajności",
      title: "Szybkość, która zamienia odwiedzających w klientów",
      subtitle: "Szybka strona to więcej klientów i wyższa sprzedaż.",
      description:
        "Szybka strona to wyższa konwersja i wyższa pozycja w wyszukiwarce. Dbamy o to, by Twoja witryna otwierała się natychmiast na każdym urządzeniu – dzięki temu użytkownicy nie uciekają do konkurencji, lecz chętniej składają zapytania.",
      items: [
        "Błyskawiczne wczytywanie na smartfonach i komputerach",
        "Wyższa pozycja w wynikach wyszukiwania Google",
        "Zoptymalizowane multimedia i płynne animacje",
        "Maksymalny wynik w Google PageSpeed (100/100)",
        "Więcej zapytań i wyższa sprzedaż",
      ],
      cta: "Sprawdź bezpłatnie szybkość swojej strony",
      ctaSubject: "Audyt szybkości",
      scoreLabel: "Maksymalna ocena szybkości od Google (100/100)",
      scoreValue: "100",
      domain: "Domena",
      domainPlaceholder: "twojastrona.pl",
      email: "Email",
      emailPlaceholder: "twoj@email.com",
      message: "Wiadomość",
      messagePlaceholder: "Opcjonalna wiadomość lub konkretne uwagi",
      sendRequest: "Wyślij prośbę",
      sendingRequest: "Wysyłanie...",
      submitSuccess: "Prośba została wysłana. Wkrótce się odezwę.",
      submitError: "Coś poszło nie tak. Spróbuj ponownie.",
    },
    performancePage: {
      eyebrow: "Wydajność",
      heading: "Szybkość, która zamienia odwiedzających w klientów",
      body: "Szybka strona to więcej zapytań i wyższa sprzedaż. Ma się otwierać od razu na telefonie, żeby ludzie nie wychodzili do konkurencji.",
      outcomes: [
        {
          title: "Otwiera się od razu na telefonie",
          proof: "Szybki hosting i treść dostarczana blisko użytkownika.",
        },
        {
          title: "Wygodna na każdym ekranie",
          proof: "Projekt od początku układany pod telefon.",
        },
        {
          title: "Łatwa do znalezienia w Google",
          proof: "Podstawowa optymalizacja jest w każdym pakiecie.",
        },
        {
          title: "Dane klientów są chronione",
          proof: "Logowanie i baza danych tylko wtedy, gdy pakiet ma konta lub płatności.",
        },
      ],
      howLabel: "Jak to robię",
      howIntro: "Narzędzia, których używam. Nie musisz ich znać.",
      tools: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Node.js",
        "Vercel",
        "Supabase",
        "GitHub",
        "Figma",
      ],
      aiNote: "Integracje AI są w funkcjach na zamówienie, nie w standardowym pakiecie.",
    },
    contact: {
      eyebrow: "Kontakt",
      title: "Zbudujmy cos szybkiego.",
      name: "Imię",
      namePlaceholder: "Twoje imię",
      email: "Email",
      projectType: "Typ projektu",
      projectTypePlaceholder: "Landing page, redesign, aplikacja...",
      message: "Wiadomość",
      messagePlaceholder: "Napisz, czego potrzebujesz.",
      sendInquiry: "Wyślij zapytanie",
      sendingInquiry: "Wysyłanie...",
      submitSuccess: "Zapytanie zostało wysłane. Na Twój e-mail wyślemy też potwierdzenie.",
      submitError: "Coś poszło nie tak. Spróbuj ponownie.",
      missingConfig: "Supabase nie jest jeszcze skonfigurowany.",
      inquirySubjectSuffix: "zapytanie",
      privacyNoticeBeforeLink:
        "Wysyłając formularz, potwierdzasz, że Twoje dane zostaną przetworzone w celu odpowiedzi na zapytanie, zgodnie z naszą ",
      privacyNoticeLinkLabel: "Polityką prywatności",
      privacyNoticeAfterLink: ".",
      mailLabels: {
        name: "Imię",
        email: "Email",
        message: "Wiadomość",
      },
    },
    windowControls: {
      drag: (title) => `Przesun ${title}`,
      minimize: "Minimalizuj okno",
      maximize: "Maksymalizuj okno",
      restore: "Przywróć okno",
      close: (title) => `Zamknij ${title}`,
      resize: (title) => `Zmień rozmiar ${title}`,
    },
    bootMessages: {
      system: "ładowanie…",
      themeDark: "ładowanie trybu ciemnego",
      themeLight: "ładowanie trybu jasnego",
      langEn: "ładowanie wersji angielskiej",
      langPl: "ładowanie wersji polskiej",
      langDe: "ładowanie wersji niemieckiej",
    },
  },
  de: {
    localeLabel: "Sprache",
    themeLight: "Heller Modus",
    themeDark: "Dunkler Modus",
    heroEyebrow: "Desktop-Arbeitsbereich",
    heroTitle: "pwloOS System Overview",
    heroSubtitle: "Systemmetriken, Module und Workspace-Zugriff.",
    heroModules: ["Projekte", "Tech Stack", "Speed", "Angebote", "Kontakt"],
    viewProjects: "Projekte öffnen",
    contactMe: "Kontakt öffnen",
    neonHero: {
      tagline: ["Bauen", "Gestalten", "Innovieren"],
      brandSubtitle: "Web Development",
      introLine1: "Softwareentwickler, Vater und lebenslanger Lerner.",
      introLine2: "Ich verwandle Ideen in nützliche und schöne Produkte.",
      explore: "Meine Arbeit entdecken",
      contact: "Kontakt aufnehmen",
      scrollLabel: "Weiter scrollen",
    },
    speedPanelLabel: "Live-Speed-Panel",
    speedPanelTitle: "Präzise abgestimmt auf Lighthouse und Core Web Vitals.",
    performance: "Performance",
    seo: "SEO",
    bestPractices: "Best Practices",
    loadsUnderSecond: "Lädt in unter 1 Sekunde",
    coreWebVitals: "Optimiert für Core Web Vitals",
    statusBar: {
      localTime: "Lokale Zeit",
      os: "pwloOS v1.0",
      performance: "Performance: 100",
      online: "Status: Online",
    },
    desktop: {
      eyebrow: "Desktop",
      title: "Module öffnen, Arbeit prüfen und durch das System navigieren.",
    },
    footer: {
      builtWith: "Gebaut mit Fokus auf Qualität und Performance",
      privacyPolicy: "Datenschutzerklärung",
      impressum: "Impressum",
      cookieSettings: "Cookie-Einstellungen",
    },
    compactLayout: {
      menu: "Menü",
      closeMenu: "Menü schließen",
      sections: {
        projects: "Projekte",
        openSource: "Open Source",
        seo: "Leistung",
        contact: "Kontakt",
      },
      projectsEyebrow: "Ausgewählte Arbeiten",
      projectsTitle: "Projekt-Snapshots im iOS-Stil",
      openSourceEyebrow: "Open-Source-Stack",
      openSourceTitle: "Tools, mit denen ich ausliefere",
      openSourceSubtitle: "Ein kuratierter Stack für schnelle und wartbare Builds.",
      seoEyebrow: "SEO und Performance",
      seoTitle: "Lesbare, schnelle und conversion-starke Seiten.",
      seoSubtitle: "Saubere Struktur, schnelles Rendering und messbare Resultate auf jedem Screen.",
    },
    osLayout: {
      mobileTitle: "pwloOS Mobile",
      tabletTitle: "pwloOS Tablet",
      back: "Zurück",
      settings: "Einstellungen",
      lockscreen: {
        title: "Datenschutzhinweis",
        message:
          "Essenzielle Website-Technik ist aktiv. Optionale Vercel Analytics bleibt aus, bis Sie einwilligen. Ablehnen ist möglich — die Website bleibt nutzbar.",
        welcome: "Willkommen bei pwloOS\n\nEin moderner Web-Entwickler-Arbeitsplatz\n\nEntworfen von\nPaweł Jan Włodarczyk",
        consentAriaLabel: "Datenschutz-Zustimmungen",
        cookiesConsent: "Ich akzeptiere essenzielle Cookies, die für die Systemfunktion erforderlich sind.",
        termsConsent: "Ich akzeptiere die Nutzungsbedingungen.",
        accept: "Optionale Analytics akzeptieren",
        decline: "Optionale Analytics ablehnen",
        customize: "Anpassen",
        savePreferences: "Einstellungen speichern",
        back: "Zurück",
        infoDetail:
          "Essenzielle Technologien (Sprache und Speicherung von Datenschutzpräferenzen) halten die Website funktionsfähig. Optionale Analytics bleibt deaktiviert, bis Sie Akzeptieren wählen oder sie unter Anpassen aktivieren. Ablehnen sperrt den Zugang nicht. Ihre Wahl wird lokal gespeichert, damit dieser Hinweis nicht bei jedem Besuch erneut erscheint. Später änderbar in den Cookie-Einstellungen.",
        moreDetails: "Mehr Details",
        hideDetails: "Details ausblenden",
        essentialTitle: "Essenziell",
        essentialBody:
          "Erforderlich für Betrieb und Sicherheit der Website, einschließlich Sprache und gespeicherter Datenschutzpräferenzen. Immer aktiv.",
        analyticsTitle: "Optionale Vercel Web Analytics",
        analyticsBody:
          "Vercel Web Analytics setzt keine klassischen Tracking-Cookies. Es nutzt einen kurzlebigen Request-Hash für aggregierte Seitenaufrufe. Standardmäßig deaktiviert und lädt nur nach ausdrücklicher Einwilligung. Google Analytics oder Tag Manager sind nicht installiert.",
        alwaysOn: "Immer aktiv",
        privacyPolicyLeadIn: "Weitere Informationen:",
        privacyPolicyLinkLabel: "Datenschutzerklärung",
      },
      dock: {
        projects: "Projekte",
        contact: "Kontakt",
        seo: "Leistung",
        openSource: "Open Source",
      },
      apps: {
        projects: "Projekte",
        openSource: "Open Source",
        seo: "Leistung",
        contact: "Kontakt",
        tech: "FAQ",
        about: "Über mich",
        offers: "Angebote",
        settings: "Einstellungen",
      },
    },
    windowTitles: {
      projects: "Projekte",
      about: "Über mich",
      tech: "FAQ",
      contact: "Kontakt",
      speed: "Leistung",
      offers: "Angebote",
    },
    desktopIcons: {
      projects: { label: "Projekte", subtitle: "Case Studies" },
      about: { label: "Über mich", subtitle: "Profil" },
      tech: { label: "FAQ", subtitle: "Fragen" },
      contact: { label: "Kontakt", subtitle: "Projekt starten" },
      speed: { label: "Leistung", subtitle: "Audit-Lab" },
      offers: { label: "Angebote", subtitle: "Pakete" },
    },
    projects: {
      eyebrow: "Case Studies",
      title: "Ausgewählte Projekte",
      toolsTitle: "Größere Tools",
      openProjectAction: "Projekt öffnen",
      openCaseStudy: "Case Study öffnen",
      caseStudy: "Case Study",
      before: "Vorher",
      after: "Nachher",
      seoImprovements: "SEO-Verbesserungen",
      deploymentStack: "Deployment-Stack",
      codeSnippet: "Code-Snippet",
      clientTestimonial: "Kundenstimme",
    },
    about: {
      eyebrow: "Profil",
      title: "Über mich",
      name: "Paweł Jan Włodarczyk",
      role: "Ihr Partner für moderne Websites.",
      location: "Garmisch-Partenkirchen, DE · Poznań, PL",
      photoPlaceholder: "Platzhalter für Foto",
      bio: [
        "Freelancer mit Fokus auf schnelle, moderne und sichere Webanwendungen.",
        "Ich helfe Unternehmen, online mit skalierbaren Lösungen zu wachsen.",
      ],
      clientsHeading: "Vertrauen von Kunden aus:",
      clients: ["Deutschland (DE), Polen (PL)", "Asien und der ganzen Welt."],
      resumeAction: "Lebenslauf herunterladen",
      page: {
        intro:
          "Ich helfe Spezialisten und lokalen Unternehmen.",
        facts: [
          {
            title: "Ein Ansprechpartner",
            body: "Vom ersten Gespräch bis zum Launch schreiben Sie mir.",
          },
          {
            title: "Preis vor dem Start",
            body: "Auf der Angebotsseite stehen Spannen. Endpreis und Umfang legen wir vor Arbeitsbeginn fest.",
          },
          {
            title: "Ich zeige, wie man es nutzt",
            body: "Nach dem Launch erhalten Sie Zugang, eine kurze Anleitung und einen Rundgang durch die Funktionen Ihres Pakets.",
          },
        ],
        processTitle: "So läuft die Zusammenarbeit",
        processSteps: [
          {
            title: "Wir sprechen über Ihr Business",
            body: "Ich lerne Ihre Ziele und Arbeitsweise kennen. Gemeinsam wählen wir die passende Lösung.",
          },
          {
            title: "Wir klären Umfang und Preis",
            body: "Spannen stehen auf der Angebotsseite. Vor dem Start erhalten Sie einen detaillierten Umfang, den Endpreis und den voraussichtlichen Termin.",
          },
          {
            title: "Ich gestalte und baue",
            body: "Ich erstelle Ihre Website oder App und stimme wichtige Entscheidungen mit Ihnen ab.",
          },
          {
            title: "Sie prüfen und freigeben",
            body: "Sie prüfen das Ergebnis, geben Feedback und freigeben vor dem Go-live.",
          },
          {
            title: "Wir gehen live",
            body: "Ich veröffentliche das Projekt, übergebe Zugänge und eine kurze Anleitung und zeige danach, wie Sie die Funktionen Ihres Pakets nutzen.",
          },
        ],
        priceSplitTitle: "Was im Preis steckt — und was nicht",
        offersCta: "Angebote ansehen",
        contactCta: "Schreiben Sie mir",
      },
    },
    techStack: {
      eyebrow: "Tools",
      title: "Was diese Tools für Ihr Business leisten.",
      columns: [
        {
          title: "Frontend",
          items: [
            { name: "React / Next.js", purpose: "Modernes Interface", icon: "react" },
            { name: "Tailwind CSS", purpose: "Optimiert für Smartphones", icon: "tailwind" },
            { name: "TypeScript", purpose: "Zuverlässiger, fehlerarmer Code", icon: "typescript" },
          ],
        },
        {
          title: "Backend & Daten",
          items: [
            { name: "Node.js", purpose: "Schnelle Datenverarbeitung", icon: "nodejs" },
            { name: "Supabase / PostgreSQL", purpose: "Sichere Datenbanken und Benutzerkonten", icon: "supabase" },
            { name: "KI-Integrationen", purpose: "Praktische KI-Funktionen", icon: "ai" },
          ],
        },
        {
          title: "Infrastruktur",
          items: [
            { name: "Vercel & CDN", purpose: "Globales, schnelles Hosting", icon: "vercel" },
            { name: "Git / GitHub", purpose: "Sichere Backups und Updates", icon: "git" },
            { name: "Figma", purpose: "Einzigartiges visuelles Design", icon: "figma" },
          ],
        },
        {
          title: "Qualitätsgarantie",
          items: [
            { name: "Google-Optimierung", purpose: "100/100 in Speed-Tests", icon: "google" },
            { name: "Responsiveness", purpose: "Flüssig auf jedem Gerät", icon: "responsive" },
            { name: "Barrierefreiheit (a11y)", purpose: "Intuitive Bedienung für alle", icon: "a11y" },
          ],
        },
      ],
    },
    speed: {
      eyebrow: "Performance-Philosophie",
      title: "Geschwindigkeit & Sichtbarkeit bei Google",
      subtitle: "Eine schnelle Website bedeutet mehr Kunden und höheren Umsatz.",
      description:
        "Niemand wartet gerne. Ihre Seite öffnet sich sofort auf jedem Smartphone und Computer. Besucher bleiben länger, wechseln seltener zur Konkurrenz und fragen oder kaufen eher.",
      items: [
        "Blitzschnelles Laden",
        "Starke Sichtbarkeit bei Google",
        "Bilder, die in Sekundenbruchteilen laden",
        "Flüssige Performance auf Handys",
        "Höchste Google-Bewertung (100/100)",
        "Mehr Anfragen von Kunden",
      ],
      cta: "Website-Geschwindigkeit kostenlos prüfen",
      ctaSubject: "Speed-Audit",
      scoreLabel: "Maximale Google-Geschwindigkeitsbewertung (100/100)",
      scoreValue: "100",
      domain: "Domain",
      domainPlaceholder: "ihreseite.de",
      email: "E-Mail",
      emailPlaceholder: "sie@beispiel.de",
      message: "Nachricht",
      messagePlaceholder: "Optionale Nachricht oder konkrete Hinweise",
      sendRequest: "Anfrage senden",
      sendingRequest: "Wird gesendet...",
      submitSuccess: "Anfrage erfolgreich gesendet. Ich melde mich bald.",
      submitError: "Etwas ist schiefgelaufen. Bitte erneut versuchen.",
    },
    performancePage: {
      eyebrow: "Leistung",
      heading: "Geschwindigkeit, die Besucher zu Kunden macht",
      body: "Eine schnelle Seite bedeutet mehr Anfragen und höheren Umsatz. Sie soll auf dem Handy sofort öffnen, damit Menschen nicht zur Konkurrenz wechseln.",
      outcomes: [
        {
          title: "Öffnet sofort auf dem Handy",
          proof: "Schnelles Hosting und Inhalte nah am Nutzer.",
        },
        {
          title: "Bequem auf jedem Bildschirm",
          proof: "Von Anfang an fürs Handy geplant.",
        },
        {
          title: "Leicht bei Google zu finden",
          proof: "Grundoptimierung ist in jedem Paket enthalten.",
        },
        {
          title: "Kundendaten sind geschützt",
          proof: "Login und Datenbank nur, wenn das Paket Konten oder Zahlungen enthält.",
        },
      ],
      howLabel: "So arbeite ich",
      howIntro: "Werkzeuge, die ich nutze. Sie müssen sie nicht kennen.",
      tools: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Node.js",
        "Vercel",
        "Supabase",
        "GitHub",
        "Figma",
      ],
      aiNote: "KI-Integrationen sind individuelle Funktionen, nicht Teil eines Standardpakets.",
    },
    contact: {
      eyebrow: "Kontakt",
      title: "Lass uns etwas Schnelles bauen.",
      name: "Name",
      namePlaceholder: "Ihr Name",
      email: "E-Mail",
      projectType: "Projekttyp",
      projectTypePlaceholder: "Landingpage, Redesign, App...",
      message: "Nachricht",
      messagePlaceholder: "Beschreiben Sie kurz Ihr Vorhaben.",
      sendInquiry: "Anfrage senden",
      sendingInquiry: "Wird gesendet...",
      submitSuccess: "Anfrage erfolgreich gesendet. Sie erhalten zusätzlich eine Bestätigungs-E-Mail.",
      submitError: "Etwas ist schiefgelaufen. Bitte erneut versuchen.",
      missingConfig: "Supabase ist noch nicht konfiguriert.",
      inquirySubjectSuffix: "Anfrage",
      privacyNoticeBeforeLink:
        "Mit dem Absenden dieses Formulars bestätigst du, dass deine Angaben zur Beantwortung deiner Anfrage verarbeitet werden, wie in unserer ",
      privacyNoticeLinkLabel: "Datenschutzerklärung",
      privacyNoticeAfterLink: " beschrieben.",
      mailLabels: {
        name: "Name",
        email: "E-Mail",
        message: "Nachricht",
      },
    },
    windowControls: {
      drag: (title) => `${title} bewegen`,
      minimize: "Fenster minimieren",
      maximize: "Fenster maximieren",
      restore: "Fenster wiederherstellen",
      close: (title) => `${title} schließen`,
      resize: (title) => `Größe von ${title} ändern`,
    },
    bootMessages: {
      system: "wird geladen…",
      themeDark: "dunkler modus wird geladen",
      themeLight: "heller modus wird geladen",
      langEn: "englische version wird geladen",
      langPl: "polnische version wird geladen",
      langDe: "deutsche version wird geladen",
    },
  },
};

const projectTechTags: Record<Locale, Record<ProjectTechTagId, string>> = {
  en: {
    "admin-panel": "Admin panel",
    "team-management": "Team management",
    "live-demo": "Live demo",
    "online-store": "Online store",
    "product-page": "Product page",
    rwd: "RWD",
    "kanban-tasks": "Kanban / Tasks",
    dashboard: "Dashboard",
    "online-booking": "Online booking",
    "brand-site": "Brand site",
    "seo-friendly": "SEO friendly",
    "ai-integration": "AI integration",
    "html5-canvas": "HTML5 / Canvas",
    "pdf-generation": "PDF generation",
    marketplace: "Marketplace",
    "job-listings": "Job listings",
    geolocation: "Geolocation",
  },
  pl: {
    "admin-panel": "Panel administracyjny",
    "team-management": "Zarządzanie zespołem",
    "live-demo": "Live Demo",
    "online-store": "Sklep internetowy",
    "product-page": "Strona produktowa",
    rwd: "RWD",
    "kanban-tasks": "Kanban / Zadania",
    dashboard: "Dashboard",
    "online-booking": "Rezerwacja online",
    "brand-site": "Strona wizerunkowa",
    "seo-friendly": "SEO friendly",
    "ai-integration": "Integracja AI",
    "html5-canvas": "Płótno HTML5 / Canvas",
    "pdf-generation": "Generowanie PDF",
    marketplace: "Marketplace",
    "job-listings": "System ogłoszeń",
    geolocation: "Geolokalizacja",
  },
  de: {
    "admin-panel": "Admin-Panel",
    "team-management": "Teamverwaltung",
    "live-demo": "Live-Demo",
    "online-store": "Online-Shop",
    "product-page": "Produktseite",
    rwd: "RWD",
    "kanban-tasks": "Kanban / Aufgaben",
    dashboard: "Dashboard",
    "online-booking": "Online-Buchung",
    "brand-site": "Image-Website",
    "seo-friendly": "SEO-freundlich",
    "ai-integration": "KI-Integration",
    "html5-canvas": "HTML5 / Canvas",
    "pdf-generation": "PDF-Generierung",
    marketplace: "Marketplace",
    "job-listings": "Anzeigensystem",
    geolocation: "Geolokalisierung",
  },
};

export function getProjectTranslation(locale: Locale, projectId: string) {
  return projectTranslations[locale][projectId] ?? projectTranslations.en[projectId];
}

export function getProjectTechTag(locale: Locale, tagId: ProjectTechTagId) {
  return projectTechTags[locale][tagId] ?? projectTechTags.en[tagId];
}
