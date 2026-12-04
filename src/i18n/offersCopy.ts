import type {
  ComparisonFeatureKey,
  OfferCategoryId,
  OfferModuleId,
  OfferPackageId,
} from "@/data/offers";
import { CUSTOM_PROJECT_ID, formatAddonCountPl } from "@/data/offers";
import type { Locale } from "@/i18n/translations";

export type OfferPackageCopy = {
  name: string;
  badge?: string;
  benefit: string;
  priceCaption: string;
  idealFor: string;
  cardBenefits: string[];
  includes: string[];
  excludes: string[];
  cta: string;
};

export type OfferCategoryCopy = {
  label: string;
  title: string;
  description: string;
  recommendation: string;
};

export type OfferModuleCopy = {
  label: string;
  description: string;
  /** Shown when shop is already in scope — payments are for services/consultations. */
  shopContextNote?: string;
  /** Shown when orders/deposits are already in the package — shop is catalog-only. */
  ordersIncludedNote?: string;
  /** Shown when the orders add-on is already selected — shop is catalog-only. */
  ordersAlreadyAddedNote?: string;
};


export type OfferEnquireInput = {
  categoryId: OfferCategoryId;
  packageId?: OfferPackageId | typeof CUSTOM_PROJECT_ID | null;
  packageName?: string;
  priceLabel?: string;
  minPrice?: number;
  maxPrice?: number;
  currency?: "PLN" | "EUR";
  isCustomProject?: boolean;
  moduleIds?: string[];
  moduleNames?: string[];
};

export type OfferEnquiryCopy = {
  title: string;
  summaryTitle: string;
  editConfiguration: string;
  fullName: string;
  email: string;
  company: string;
  phone: string;
  industry: string;
  domainSection: string;
  domainExisting: string;
  domainNew: string;
  domainUnsure: string;
  domainExistingInput: string;
  projectIntent: string;
  projectIntentOptions: Record<string, string>;
  domainNewInput: string;
  domainUnsureHelper: string;
  message: string;
  messagePlaceholder: string;
  preferredDeadline: string;
  deadlineOptions: string[];
  budgetRange: string;
  budgetOptions: string[];
  submit: string;
  sending: string;
  successTitle: string;
  successBody: string;
  errorBody: string;
  configCategory: string;
  configPackage: string;
  configExtras: string;
  configNoExtras: string;
  customProjectLabel: string;
  indicativePriceNote: string;
};

export type OfferCopy = {
  eyebrow: string;
  intro: {
    headline: string;
    description: string;
    supporting: string;
  };
  setupLabel: string;
  pricingNote: string;
  savePdf: string;
  cta: string;
  ctaClosing: string;
  idealForLabel: string;
  benefitsOnCardLabel: string;
  showDetailsLabel: string;
  hideDetailsLabel: string;
  includesLabel: string;
  excludesLabel: string;
  modulesTitle: string;
  modulesSubtitle: string;
  modulesAddonsNote: string;
  modulesSelectedSummary: (labels: string[]) => string;
  modulesClearLabel: string;
  modulesEnquireLabel: string;
  selectPackageCta: string;
  selectedPackageCta: string;
  selectedPackageBadge: string;
  customProject: {
    title: string;
    description: string;
    priceLabel: string;
    cta: string;
    selectedCta: string;
    /** Intro above the add-on grid in the blank configurator. */
    configuratorIntro: string;
    landingName: string;
    landingPriceCaption: string;
    landingIncludes: string[];
    landingExcludes: string[];
    landingLockedLabel: string;
    cheaperPackageBanner: (input: {
      packageName: string;
      packagePathLabel: string;
      savingLabel: string;
    }) => string;
  };
  moduleState: {
    available: string;
    selected: string;
    included: string;
    bundled: string;
    blocked: string;
  };
  moduleBundledBy: (sourceLabel: string) => string;
  moduleRequiresBookings: string;
  moduleFromPriceLabel: (priceLabel: string) => string;
  moduleLanguageQtyLabel: (count: number) => string;
  moduleLanguageDecrease: string;
  moduleLanguageIncrease: string;
  includedModulesNotice: (labels: string[]) => string;
  projectSummary: {
    title: string;
    categoryLabel: string;
    packageLabel: string;
    basePriceLabel: string;
    customPriceLabel: string;
    extrasLabel: string;
    extrasDisclaimer: string;
    estimateLabel: string;
    estimateCustomNote: string;
    estimateHint: string;
    removeExtra: string;
    primaryCta: string;
    changePackageCta: string;
    clearCta: string;
    noPackage: string;
  };
  stickyBar: {
    totalLabel: string;
    enquireCta: string;
    extras: (count: number) => string;
    noExtras: string;
  };
  enquiry: OfferEnquiryCopy;
  comparisonTitle: string;
  comparisonToggleShow: string;
  comparisonToggleHide: string;
  comparisonFeatureLabels: Record<ComparisonFeatureKey, string>;
  comparisonValueLabels: {
    included: string;
    excluded: string;
    addon: string;
  };
  categorySwitcherAria: string;
  categories: Record<OfferCategoryId, OfferCategoryCopy>;
  packages: Record<OfferPackageId, OfferPackageCopy>;
  modules: Record<OfferModuleId, OfferModuleCopy>;
  collaborationBenefits: Array<{ title: string; body: string }>;
  maintenance: {
    title: string;
    intro: string;
    plans: Record<"basic" | "plus" | "pro", { name: string; priceNote: string; bullets: string[] }>;
    unpublishedNote: string;
  };
  processSteps: Array<{ title: string; body: string }>;
  processSupport: string;
  roi: {
    title: string;
    intro: string;
    projectCostLabel: string;
    averageValueLabel: string;
    extraCustomersLabel: string;
    marginLabel: string;
    monthlyMaintenanceLabel: string;
    monthlyRevenueLabel: string;
    annualRevenueLabel: string;
    monthlyProfitLabel: string;
    paybackLabel: string;
    noReturnMessage: string;
    disclaimer: string;
  };
  ongoingCosts: {
    title: string;
    intro: string;
    items: Array<{ title: string; body: string }>;
  };
  faq: Array<{ question: string; answer: string }>;
  faqSectionTitle: string;
  whySectionTitle: string;
  processSectionTitle: string;
  showcase: {
    title: string;
    subtitle: string;
    viewProject: string;
  };
  closing: {
    title: string;
    body: string;
    supporting: string;
    primaryCta: string;
    secondaryCta: string;
  };
  showcaseProjects: Record<
    "hekomimoto" | "dieta-na-codzien" | "hotel-worker",
    { description: string }
  >;
  enquirePrefill: {
    defaultProjectType: string;
    projectType: (input: OfferEnquireInput) => string;
    message: (input: OfferEnquireInput) => string;
  };
  pdf: {
    netPricesNote: string;
    footerLeft: string;
    footerRight: string;
    comparisonPageTitle: string;
    modulesPageTitle: string;
    ongoingPageTitle: string;
    whyPageTitle: string;
    processPageTitle: string;
    contactLine: string;
    /** Legal note for pricing/scope — required on every offer PDF/print. */
    legalDisclaimer: string;
  };
  showcaseProjectIds: readonly ["hekomimoto", "dieta-na-codzien", "hotel-worker"];
};

const comparisonFeatureLabelsPl: Record<ComparisonFeatureKey, string> = {
  website: "Strona internetowa",
  expandedOffer: "Rozbudowana prezentacja oferty",
  cms: "Samodzielna edycja treści",
  bookings: "Rezerwacje online",
  bookingConfirmation: "Potwierdzenia e-mail rezerwacji",
  notifications: "Przypomnienia e-mail",
  orders: "Zamówienia i zaliczki",
  payments: "Płatności online (usługi i zaliczki)",
  newsletter: "Newsletter",
  analytics: "Statystyki",
  languages: "Dodatkowy język",
  shop: "Sklep internetowy (katalog)",
  accounts: "Konta klientów",
  customFeatures: "Funkcje na zamówienie",
};

const comparisonFeatureLabelsEn: Record<ComparisonFeatureKey, string> = {
  website: "Website",
  expandedOffer: "Expanded service presentation",
  cms: "Self-service content editing",
  bookings: "Online bookings",
  bookingConfirmation: "Booking email confirmations",
  notifications: "Email reminders",
  orders: "Orders & deposits",
  payments: "Online payments (services & deposits)",
  newsletter: "Newsletter",
  analytics: "Stats",
  languages: "Extra language",
  shop: "Online shop (catalog)",
  accounts: "Client accounts",
  customFeatures: "Custom features",
};

const comparisonFeatureLabelsDe: Record<ComparisonFeatureKey, string> = {
  website: "Website",
  expandedOffer: "Erweiterte Angebotsdarstellung",
  cms: "Inhalte selbst bearbeiten",
  bookings: "Online-Buchungen",
  bookingConfirmation: "E-Mail-Buchungsbestätigungen",
  notifications: "E-Mail-Erinnerungen",
  orders: "Bestellungen & Anzahlungen",
  payments: "Online-Zahlungen (Leistungen & Anzahlungen)",
  newsletter: "Newsletter",
  analytics: "Statistiken",
  languages: "Zusätzliche Sprache",
  shop: "Onlineshop (Katalog)",
  accounts: "Kundenkonten",
  customFeatures: "Individuelle Funktionen",
};

const sharedPriceCaptionPl = "Pakiet · netto";
const sharedPriceCaptionEn = "Package · net";
const sharedPriceCaptionDe = "Paket · netto";

const plCopy: OfferCopy = {
  eyebrow: "Oferta współpracy",
  intro: {
    headline: "Ty rozwijasz swój biznes. Ja zajmuję się technologią.",
    description:
      "Niezależnie od tego, czy potrzebujesz profesjonalnej strony internetowej, systemu rezerwacji, sklepu czy własnej aplikacji, pomogę Ci stworzyć rozwiązanie dopasowane do Twoich potrzeb.",
    supporting: "Indywidualnie dopasowany projekt to elastyczność i możliwość rozbudowy.",
  },
  setupLabel: "Wdrożenie (netto)",
  pricingNote:
    "Podane ceny są orientacyjne. Dokładną wycenę otrzymasz po ustaleniu zakresu projektu. Hosting, domena i zewnętrzne usługi są ustalane osobno.",
  savePdf: "Zapisz ofertę jako PDF",
  cta: "Zapytaj o ten pakiet",
  ctaClosing: "Napisz o swoim projekcie",
  idealForLabel: "Dla kogo",
  benefitsOnCardLabel: "",
  showDetailsLabel: "Zobacz pełny zakres funkcji",
  hideDetailsLabel: "Ukryj szczegóły",
  includesLabel: "Szczegółowy zakres",
  excludesLabel: "Polecane dodatki",
  modulesTitle: "Twój biznes. Twoje rozwiązanie.",
  modulesSubtitle:
    "Każda firma działa inaczej. Nie musisz płacić za funkcje, których nie potrzebujesz. Możemy dopasować wybrany pakiet lub stworzyć indywidualne rozwiązanie.",
  modulesAddonsNote:
    "Ceny dodatków to pełne zakresy netto (min–max). Szacunek projektu dodaje cały zakres każdego wybranego dodatku — nie tylko kwotę minimalną.",
  modulesSelectedSummary: (labels) =>
    labels.length > 0
      ? `Wybrane funkcje dodatkowe: ${labels.join(", ")}`
      : "Wybrane funkcje dodatkowe: brak",
  modulesClearLabel: "Wyczyść wybór",
  modulesEnquireLabel: "Stwórzmy rozwiązanie dla Twojej firmy",
  selectPackageCta: "Wybieram ten pakiet",
  selectedPackageCta: "Wybrany pakiet",
  selectedPackageBadge: "Wybrany",
  customProject: {
    title: "Projekt na miarę",
    description:
      "Składasz zakres od zera. Cena to suma bazy i dodatków, bez zniżki pakietowej.",
    priceLabel: "1 200 – 1 800 zł",
    cta: "Wybieram projekt na miarę",
    selectedCta: "Wybrany projekt na miarę",
    configuratorIntro:
      "Składasz zakres od zera. Cena to suma bazy i dodatków, bez zniżki pakietowej.",
    landingName: "Landing page",
    landingPriceCaption: "Baza · netto",
    landingIncludes: [
      "Jeden ekran",
      "Jedna oferta",
      "Jeden formularz kontaktowy",
      "Działa na telefonie",
      "Podstawowa widoczność w Google",
      "Mapa lokalizacji",
      "Godziny otwarcia",
      "FAQ",
      "Podstrony",
      "Galeria",
    ],
    landingExcludes: [],
    landingLockedLabel: "Baza projektu",
    cheaperPackageBanner: ({ packageName, packagePathLabel, savingLabel }) =>
      `Ten zakres wychodzi taniej jako ${packageName}: ${packagePathLabel}. Oszczędność ${savingLabel}. Pakiet zawiera też pełniejszą stronę niż landing.`,
  },
  moduleState: {
    available: "Dodaj do projektu",
    selected: "Wybrano",
    included: "W pakiecie",
    bundled: "W pakiecie",
    blocked: "Niedostępne",
  },
  moduleBundledBy: (sourceLabel) =>
    sourceLabel.toLowerCase().includes("sklep")
      ? "W zestawie ze sklepem"
      : `W zestawie z: ${sourceLabel}`,
  moduleRequiresBookings: "Dostępne razem z rezerwacjami online.",
  moduleFromPriceLabel: (priceLabel) => priceLabel,
  moduleLanguageQtyLabel: (count) =>
    count === 1 ? "1 język" : count < 5 ? `${count} języki` : `${count} języków`,
  moduleLanguageDecrease: "Zmniejsz liczbę języków",
  moduleLanguageIncrease: "Zwiększ liczbę języków",
  includedModulesNotice: (labels) =>
    labels.length === 1
      ? `${labels[0]} jest już zawarte w wybranej konfiguracji.`
      : `${labels.join(", ")} są już zawarte w wybranej konfiguracji.`,
  projectSummary: {
    title: "Twoja konfiguracja",
    categoryLabel: "Kategoria",
    packageLabel: "Wybrany pakiet",
    basePriceLabel: "Cena pakietu (netto)",
    customPriceLabel: "Indywidualna wycena",
    extrasLabel: "Wybrane dodatkowe funkcje",
    extrasDisclaimer:
      "Ceny dodatków to pełne zakresy netto. Ostateczna wycena zależy od zakresu projektu.",
    estimateLabel: "Szacunkowy koszt projektu",
    estimateCustomNote:
      "Dla projektu indywidualnego przygotuję osobną wycenę. Poniższe dodatki to orientacyjne zakresy netto.",
    estimateHint:
      "Szacunek = zakres ceny pakietu + pełne zakresy wybranych dodatków (netto).",
    removeExtra: "Usuń",
    primaryCta: "Stwórzmy rozwiązanie dla Twojej firmy",
    changePackageCta: "Zmień pakiet",
    clearCta: "Wyczyść wybór",
    noPackage: "Nie wybrano pakietu",
  },
  stickyBar: {
    totalLabel: "Razem z dodatkami",
    enquireCta: "Przejdź do zapytania",
    extras: (count) => formatAddonCountPl(count),
    noExtras: "bez dodatków",
  },
  enquiry: {
    title: "Zapytanie o projekt",
    summaryTitle: "Twoja konfiguracja",
    editConfiguration: "Zmień konfigurację",
    fullName: "Imię i nazwisko",
    email: "E-mail",
    company: "Firma (opcjonalnie)",
    phone: "Telefon (opcjonalnie)",
    industry: "Branża (opcjonalnie)",
    domainSection: "Strona / domena",
    domainExisting: "Mam już stronę",
    domainNew: "Potrzebuję nowej strony",
    domainUnsure: "Nie jestem pewien/pewna",
    domainExistingInput: "Adres obecnej strony",
    projectIntent: "Co chcesz zmienić?",
    projectIntentOptions: {
      redesign: "Nowy wygląd / przebudowa",
      extend: "Rozbudowa funkcji",
      migrate: "Przeniesienie na nową technologię",
      maintenance: "Utrzymanie i poprawki",
      other: "Inne",
    },
    domainNewInput: "Preferowana domena (opcjonalnie)",
    domainUnsureHelper: "Pomożemy dobrać rozwiązanie na pierwszej rozmowie.",
    message: "Dodatkowa wiadomość (opcjonalnie)",
    messagePlaceholder: "Opisz krótko cele, terminy lub pytania…",
    preferredDeadline: "Preferowany termin startu",
    deadlineOptions: ["Jak najszybciej", "W ciągu 1–2 miesięcy", "3+ miesiące", "Do ustalenia"],
    budgetRange: "Orientacyjny budżet",
    budgetOptions: ["Do 10 000 zł", "10 000 – 25 000 zł", "25 000 – 50 000 zł", "Powyżej 50 000 zł", "Do ustalenia"],
    submit: "Wyślij zapytanie o projekt",
    sending: "Wysyłanie…",
    successTitle: "Dziękujemy!",
    successBody: "Otrzymaliśmy zapytanie i odezwiemy się wkrótce.",
    errorBody: "Nie udało się wysłać formularza. Spróbuj ponownie.",
    configCategory: "Kategoria",
    configPackage: "Pakiet",
    configExtras: "Dodatki",
    configNoExtras: "Brak dodatków",
    customProjectLabel: "Projekt na miarę",
    indicativePriceNote: "Orientacyjnie (netto)",
  },
  comparisonTitle: "Porównaj pakiety",
  comparisonToggleShow: "Rozwiń tabelę porównania",
  comparisonToggleHide: "Zwiń tabelę porównania",
  comparisonFeatureLabels: comparisonFeatureLabelsPl,
  comparisonValueLabels: {
    included: "W pakiecie",
    excluded: "Niedostępne w pakiecie",
    addon: "dodatek",
  },
  categorySwitcherAria: "Kategorie oferty",
  categories: {
    specialists: {
      label: "Dla specjalistów",
      title: "Skup się na klientach. Technologię zostaw mnie.",
      description:
        "Od profesjonalnej strony internetowej po własną platformę konsultacyjną. Rozwijaj swoją działalność bez konieczności zajmowania się technologią.",
      recommendation:
        "Dla psychologów, dietetyków, terapeutów, trenerów, konsultantów i niezależnych ekspertów.",
    },
    "local-business": {
      label: "Dla lokalnego biznesu",
      title: "Więcej klientów. Mniej codziennych obowiązków.",
      description:
        "Wybierz rozwiązanie, które pomoże Twojej firmie zdobywać klientów, przyjmować rezerwacje i rozwijać sprzedaż online.",
      recommendation:
        "Dla restauracji, kawiarni, pensjonatów, salonów i lokalnych firm usługowych.",
    },
  },
  packages: {
    "moja-wizytowka": {
      name: "Moja wizytówka",
      benefit: "Zbuduj profesjonalny wizerunek i zaufanie.",
      priceCaption: sharedPriceCaptionPl,
      idealFor: "Specjaliści rozpoczynający lub rozwijający własną działalność.",
      cardBenefits: [
        "Profesjonalna prezentacja Twojej osoby.",
        "Przejrzysta oferta usług.",
        "Informacje o doświadczeniu i kwalifikacjach.",
        "Formularz kontaktowy i najczęściej zadawane pytania.",
        "Mapa, godziny otwarcia oraz szybki kontakt telefoniczny lub WhatsApp.",
        "Podstawowa optymalizacja widoczności w Google.",
      ],
      includes: [
        "Profesjonalna strona internetowa",
        "Prezentacja usług i sposobu współpracy",
        "Sekcje: o mnie, oferta, kontakt, FAQ",
        "Formularz kontaktowy",
        "Mapa, godziny otwarcia, telefon / WhatsApp",
        "Podstawowa optymalizacja widoczności w Google",
      ],
      excludes: ["Sklep internetowy", "Płatności online", "Rezerwacje wizyt", "Samodzielna edycja treści (blog)"],
      cta: "Chcę własną stronę",
    },
    "moja-marka": {
      name: "Moja marka i sklep",
      benefit: "Zarabiaj również poza konsultacjami.",
      priceCaption: sharedPriceCaptionPl,
      idealFor: "Specjaliści sprzedający e-booki, plany, materiały edukacyjne i produkty cyfrowe.",
      cardBenefits: [
        "Wszystko z pakietu Moja wizytówka.",
        "Osobna ścieżka: sprzedaż materiałów, bez rezerwacji wizyt.",
        "Własny blog i katalog produktów cyfrowych.",
        "Automatyczne dostarczanie zakupionych materiałów.",
        "Płatności za produkty cyfrowe (w ramach sklepu).",
        "Konta klientów i samodzielne zarządzanie treściami.",
      ],
      includes: [
        "Zakres pakietu Moja wizytówka",
        "Blog z artykułami",
        "Sklep z katalogiem i dostawą cyfrową",
        "Płatności za produkty cyfrowe w sklepie",
        "Konta klientów",
        "Samodzielne zarządzanie stroną i sklepem",
      ],
      excludes: ["Rezerwacje wizyt", "Płatności za usługi i konsultacje", "Powiadomienia o wizytach", "Konsultacje wideo"],
      cta: "Chcę sprzedawać online",
    },
    "moj-gabinet": {
      name: "Mój gabinet online",
      badge: "Polecany pakiet",
      benefit: "Mniej organizacji, więcej czasu dla klientów.",
      priceCaption: sharedPriceCaptionPl,
      idealFor: "Psychologowie, terapeuci, dietetycy, trenerzy i konsultanci.",
      cardBenefits: [
        "Wszystko z pakietu Moja wizytówka.",
        "Samodzielna rezerwacja wizyt 24/7 oraz kalendarz terminów.",
        "Kalendarz Google, potwierdzenie e-mail, odwołanie i zmiana terminu.",
        "Przypomnienia e-mail o wizytach.",
        "Płatności za konsultacje oraz konta klientów.",
        "Bez sklepu i bloga — można je dodać jako dodatki.",
      ],
      includes: [
        "Zakres pakietu Moja wizytówka",
        "Rezerwacje online i reguły anulowania",
        "Kalendarz terminów i Kalendarz Google",
        "Potwierdzenia e-mail oraz przypomnienia",
        "Płatności za konsultacje",
        "Konta klientów z historią wizyt",
      ],
      excludes: ["Sklep internetowy", "Blog", "Prywatny czat w aplikacji", "Konsultacje wideo w panelu"],
      cta: "Chcę gabinet online",
    },
    "moja-platforma": {
      name: "Moja platforma",
      benefit: "Prowadź konsultacje we własnej aplikacji.",
      priceCaption: sharedPriceCaptionPl,
      idealFor: "Specjaliści potrzebujący kompleksowego rozwiązania dopasowanego do własnego modelu działalności.",
      cardBenefits: [
        "Wszystko z pakietu Mój gabinet online.",
        "Prywatna komunikacja z klientami.",
        "Konsultacje wideo i audio.",
        "Sprzedaż pakietów konsultacji.",
        "Obsługa płatności, zwrotów i reklamacji dla pakietów.",
        "Indywidualnie dopasowane funkcje aplikacji.",
      ],
      includes: [
        "Zakres pakietu Mój gabinet online",
        "Panel klienta z komunikacją",
        "Konsultacje wideo i audio (integracja zewnętrzna)",
        "Pakiety wielokrotnych wizyt",
        "Obsługa zwrotów i reklamacji (wg uzgodnionego zakresu)",
        "Funkcje na zamówienie",
      ],
      excludes: ["Wielopersonowa platforma white-label", "Natywne aplikacje iOS / Android"],
      cta: "Chcę własną platformę",
    },
    wizytowka: {
      name: "Wizytówka",
      benefit: "Daj się znaleźć w internecie.",
      priceCaption: sharedPriceCaptionPl,
      idealFor: "Małe firmy, nowe działalności i lokalne usługi.",
      cardBenefits: [
        "Profesjonalna strona Twojej firmy.",
        "Przejrzysta prezentacja usług lub menu.",
        "Dane kontaktowe, mapa i godziny otwarcia.",
        "Szybki kontakt telefoniczny lub przez WhatsApp.",
        "Wygodne korzystanie na telefonie i komputerze.",
        "Podstawowa optymalizacja widoczności w Google.",
      ],
      includes: [
        "Profesjonalna strona firmowa",
        "Prezentacja usług / menu",
        "Mapa, godziny i dane kontaktowe",
        "Formularz kontaktowy",
        "Wygodna obsługa na telefonie",
        "Baner cookies i podstawy prywatności",
      ],
      excludes: ["Samodzielna edycja galerii", "Rezerwacje online", "Sklep i płatności", "Wersje w dwóch językach"],
      cta: "Chcę własną stronę",
    },
    "profesjonalna-strona": {
      name: "Profesjonalna strona",
      benefit: "Wyróżnij się na tle konkurencji.",
      priceCaption: sharedPriceCaptionPl,
      idealFor: "Firmy, które potrzebują pełnej prezentacji i jeszcze nie potrzebują rezerwacji online.",
      cardBenefits: [
        "Wszystko z pakietu Wizytówka.",
        "Osobne podstrony dla usług, menu lub pokoi.",
        "Profesjonalna galeria zdjęć.",
        "Opinie klientów i prezentacja atutów firmy.",
        "Optymalizacja lokalnej widoczności w Google.",
        "Samodzielna edycja treści.",
      ],
      includes: [
        "Zakres pakietu Wizytówka",
        "Wielostronicowa strona (menu, pokoje, usługi)",
        "Galeria zdjęć",
        "Opinie klientów i media społecznościowe",
        "Lokalna widoczność w Google",
        "Samodzielne zarządzanie treściami",
      ],
      excludes: ["Rezerwacje online z kalendarzem", "Płatności online", "Zarządzanie stolikami/pokojami w czasie rzeczywistym"],
      cta: "Chcę wyróżnić firmę",
    },
    "rezerwacje-online": {
      name: "Rezerwacje online",
      badge: "Polecany pakiet",
      benefit: "Przyjmuj rezerwacje również po godzinach.",
      priceCaption: sharedPriceCaptionPl,
      idealFor: "Restauracje, pensjonaty, salony i firmy przyjmujące rezerwacje.",
      cardBenefits: [
        "Wszystko z pakietu Profesjonalna strona.",
        "Rezerwacje online dostępne przez całą dobę.",
        "Kalendarz dostępnych terminów.",
        "Automatyczne potwierdzenia e-mail.",
        "Odwoływanie i zmiana terminów.",
        "Połączenie z Kalendarzem Google.",
      ],
      includes: [
        "Zakres pakietu Profesjonalna strona",
        "System rezerwacji 24/7",
        "Kalendarz dostępności",
        "Potwierdzenia e-mail",
        "Odwołanie i zmiana terminu",
        "Kalendarz Google",
      ],
      excludes: ["Płatności online", "Konta klientów", "Przypomnienia e-mail", "Newsletter i statystyki"],
      cta: "Chcę rezerwacje online",
    },
    "biznes-online": {
      name: "Biznes online",
      benefit: "Sprzedawaj online i docieraj do nowych klientów.",
      priceCaption: sharedPriceCaptionPl,
      idealFor: "Rozwijające się firmy potrzebujące płatności, zamówień lub zaliczek oraz dodatkowej automatyzacji.",
      cardBenefits: [
        "Wszystko z pakietu Rezerwacje online.",
        "Zamówienia online lub pobieranie zaliczek.",
        "Wygodne płatności internetowe.",
        "Strona dostępna w dwóch językach.",
        "Newsletter i strony promocyjne.",
        "Statystyki odwiedzin i sprzedaży.",
      ],
      includes: [
        "Zakres pakietu Rezerwacje online",
        "Zamówienia online lub płatności zaliczkowe",
        "Płatności internetowe",
        "Jeden dodatkowy język",
        "Newsletter i promocje",
        "Statystyki działań klientów",
      ],
      excludes: ["Pełny katalog sklepu (można dodać)", "Natywne aplikacje mobilne", "Pełna integracja z systemem hotelowym / kasowym"],
      cta: "Chcę rozwijać biznes",
    },
  },
  modules: {
    bookings: {
      label: "Rezerwacje online",
      description:
        "Kalendarz, samodzielne rezerwacje 24/7, potwierdzenie e-mail, odwołanie i zmiana terminu oraz Kalendarz Google.",
    },
    payments: {
      label: "Płatności online",
      description:
        "Płatności za usługi, konsultacje i zaliczki. Opłaty transakcyjne operatora są poza zakresem.",
      shopContextNote:
        "Checkout produktów jest już w sklepie. Ten dodatek obejmuje płatności za usługi i konsultacje.",
    },
    shop: {
      label: "Sklep internetowy",
      description:
        "Katalog, dostawa cyfrowa, samodzielna sprzedaż produktów i checkout produktów.",
      ordersIncludedNote: "Część zamówień i zaliczek jest już w projekcie.",
      ordersAlreadyAddedNote: "Część zamówień i zaliczek jest już w projekcie.",
    },
    orders: {
      label: "Zamówienia i zaliczki",
      description: "Zamówienia lub zaliczki bez katalogu produktów.",
    },
    languages: {
      label: "Dodatkowe języki",
      description:
        "Język podstawowy jest w pakiecie prezentacji. Cena za każdy dodatkowy język poza zakresem pakietu. Tłumaczenia dostarczasz Ty, chyba że ustalimy inaczej.",
    },
    video: {
      label: "Konsultacje wideo i audio",
      description:
        "Konsultacje wideo i audio w ramach Twojej strony lub aplikacji. Integracja z zewnętrznym dostawcą — bez własnej infrastruktury i bez osobnej ceny za audio.",
    },
    chat: {
      label: "Czat z klientami",
      description: "Bezpośrednia komunikacja z klientami w panelu, w ramach istniejącego obszaru klienta.",
    },
    newsletter: {
      label: "Newsletter",
      description:
        "Regularny kontakt z klientami i promocje. Integracja dostawcy, formularz zapisu, podstawowy szablon i konfiguracja startowa.",
    },
    blog: {
      label: "Blog i artykuły",
      description:
        "Budowanie zaufania i widoczności eksperckiej treścią. Struktura bloga, układ artykułów, kategorie i podstawowe zarządzanie treścią.",
    },
    accounts: {
      label: "Konta klientów",
      description:
        "Historia wizyt, zakupów i danych w jednym miejscu. Rejestracja, logowanie, profil i podstawowe funkcje konta.",
    },
    notifications: {
      label: "Automatyczne powiadomienia",
      description:
        "Przypomnienia e-mail i dodatkowe wiadomości (zmiana, anulowanie). Opłaty operatora SMS są poza zakresem.",
    },
    analytics: {
      label: "Statystyki i raporty",
      description: "Wgląd w to, skąd przychodzą klienci i co działa. Integracja analityki, śledzenie konwersji i podstawowe raporty.",
    },
    integrations: {
      label: "Indywidualne integracje",
      description:
        "CRM, operatorzy płatności lub kalendarze inne niż Kalendarz Google. Kalendarz Google należy wyłącznie do rezerwacji.",
    },
    visitPackages: {
      label: "Pakiety wizyt",
      description:
        "Sprzedaż pakietów sesji, w tym obsługa zwrotów i reklamacji dla tych zakupów.",
    },
    customFeatures: {
      label: "Funkcje na zamówienie",
      description: "Dedykowane funkcje dopasowane do Twojego modelu pracy — wyceniane indywidualnie w podanym zakresie.",
    },
  },
  collaborationBenefits: [
    {
      title: "Indywidualny projekt",
      body: "Rozwiązanie dopasowane do Twojej marki, działalności i potrzeb klientów.",
    },
    {
      title: "Przejrzyste koszty",
      body: "Zakres projektu i jego cena są ustalane przed rozpoczęciem współpracy.",
    },
    {
      title: "Pomoc w obsłudze",
      body: "Pokażę Ci, jak korzystać z Twojej nowej strony i jej funkcji.",
    },
    {
      title: "Wsparcie techniczne",
      body: "Możliwość dalszej współpracy również po uruchomieniu projektu.",
    },
    {
      title: "Szybkość i wygoda",
      body: "Strona projektowana z myślą o szybkim działaniu i wygodzie na telefonie i komputerze.",
    },
    {
      title: "Możliwość rozbudowy",
      body: "Twoja strona może rozwijać się razem z Twoją firmą.",
    },
  ],
  maintenance: {
    title: "Twoja strona działa. Ja mogę zadbać o resztę.",
    intro: "Nie musisz samodzielnie zajmować się techniczną stroną witryny. Opcjonalne pakiety wsparcia — do publikacji po akceptacji.",
    plans: {
      basic: {
        name: "Opieka Basic",
        priceNote: "149 zł / mies. netto",
        bullets: ["Monitoring działania strony", "Aktualizacje techniczne", "Kopie zapasowe, jeśli dotyczy", "Podstawowa pomoc techniczna"],
      },
      plus: {
        name: "Opieka Plus",
        priceNote: "299 zł / mies. netto",
        bullets: ["Zakres pakietu Basic", "Drobne zmiany treści", "Pomoc w obsłudze strony", "Priorytetowe wsparcie w ustalonych godzinach"],
      },
      pro: {
        name: "Opieka Pro",
        priceNote: "599 zł / mies. netto",
        bullets: ["Zakres pakietu Plus", "Ustalony czas prac rozwojowych", "Monitorowanie wydajności", "Bieżące usprawnienia strony"],
      },
    },
    unpublishedNote:
      "Szczegóły planów opieki udostępnimy po wewnętrznej akceptacji — zapytaj, jeśli potrzebujesz wyceny już teraz.",
  },
  processSteps: [
    {
      title: "Rozmawiamy o Twoim biznesie",
      body: "Poznaję Twoje potrzeby, cele i sposób działania. Wspólnie ustalamy, jakie rozwiązanie będzie odpowiednie.",
    },
    {
      title: "Ustalamy zakres i cenę",
      body: "Otrzymujesz szczegółowy zakres projektu, konkretną cenę oraz przewidywany termin realizacji.",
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
      body: "Publikuję projekt, pokazuję jak z niego korzystać i przekazuję niezbędne materiały.",
    },
  ],
  processSupport:
    "Nie musisz znać się na technologii ani mieć gotowej specyfikacji. Wystarczy, że opowiesz mi o swojej firmie i jej potrzebach.",
  roi: {
    title: "Kiedy może zwrócić się Twoja inwestycja?",
    intro: "Sprawdź, jak dodatkowe rezerwacje, zamówienia lub konsultacje mogą wpłynąć na przychody Twojej firmy.",
    projectCostLabel: "Koszt projektu (zł)",
    averageValueLabel: "Średnia wartość wizyty lub zamówienia (zł)",
    extraCustomersLabel: "Liczba dodatkowych klientów miesięcznie",
    marginLabel: "Marża po kosztach bezpośrednich (%)",
    monthlyMaintenanceLabel: "Miesięczne koszty utrzymania rozwiązania (zł)",
    monthlyRevenueLabel: "Szacowany dodatkowy przychód miesięczny",
    annualRevenueLabel: "Szacowany dodatkowy przychód roczny",
    monthlyProfitLabel: "Miesięczna kwota po kosztach utrzymania",
    paybackLabel: "Szacowany okres zwrotu inwestycji",
    noReturnMessage: "Przy podanych założeniach inwestycja nie generuje dodatniego zwrotu.",
    disclaimer:
      "Kalkulator przedstawia symulację opartą na wprowadzonych założeniach, a nie prognozę ani gwarancję wyników. Nie uwzględnia podatków i innych kosztów, które nie zostały wprowadzone.",
  },
  ongoingCosts: {
    title: "Jednorazowo i na bieżąco — bez niespodzianek",
    intro: "Wyraźnie rozdzielam koszty realizacji projektu od opłat, które mogą pojawić się po uruchomieniu.",
    items: [
      {
        title: "Jednorazowy koszt realizacji",
        body: "Obejmuje stworzenie i uruchomienie strony lub aplikacji w uzgodnionym zakresie. To kwota z karty pakietu.",
      },
      {
        title: "Domena i hosting",
        body: "Zwykle opłaty roczne lub miesięczne u rejestratora domen i dostawcy hostingu. Pomogę wybrać rozwiązanie i skonfigurować.",
      },
      {
        title: "Usługi zewnętrzne",
        body: "Np. operator płatności, SMS, poczta transakcyjna, wideo — według cennika dostawców i faktycznego użycia.",
      },
      {
        title: "Opcjonalna opieka techniczna",
        body: "Nie jest obowiązkowa. Jeśli chcesz, mogę przejąć aktualizacje, monitoring i drobne zmiany po uruchomieniu.",
      },
    ],
  },
  faq: [
    {
      question: "Czy muszę znać się na tworzeniu stron internetowych?",
      answer:
        "Nie. Pomogę Ci wybrać odpowiednie rozwiązanie, a wszystkie kwestie techniczne omówimy w prosty i zrozumiały sposób.",
    },
    {
      question: "Czy mogę zmienić zakres wybranego pakietu?",
      answer: "Tak. Pakiety stanowią punkt wyjścia. Możemy dopasować funkcje do Twoich potrzeb i budżetu.",
    },
    {
      question: "Ile trwa realizacja projektu?",
      answer:
        "Termin zależy od zakresu i stopnia złożoności projektu. Przewidywany czas realizacji otrzymasz wraz z indywidualną ofertą.",
    },
    {
      question: "Czy po stworzeniu strony muszę płacić abonament?",
      answer:
        "Opieka techniczna jest opcjonalna. Niektóre rozwiązania mogą jednak wymagać opłat za hosting, domenę lub zewnętrzne usługi. Wszystkie przewidywane koszty omówimy przed rozpoczęciem współpracy.",
    },
    {
      question: "Czy mogę samodzielnie zmieniać treści na stronie?",
      answer: "Tak, jeśli projekt obejmuje system zarządzania treścią. Pokażę Ci, jak z niego korzystać.",
    },
    {
      question: "Czy moja strona będzie działać na telefonie?",
      answer: "Tak. Strony projektuję z myślą o wygodnym korzystaniu na telefonach, tabletach i komputerach.",
    },
    {
      question: "Czy mogę rozbudować stronę w przyszłości?",
      answer: "W większości przypadków tak. Możliwości rozbudowy zależą od wybranej architektury i zakresu projektu.",
    },
    {
      question: "Co z domeną, hostingiem i własnością strony?",
      answer:
        "Warunki dotyczące domeny, hostingu, dostępu do kodu i praw do projektu ustalamy przed rozpoczęciem współpracy.",
    },
    {
      question: "Czy zajmujesz się również RODO i bezpieczeństwem?",
      answer:
        "Mogę wdrożyć uzgodnione funkcje techniczne związane z bezpieczeństwem i prywatnością. Szczegółowe wymagania prawne wymagają indywidualnej oceny.",
    },
    {
      question: "Co jeśli nie wiem, którego pakietu potrzebuję?",
      answer:
        "Nie musisz wybierać pakietu przed kontaktem. Opowiedz mi o swojej działalności, a pomogę Ci znaleźć odpowiednie rozwiązanie.",
    },
  ],
  faqSectionTitle: "Najczęściej zadawane pytania",
  whySectionTitle: "Dlaczego warto ze mną współpracować?",
  processSectionTitle: "Jak wygląda współpraca?",
  showcase: {
    title: "Zobacz, co mogę dla Ciebie stworzyć",
    subtitle: "Żywe produkty z portfolio — możesz je sprawdzić sam.",
    viewProject: "Zobacz projekt",
  },
  showcaseProjects: {
    hekomimoto: {
      description:
        "Strona lokalnej marki motoryzacyjnej — oferta, kontakt i budowanie zaufania klientów, którzy szukają usług w internecie.",
    },
    "dieta-na-codzien": {
      description:
        "Gabinet specjalisty online — rezerwacje wizyt, sklep z materiałami i panel klienta w jednym spójnym rozwiązaniu.",
    },
    "hotel-worker": {
      description:
        "Indywidualna aplikacja biznesowa — upraszcza codzienną pracę zespołu i pokazuje, jak wygląda rozwiązanie szyte na miarę.",
    },
  },
  closing: {
    title: "Nie wiesz, od czego zacząć?",
    body: "Nie musisz znać się na technologii ani wiedzieć, jakie funkcje będą Ci potrzebne. Opowiedz mi o swoim biznesie, a wspólnie znajdziemy rozwiązanie dopasowane do Twoich potrzeb i budżetu.",
    supporting: "Bez zobowiązań. Najpierw rozmowa, później decyzja.",
    primaryCta: "Porozmawiajmy",
    secondaryCta: "Pobierz ofertę PDF",
  },
  enquirePrefill: {
    defaultProjectType: "Strona / aplikacja — oferta pwlo.dev",
    projectType: ({ packageName }) =>
      packageName ? `Oferta: ${packageName}` : "Oferta współpracy — pwlo.dev",
    message: ({ categoryId, packageName, priceLabel, moduleIds }) => {
      const category = categoryId === "specialists" ? "specjaliści" : "lokalny biznes";
      const lines = [
        `Dzień dobry,`,
        ``,
        `Interesuje mnie oferta (${category})${packageName ? ` — pakiet «${packageName}»` : ""}.`,
      ];
      if (priceLabel) {
        lines.push(`Orientacyjna cena realizacji: ${priceLabel}.`);
      }
      if (moduleIds?.length) {
        lines.push(`Dodatkowe funkcje do omówienia: ${moduleIds.join(", ")}.`);
      }
      lines.push(``, `Proszę o krótką rozmowę i wycenę.`, `Pozdrawiam`);
      return lines.join("\n");
    },
  },
  pdf: {
    netPricesNote: "Ceny netto",
    footerLeft: "Paweł Jan Włodarczyk · Garmisch-Partenkirchen, DE · Poznań, PL",
    footerRight: "pwlo.dev · zapytania o pakiety",
    comparisonPageTitle: "Porównanie pakietów",
    modulesPageTitle: "Opcjonalne funkcje",
    ongoingPageTitle: "Koszty po uruchomieniu",
    whyPageTitle: "Dlaczego warto współpracować",
    processPageTitle: "Jak wygląda współpraca",
    contactLine: "Kontakt: pwlo.dev · contact@pwlo.dev",
    legalDisclaimer:
      "Ceny oraz zakres usług przedstawione na stronie mają charakter orientacyjny i nie stanowią wiążącej oferty handlowej. Ostateczny zakres projektu, cena, termin realizacji oraz warunki współpracy zostaną ustalone indywidualnie z klientem i określone w umowie. Wiążące ustalenia zawarte będą w podpisanej umowie.",
  },
  showcaseProjectIds: ["hekomimoto", "dieta-na-codzien", "hotel-worker"],
};

const enCopy: OfferCopy = {
  ...plCopy,
  eyebrow: "Collaboration offer",
  intro: {
    headline: "You grow your business. I handle the technology.",
    description:
      "Whether you need a professional website, booking system, online shop, or your own app, I'll help you build something tailored to your needs.",
    supporting: "A tailored project means flexibility and room to grow.",
  },
  pricingNote:
    "Prices are indicative. You'll get an exact quote after we agree on scope. Hosting, domain, and third-party services are priced separately.",
  savePdf: "Save offer as PDF",
  cta: "Ask about this package",
  ctaClosing: "Tell me about your project",
  idealForLabel: "Ideal for",
  showDetailsLabel: "See full feature scope",
  hideDetailsLabel: "Hide details",
  includesLabel: "Full scope",
  excludesLabel: "Recommended add-ons",
  modulesTitle: "Your business. Your solution.",
  modulesSubtitle:
    "Every business works differently. You don't have to pay for features you don't need. We can adapt a package or build something custom.",
  modulesAddonsNote:
    "Add-on prices are full net ranges (min–max). The project estimate adds the full range of each selected add-on — not only the minimum.",
  modulesSelectedSummary: (labels) =>
    labels.length > 0
      ? `Selected extra features: ${labels.join(", ")}`
      : "Selected extra features: none",
  modulesClearLabel: "Clear selection",
  modulesEnquireLabel: "Let's design your solution",
  selectPackageCta: "Choose this package",
  selectedPackageCta: "Selected package",
  selectedPackageBadge: "Selected",
  customProject: {
    title: "Tailored project",
    description:
      "You build the scope from scratch. The price is the landing base plus add-ons, with no package discount.",
    priceLabel: "300 – 400 EUR",
    cta: "Choose tailored project",
    selectedCta: "Tailored project selected",
    configuratorIntro:
      "You build the scope from scratch. The price is the landing base plus add-ons, with no package discount.",
    landingName: "Landing page",
    landingPriceCaption: "Base · net",
    landingIncludes: [
      "One screen",
      "One offer",
      "One contact form",
      "Works on mobile",
      "Basic Google visibility",
      "Location map",
      "Opening hours",
      "FAQ",
      "Subpages",
      "Gallery",
    ],
    landingExcludes: [],
    landingLockedLabel: "Project base",
    cheaperPackageBanner: ({ packageName, packagePathLabel, savingLabel }) =>
      `This scope is cheaper as ${packageName}: ${packagePathLabel}. You save ${savingLabel}. The package also includes a fuller site than a landing.`,
  },
  moduleState: {
    available: "Add to project",
    selected: "Selected",
    included: "In package",
    bundled: "Included",
    blocked: "Unavailable",
  },
  moduleBundledBy: (sourceLabel) =>
    sourceLabel.toLowerCase().includes("shop")
      ? "Included with the shop"
      : `Included with: ${sourceLabel}`,
  moduleRequiresBookings: "Available together with online bookings.",
  moduleFromPriceLabel: (priceLabel) => priceLabel,
  moduleLanguageQtyLabel: (count) => (count === 1 ? "1 language" : `${count} languages`),
  moduleLanguageDecrease: "Decrease languages",
  moduleLanguageIncrease: "Increase languages",
  includedModulesNotice: (labels) =>
    labels.length === 1
      ? `${labels[0]} is already included in your configuration.`
      : `${labels.join(", ")} are already included in your configuration.`,
  projectSummary: {
    title: "Your configuration",
    categoryLabel: "Category",
    packageLabel: "Selected package",
    basePriceLabel: "Package price (net)",
    customPriceLabel: "Custom quote",
    extrasLabel: "Selected extra features",
    extrasDisclaimer: "Add-on prices are full net ranges. Final quote depends on scope.",
    estimateLabel: "Estimated project cost",
    estimateCustomNote:
      "For a custom project I’ll prepare a dedicated quote. Add-ons below are indicative net ranges.",
    estimateHint: "Estimate = package price range + full ranges of selected extras (net).",
    removeExtra: "Remove",
    primaryCta: "Let's design your solution",
    changePackageCta: "Change package",
    clearCta: "Clear selection",
    noPackage: "No package selected",
  },
  stickyBar: {
    totalLabel: "Total with add-ons",
    enquireCta: "Continue to enquiry",
    extras: (count) => (count === 1 ? "1 extra" : `${count} extras`),
    noExtras: "no add-ons",
  },
  enquiry: {
    title: "Project enquiry",
    summaryTitle: "Your configuration",
    editConfiguration: "Edit configuration",
    fullName: "Full name",
    email: "Email",
    company: "Company (optional)",
    phone: "Phone (optional)",
    industry: "Industry (optional)",
    domainSection: "Website / domain",
    domainExisting: "I already have a site",
    domainNew: "I need a new site",
    domainUnsure: "Not sure yet",
    domainExistingInput: "Current website address",
    projectIntent: "What do you want to change?",
    projectIntentOptions: {
      redesign: "New look / rebuild",
      extend: "Add features",
      migrate: "Move to new tech",
      maintenance: "Maintenance and fixes",
      other: "Other",
    },
    domainNewInput: "Preferred domain (optional)",
    domainUnsureHelper: "We'll help you choose on a first call.",
    message: "Additional message (optional)",
    messagePlaceholder: "Briefly describe goals, timing, or questions…",
    preferredDeadline: "Preferred start timing",
    deadlineOptions: ["As soon as possible", "Within 1–2 months", "3+ months", "To be agreed"],
    budgetRange: "Indicative budget",
    budgetOptions: ["Up to €2,500", "€2,500 – €6,000", "€6,000 – €12,000", "Above €12,000", "To be agreed"],
    submit: "Send project enquiry",
    sending: "Sending…",
    successTitle: "Thank you!",
    successBody: "We received your enquiry and will get back to you soon.",
    errorBody: "Could not send the form. Please try again.",
    configCategory: "Category",
    configPackage: "Package",
    configExtras: "Add-ons",
    configNoExtras: "No add-ons",
    customProjectLabel: "Tailored project",
    indicativePriceNote: "Indicative (net)",
  },
  comparisonTitle: "Compare packages",
  comparisonToggleShow: "Expand comparison table",
  comparisonToggleHide: "Collapse comparison table",
  comparisonFeatureLabels: comparisonFeatureLabelsEn,
  comparisonValueLabels: {
    included: "Included",
    excluded: "Not in package",
    addon: "add-on",
  },
  categorySwitcherAria: "Offer categories",
  categories: {
    specialists: {
      label: "For specialists",
      title: "Focus on clients. I'll handle the technology.",
      description:
        "From a professional website to your own consulting platform — grow your practice without wrestling with tech.",
      recommendation: "For psychologists, dietitians, therapists, trainers, consultants, and independent experts.",
    },
    "local-business": {
      label: "For local business",
      title: "More clients. Less daily admin.",
      description:
        "Choose a solution that helps you win customers, take bookings, and grow online sales.",
      recommendation: "For restaurants, cafés, guesthouses, salons, and local service businesses.",
    },
  },
  packages: {
    "moja-wizytowka": {
      name: "My profile site",
      benefit: "Build a professional image and trust.",
      priceCaption: sharedPriceCaptionEn,
      idealFor: "Specialists starting or growing their practice.",
      cardBenefits: [
        "A professional presentation of you.",
        "A clear offer of your services.",
        "Experience and qualifications.",
        "Contact form and FAQ.",
        "Location map, opening hours, and quick phone or WhatsApp contact.",
        "Basic Google visibility.",
      ],
      includes: [
        "Professional website",
        "Services and how-we-work presentation",
        "Sections: about me, offer, contact, FAQ",
        "Contact form",
        "Location map, opening hours, phone / WhatsApp",
        "Basic Google visibility",
      ],
      excludes: ["Online shop", "Online payments", "Appointment bookings", "Self-serve content editing (blog)"],
      cta: "I want my own site",
    },
    "moja-marka": {
      name: "My brand & shop",
      benefit: "Earn beyond one-to-one sessions.",
      priceCaption: sharedPriceCaptionEn,
      idealFor: "Specialists selling e-books, plans, and digital products.",
      cardBenefits: [
        "Everything from My profile site.",
        "A separate path: sell materials, without appointment bookings.",
        "Your own blog and digital product catalog.",
        "Automatic delivery of purchased materials.",
        "Payments for digital products (via the shop).",
        "Client accounts and self-serve content management.",
      ],
      includes: [
        "My profile site scope",
        "Blog with articles",
        "Shop with catalog and digital delivery",
        "Payments for digital products in the shop",
        "Client accounts",
        "Self-serve site and shop management",
      ],
      excludes: ["Appointment bookings", "Payments for services and consultations", "Appointment reminders", "Video consultations"],
      cta: "I want to sell online",
    },
    "moj-gabinet": {
      name: "My online practice",
      badge: "Recommended package",
      benefit: "Less admin, more time for clients.",
      priceCaption: sharedPriceCaptionEn,
      idealFor: "Psychologists, therapists, dietitians, trainers, and consultants.",
      cardBenefits: [
        "Everything from My profile site.",
        "24/7 self-booking and appointment calendar.",
        "Google Calendar, email confirmation, cancel and reschedule.",
        "Email appointment reminders.",
        "Payments for consultations and client accounts.",
        "No shop or blog — add them as extras if needed.",
      ],
      includes: [
        "My profile site scope",
        "Online bookings and cancellation rules",
        "Appointment calendar and Google Calendar",
        "Email confirmations and reminders",
        "Payments for consultations",
        "Client accounts with visit history",
      ],
      excludes: ["Online shop", "Blog", "Private in-app chat", "Video consultations in the panel"],
      cta: "I want an online practice",
    },
    "moja-platforma": {
      name: "My platform",
      benefit: "Run consultations in your own app.",
      priceCaption: sharedPriceCaptionEn,
      idealFor: "Specialists who need a complete solution tailored to their working model.",
      cardBenefits: [
        "Everything from My online practice.",
        "Private communication with clients.",
        "Video and audio consultations.",
        "Consultation package sales.",
        "Payments, refunds, and complaints handling for packages.",
        "Custom app features.",
      ],
      includes: [
        "My online practice scope",
        "Client panel with messaging",
        "Video and audio consultations (external integration)",
        "Multi-visit packages",
        "Refunds and complaints handling (as agreed)",
        "Custom features",
      ],
      excludes: ["Multi-person white-label platform", "Native iOS / Android apps"],
      cta: "I want my own platform",
    },
    wizytowka: {
      name: "Business card site",
      benefit: "Get found online.",
      priceCaption: sharedPriceCaptionEn,
      idealFor: "Small businesses and new local services.",
      cardBenefits: [
        "A professional website for your business.",
        "A clear presentation of services or menu.",
        "Contact details, location map, and opening hours.",
        "Quick phone or WhatsApp contact.",
        "Comfortable use on phone and desktop.",
        "Basic Google visibility.",
      ],
      includes: [
        "Professional business website",
        "Services / menu presentation",
        "Location map, hours, and contact details",
        "Contact form",
        "Mobile-friendly layout",
        "Cookie banner and basic privacy setup",
      ],
      excludes: ["Self-serve gallery editing", "Online bookings", "Shop and payments", "Two language versions"],
      cta: "I want my own site",
    },
    "profesjonalna-strona": {
      name: "Professional website",
      benefit: "Stand out from competitors.",
      priceCaption: sharedPriceCaptionEn,
      idealFor: "Businesses that need a full presentation and do not need online bookings yet.",
      cardBenefits: [
        "Everything from Business card site.",
        "Separate pages for services, menu, or rooms.",
        "A professional photo gallery.",
        "Client reviews and company strengths.",
        "Local Google visibility optimization.",
        "Self-serve content editing.",
      ],
      includes: [
        "Business card site scope",
        "Multi-page site (menu, rooms, services)",
        "Photo gallery",
        "Client reviews and social media",
        "Local Google visibility",
        "Self-serve content management",
      ],
      excludes: ["Online bookings with calendar", "Online payments", "Realtime table/room management"],
      cta: "I want to stand out",
    },
    "rezerwacje-online": {
      name: "Online bookings",
      badge: "Recommended package",
      benefit: "Take bookings after hours too.",
      priceCaption: sharedPriceCaptionEn,
      idealFor: "Restaurants, guesthouses, salons, and businesses that take bookings.",
      cardBenefits: [
        "Everything from Professional website.",
        "Online bookings available around the clock.",
        "Availability calendar.",
        "Automatic email confirmations.",
        "Cancel and reschedule.",
        "Google Calendar connection.",
      ],
      includes: [
        "Professional website scope",
        "24/7 booking system",
        "Availability calendar",
        "Email confirmations",
        "Cancel and reschedule",
        "Google Calendar",
      ],
      excludes: ["Online payments", "Client accounts", "Email reminders", "Newsletter and analytics"],
      cta: "I want online bookings",
    },
    "biznes-online": {
      name: "Online business",
      benefit: "Sell online and reach new customers.",
      priceCaption: sharedPriceCaptionEn,
      idealFor: "Growing businesses that need payments, orders or deposits, plus extra automation.",
      cardBenefits: [
        "Everything from Online bookings.",
        "Online orders or deposits.",
        "Convenient online payments.",
        "Site available in two languages.",
        "Newsletter and promo pages.",
        "Visit and sales analytics.",
      ],
      includes: [
        "Online bookings scope",
        "Online orders or deposit payments",
        "Online payments",
        "One extra language",
        "Newsletter and promotions",
        "Customer activity analytics",
      ],
      excludes: ["Full shop catalog (can be added)", "Native mobile apps", "Full hotel / POS system integration"],
      cta: "I want to grow online",
    },
  },
  modules: {
    bookings: {
      label: "Online bookings",
      description:
        "Calendar, 24/7 self-booking, email confirmation, cancel/reschedule, and Google Calendar.",
    },
    payments: {
      label: "Online payments",
      description: "Payments for services, consultations, and deposits. Provider fees are outside the price.",
      shopContextNote:
        "Product checkout is already in the shop. This add-on is for services and consultations.",
    },
    shop: {
      label: "Online shop",
      description: "Catalog, digital delivery, self-serve products, and product checkout.",
      ordersIncludedNote: "The order/deposit part is already in the project.",
      ordersAlreadyAddedNote: "The order/deposit part is already in the project.",
    },
    orders: {
      label: "Orders & deposits",
      description: "Orders or deposits without a product catalog.",
    },
    languages: {
      label: "Extra languages",
      description:
        "The base language is included in the presentation tier. Price is per extra language beyond the package. You provide translations unless we agree otherwise.",
    },
    video: {
      label: "Video and audio consultations",
      description:
        "Video and audio consultations within your site or app via an external provider — no separate audio price.",
    },
    chat: {
      label: "Client chat",
      description: "Direct messaging in the client area.",
    },
    newsletter: {
      label: "Newsletter",
      description: "Stay in touch and promote offers.",
    },
    blog: {
      label: "Blog & articles",
      description: "Build trust with helpful content.",
    },
    accounts: {
      label: "Client accounts",
      description: "History of visits and purchases in one place.",
    },
    notifications: {
      label: "Automated notifications",
      description:
        "Email reminders and extra messages (change, cancellation). SMS operator fees are outside the price.",
    },
    analytics: {
      label: "Stats & reports",
      description: "See what brings clients and what works.",
    },
    integrations: {
      label: "Custom integrations",
      description:
        "CRM, payment providers, or calendars other than Google Calendar. Google Calendar belongs to bookings only.",
    },
    visitPackages: {
      label: "Visit packages",
      description: "Selling bundles of sessions, including refunds and complaints for those purchases.",
    },
    customFeatures: {
      label: "Custom features",
      description: "Bespoke features for your workflow — quoted within the listed range.",
    },
  },
  collaborationBenefits: [
    { title: "Custom project", body: "Shaped around your brand, business, and clients." },
    { title: "Transparent costs", body: "Scope and price are agreed before work starts." },
    { title: "Hands-on guidance", body: "I'll show you how to use your new site and its features." },
    { title: "Technical support", body: "Ongoing collaboration after launch if you need it." },
    { title: "Speed & convenience", body: "Fast, comfortable experience on phones and desktops." },
    { title: "Room to grow", body: "Your site can evolve with your business." },
  ],
  processSteps: [
    { title: "We talk about your business", body: "I learn your goals and how you work. We pick the right solution together." },
    { title: "We agree scope and price", body: "You get a clear scope, fixed quote, and expected timeline." },
    { title: "I design and build", body: "I create your site or app and consult you on key decisions." },
    { title: "You review and approve", body: "You check the result, share feedback, and approve before go-live." },
    { title: "We launch", body: "I publish the project and show you how to use it." },
  ],
  processSupport: "You don't need a spec or tech knowledge — just tell me about your business and needs.",
  roi: {
    ...plCopy.roi,
    title: "When might your investment pay back?",
    intro: "See how extra bookings, orders, or sessions could affect your revenue.",
    projectCostLabel: "Project cost",
    averageValueLabel: "Average visit or order value",
    extraCustomersLabel: "Additional customers per month",
    marginLabel: "Contribution margin (%)",
    monthlyMaintenanceLabel: "Monthly running costs",
    monthlyRevenueLabel: "Estimated extra monthly revenue",
    annualRevenueLabel: "Estimated extra annual revenue",
    monthlyProfitLabel: "Monthly amount after running costs",
    paybackLabel: "Estimated payback period",
    noReturnMessage: "With these assumptions the investment does not show a positive return.",
    disclaimer:
      "This is a simulation based on your inputs — not a forecast or guarantee. Taxes and other costs are not included unless you enter them.",
  },
  ongoingCosts: {
    title: "One-time and ongoing — no surprises",
    intro: "I separate project delivery costs from fees that may continue after launch.",
    items: [
      { title: "One-time delivery", body: "Building and launching your site or app in the agreed scope — the package price." },
      { title: "Domain & hosting", body: "Usually recurring fees to your registrar and host. I can help you choose and set them up." },
      { title: "Third-party services", body: "Payment provider, SMS, email, video — billed by vendors based on usage." },
      { title: "Optional care plan", body: "Not required. I can handle updates, monitoring, and small changes after launch if you want." },
    ],
  },
  faq: [
    {
      question: "Do I need to know how to build websites?",
      answer:
        "No. I will help you choose the right solution, and we will discuss every technical detail in plain language.",
    },
    {
      question: "Can I change the scope of a selected package?",
      answer: "Yes. Packages are a starting point. We can adjust features to your needs and budget.",
    },
    {
      question: "How long does a project take?",
      answer:
        "The timeline depends on scope and complexity. You will get an expected delivery time with your individual offer.",
    },
    {
      question: "Do I have to pay a subscription after the site is built?",
      answer:
        "Technical care is optional. Some solutions may still need fees for hosting, domain, or third-party services. We discuss all expected costs before we start.",
    },
    {
      question: "Can I edit the content on the site myself?",
      answer: "Yes, if the project includes a content management system. I will show you how to use it.",
    },
    {
      question: "Will my site work on a phone?",
      answer: "Yes. I design sites to work comfortably on phones, tablets, and computers.",
    },
    {
      question: "Can I expand the site later?",
      answer: "In most cases yes. Expansion options depend on the chosen architecture and project scope.",
    },
    {
      question: "What about the domain, hosting, and ownership of the site?",
      answer:
        "Terms for the domain, hosting, code access, and project rights are agreed before we start working together.",
    },
    {
      question: "Do you also handle GDPR and security?",
      answer:
        "I can implement agreed technical features related to security and privacy. Detailed legal requirements need an individual assessment.",
    },
    {
      question: "What if I do not know which package I need?",
      answer:
        "You do not need to choose a package before contacting me. Tell me about your business and I will help you find the right solution.",
    },
  ],
  faqSectionTitle: "Frequently asked questions",
  whySectionTitle: "Why work with me?",
  processSectionTitle: "How we work",
  showcase: {
    title: "See what I can build for you",
    subtitle: "Live portfolio products you can verify yourself.",
    viewProject: "View project",
  },
  showcaseProjects: {
    hekomimoto: {
      description: "Local automotive brand site — services, contact, and trust for customers searching online.",
    },
    "dieta-na-codzien": {
      description: "Specialist practice online — bookings, digital products, and client area in one product.",
    },
    "hotel-worker": {
      description: "Custom business app — simplifies daily team work and shows a tailored solution.",
    },
  },
  closing: {
    title: "Not sure where to start?",
    body: "You don't need to know the tech stack. Tell me about your business and we'll find a fit for your needs and budget.",
    supporting: "No obligation. Conversation first, decision later.",
    primaryCta: "Let's talk",
    secondaryCta: "Download offer PDF",
  },
  enquirePrefill: {
    defaultProjectType: "Website / app — pwlo.dev offer",
    projectType: ({ packageName }) =>
      packageName ? `Offer: ${packageName}` : "Collaboration offer — pwlo.dev",
    message: ({ categoryId, packageName, priceLabel, moduleIds }) => {
      const category = categoryId === "specialists" ? "specialists" : "local business";
      const lines = [
        `Hello,`,
        ``,
        `I'm interested in the offer (${category})${packageName ? ` — package «${packageName}»` : ""}.`,
      ];
      if (priceLabel) lines.push(`Indicative project cost: ${priceLabel}.`);
      if (moduleIds?.length) lines.push(`Features to discuss: ${moduleIds.join(", ")}.`);
      lines.push(``, `I'd like a short call and quote.`, `Best regards`);
      return lines.join("\n");
    },
  },
  pdf: {
    netPricesNote: "Net prices",
    footerLeft: plCopy.pdf.footerLeft,
    footerRight: "pwlo.dev · package inquiries",
    comparisonPageTitle: "Package comparison",
    modulesPageTitle: "Optional features",
    ongoingPageTitle: "Ongoing costs",
    whyPageTitle: "Why collaborate",
    processPageTitle: "How we work",
    contactLine: "Contact: pwlo.dev · contact@pwlo.dev",
    legalDisclaimer:
      "The prices and service descriptions displayed on this website are indicative only and do not constitute a binding offer. The final project scope, price, delivery timeline and other terms will be agreed individually with the client and documented in the contract. The signed contract will be the binding agreement.",
  },
};

const deCopy: OfferCopy = {
  ...enCopy,
  selectPackageCta: "Dieses Paket wählen",
  selectedPackageCta: "Gewähltes Paket",
  selectedPackageBadge: "Gewählt",
  excludesLabel: "Empfohlene Zusätze",
  customProject: {
    title: "Projekt nach Maß",
    description:
      "Sie stellen den Umfang von Grund auf zusammen. Der Preis ist Basis plus Zusätze — ohne Paketrabatt.",
    priceLabel: "300 – 400 EUR",
    cta: "Projekt nach Maß wählen",
    selectedCta: "Projekt nach Maß gewählt",
    configuratorIntro:
      "Sie stellen den Umfang von Grund auf zusammen. Der Preis ist Basis plus Zusätze — ohne Paketrabatt.",
    landingName: "Landingpage",
    landingPriceCaption: "Basis · netto",
    landingIncludes: [
      "Ein Screen",
      "Ein Angebot",
      "Ein Kontaktformular",
      "Mobilfähig",
      "Grundsichtbarkeit in Google",
      "Standortkarte",
      "Öffnungszeiten",
      "FAQ",
      "Unterseiten",
      "Galerie",
    ],
    landingExcludes: [],
    landingLockedLabel: "Projektbasis",
    cheaperPackageBanner: ({ packageName, packagePathLabel, savingLabel }) =>
      `Dieser Umfang ist günstiger als ${packageName}: ${packagePathLabel}. Ersparnis ${savingLabel}. Das Paket enthält auch eine vollständigere Website als eine Landingpage.`,
  },
  moduleState: {
    available: "Zum Projekt hinzufügen",
    selected: "Ausgewählt",
    included: "Im Paket",
    bundled: "Enthalten",
    blocked: "Nicht verfügbar",
  },
  moduleBundledBy: (sourceLabel) =>
    sourceLabel.toLowerCase().includes("shop") || sourceLabel.toLowerCase().includes("onlineshop")
      ? "Im Shop enthalten"
      : `Im Rahmen von: ${sourceLabel}`,
  moduleRequiresBookings: "Verfügbar zusammen mit Online-Buchungen.",
  moduleFromPriceLabel: (priceLabel) => priceLabel,
  moduleLanguageQtyLabel: (count) => (count === 1 ? "1 Sprache" : `${count} Sprachen`),
  moduleLanguageDecrease: "Sprachen verringern",
  moduleLanguageIncrease: "Sprachen erhöhen",
  modulesAddonsNote:
    "Zusatzpreise sind volle Netto-Spannen (min–max). Die Projektschätzung addiert die volle Spanne jedes Zusatzes — nicht nur das Minimum.",
  modulesSelectedSummary: (labels) =>
    labels.length > 0
      ? `Gewählte Zusatzfunktionen: ${labels.join(", ")}`
      : "Gewählte Zusatzfunktionen: keine",
  includedModulesNotice: (labels) =>
    labels.length === 1
      ? `${labels[0]} ist bereits in Ihrer Konfiguration enthalten.`
      : `${labels.join(", ")} sind bereits in Ihrer Konfiguration enthalten.`,
  projectSummary: {
    title: "Ihre Konfiguration",
    categoryLabel: "Kategorie",
    packageLabel: "Gewähltes Paket",
    basePriceLabel: "Paketpreis (netto)",
    customPriceLabel: "Individuelle Anfrage",
    extrasLabel: "Gewählte Zusatzfunktionen",
    extrasDisclaimer: "Zusatzpreise sind volle Netto-Spannen. Das Endangebot hängt vom Umfang ab.",
    estimateLabel: "Geschätzte Projektkosten",
    estimateCustomNote:
      "Für ein individuelles Projekt erstelle ich ein separates Angebot. Zusatzmodule unten sind Netto-Spannen.",
    estimateHint: "Schätzung = Paketpreis-Spanne + volle Spannen der gewählten Zusätze (netto).",
    removeExtra: "Entfernen",
    primaryCta: "Lösung für Ihr Unternehmen gestalten",
    changePackageCta: "Paket ändern",
    clearCta: "Auswahl löschen",
    noPackage: "Kein Paket gewählt",
  },
  stickyBar: {
    totalLabel: "Gesamt mit Zusätzen",
    enquireCta: "Zur Anfrage",
    extras: (count) => (count === 1 ? "1 Zusatz" : `${count} Zusätze`),
    noExtras: "ohne Zusätze",
  },
  enquiry: {
    ...enCopy.enquiry,
    title: "Projektanfrage",
    summaryTitle: "Ihre Konfiguration",
    editConfiguration: "Konfiguration ändern",
    fullName: "Name",
    email: "E-Mail",
    company: "Unternehmen (optional)",
    phone: "Telefon (optional)",
    industry: "Branche (optional)",
    domainSection: "Website / Domain",
    domainExisting: "Ich habe bereits eine Website",
    domainNew: "Ich brauche eine neue Website",
    domainUnsure: "Noch unsicher",
    domainExistingInput: "Adresse der bestehenden Website",
    projectIntent: "Was möchten Sie ändern?",
    projectIntentOptions: {
      redesign: "Neues Design / Relaunch",
      extend: "Funktionen erweitern",
      migrate: "Technologie-Wechsel",
      maintenance: "Wartung und Pflege",
      other: "Sonstiges",
    },
    domainNewInput: "Wunschdomain (optional)",
    domainUnsureHelper: "Wir helfen bei der Wahl im Erstgespräch.",
    message: "Zusätzliche Nachricht (optional)",
    messagePlaceholder: "Ziele, Timing oder Fragen kurz beschreiben…",
    preferredDeadline: "Gewünschter Start",
    deadlineOptions: ["So schnell wie möglich", "Innerhalb 1–2 Monate", "3+ Monate", "Noch offen"],
    budgetRange: "Richtbudget",
    budgetOptions: ["Bis 2.500 €", "2.500 – 6.000 €", "6.000 – 12.000 €", "Über 12.000 €", "Noch offen"],
    submit: "Projektanfrage senden",
    sending: "Wird gesendet…",
    successTitle: "Danke!",
    successBody: "Wir haben Ihre Anfrage erhalten und melden uns in Kürze.",
    errorBody: "Senden fehlgeschlagen. Bitte erneut versuchen.",
    configCategory: "Kategorie",
    configPackage: "Paket",
    configExtras: "Zusätze",
    configNoExtras: "Keine Zusätze",
    customProjectLabel: "Projekt nach Maß",
    indicativePriceNote: "Richtwert (netto)",
  },
  eyebrow: "Zusammenarbeitsangebot",
  intro: {
    headline: "Sie entwickeln Ihr Geschäft. Ich kümmere mich um die Technik.",
    description:
      "Ob Website, Buchungssystem, Shop oder eigene App — ich helfe Ihnen, eine passende Lösung zu schaffen.",
    supporting: "Ein individuell angepasstes Projekt bedeutet Flexibilität und Erweiterungsmöglichkeiten.",
  },
  pricingNote:
    "Preise sind Richtwerte. Das genaue Angebot folgt nach dem abgestimmten Umfang. Hosting, Domain und Drittanbieter werden separat geklärt.",
  savePdf: "Angebot als PDF speichern",
  categorySwitcherAria: "Angebotskategorien",
  categories: {
    specialists: {
      label: "Für Fachleute",
      title: "Konzentrieren Sie sich auf Kunden. Die Technik übernehme ich.",
      description:
        "Von der professionellen Website bis zur eigenen Beratungsplattform — ohne Technikstress.",
      recommendation: "Für Psychologen, Ernährungsberater, Therapeuten, Trainer und Berater.",
    },
    "local-business": {
      label: "Für lokale Unternehmen",
      title: "Mehr Kunden. Weniger Alltagsaufwand.",
      description:
        "Lösungen, die Kunden gewinnen, Reservierungen annehmen und Online-Umsatz unterstützen.",
      recommendation: "Für Restaurants, Cafés, Pensionen, Salons und lokale Dienstleister.",
    },
  },
  comparisonFeatureLabels: comparisonFeatureLabelsDe,
  comparisonValueLabels: {
    included: "Enthalten",
    excluded: "Nicht im Paket",
    addon: "Zusatz",
  },
  packages: {
    "moja-wizytowka": {
      name: "Meine Visitenkarte",
      benefit: "Bauen Sie ein professionelles Image und Vertrauen auf.",
      priceCaption: sharedPriceCaptionDe,
      idealFor: "Spezialisten, die ihre eigene Praxis starten oder ausbauen.",
      cardBenefits: [
        "Professionelle Präsentation Ihrer Person.",
        "Klare Darstellung Ihres Angebots.",
        "Erfahrung und Qualifikationen.",
        "Kontaktformular und FAQ.",
        "Standortkarte, Öffnungszeiten sowie schneller Telefon- oder WhatsApp-Kontakt.",
        "Grundsichtbarkeit in Google.",
      ],
      includes: [
        "Professionelle Website",
        "Darstellung von Leistungen und Zusammenarbeit",
        "Bereiche: Über mich, Angebot, Kontakt, FAQ",
        "Kontaktformular",
        "Standortkarte, Öffnungszeiten, Telefon / WhatsApp",
        "Grundsichtbarkeit in Google",
      ],
      excludes: ["Online-Shop", "Online-Zahlungen", "Terminbuchungen", "Inhalte selbst bearbeiten (Blog)"],
      cta: "Eigene Website",
    },
    "moja-marka": {
      name: "Meine Marke & Shop",
      benefit: "Verdienen Sie auch außerhalb von Einzelterminen.",
      priceCaption: sharedPriceCaptionDe,
      idealFor: "Spezialisten, die E-Books, Pläne und digitale Produkte verkaufen.",
      cardBenefits: [
        "Alles aus Meine Visitenkarte.",
        "Separater Weg: Materialien verkaufen, ohne Terminbuchungen.",
        "Eigener Blog und Katalog digitaler Produkte.",
        "Automatische Lieferung gekaufter Materialien.",
        "Zahlungen für digitale Produkte (über den Shop).",
        "Kundenkonten und selbstständige Inhaltsverwaltung.",
      ],
      includes: [
        "Umfang von Meine Visitenkarte",
        "Blog mit Artikeln",
        "Shop mit Katalog und digitaler Lieferung",
        "Zahlungen für digitale Produkte im Shop",
        "Kundenkonten",
        "Selbstständige Verwaltung von Website und Shop",
      ],
      excludes: ["Terminbuchungen", "Zahlungen für Leistungen und Beratungen", "Terminerinnerungen", "Video-Beratungen"],
      cta: "Online verkaufen",
    },
    "moj-gabinet": {
      name: "Meine Online-Praxis",
      badge: "Empfohlenes Paket",
      benefit: "Weniger Organisation, mehr Zeit für Kunden.",
      priceCaption: sharedPriceCaptionDe,
      idealFor: "Psychologen, Therapeuten, Ernährungsberater, Trainer und Berater.",
      cardBenefits: [
        "Alles aus Meine Visitenkarte.",
        "Selbstbuchung rund um die Uhr und Terminkalender.",
        "Google Kalender, E-Mail-Bestätigung, Absage und Umbuchung.",
        "E-Mail-Erinnerungen an Termine.",
        "Zahlungen für Beratungen und Kundenkonten.",
        "Ohne Shop und Blog — bei Bedarf als Zusätze.",
      ],
      includes: [
        "Umfang von Meine Visitenkarte",
        "Online-Buchungen und Stornoregeln",
        "Terminkalender und Google Kalender",
        "E-Mail-Bestätigungen und Erinnerungen",
        "Zahlungen für Beratungen",
        "Kundenkonten mit Terminverlauf",
      ],
      excludes: ["Online-Shop", "Blog", "Privater Chat in der App", "Video-Beratungen im Panel"],
      cta: "Online-Praxis wählen",
    },
    "moja-platforma": {
      name: "Meine Plattform",
      benefit: "Führen Sie Beratungen in Ihrer eigenen App.",
      priceCaption: sharedPriceCaptionDe,
      idealFor: "Spezialisten, die eine komplette Lösung für ihr eigenes Arbeitsmodell brauchen.",
      cardBenefits: [
        "Alles aus Meine Online-Praxis.",
        "Private Kommunikation mit Kunden.",
        "Video- und Audio-Beratungen.",
        "Verkauf von Beratungspaketen.",
        "Zahlungen, Rückerstattungen und Reklamationen für Pakete.",
        "Individuell angepasste App-Funktionen.",
      ],
      includes: [
        "Umfang von Meine Online-Praxis",
        "Kundenpanel mit Kommunikation",
        "Video- und Audio-Beratungen (externe Integration)",
        "Mehrfach-Terminpakete",
        "Rückerstattungen und Reklamationen (nach Absprache)",
        "Individuelle Funktionen",
      ],
      excludes: ["Mehrpersonen-White-Label-Plattform", "Native iOS- / Android-Apps"],
      cta: "Eigene Plattform",
    },
    wizytowka: {
      name: "Visitenkarte",
      benefit: "Werden Sie online gefunden.",
      priceCaption: sharedPriceCaptionDe,
      idealFor: "Kleine Unternehmen, neue Geschäfte und lokale Dienstleistungen.",
      cardBenefits: [
        "Professionelle Website für Ihr Unternehmen.",
        "Klare Darstellung von Leistungen oder Speisekarte.",
        "Kontaktdaten, Standortkarte und Öffnungszeiten.",
        "Schneller Kontakt per Telefon oder WhatsApp.",
        "Bequeme Nutzung auf Handy und Computer.",
        "Grundsichtbarkeit in Google.",
      ],
      includes: [
        "Professionelle Unternehmenswebsite",
        "Darstellung von Leistungen / Speisekarte",
        "Standortkarte, Öffnungszeiten und Kontaktdaten",
        "Kontaktformular",
        "Mobilfreundliche Nutzung",
        "Cookie-Banner und grundlegende Privatsphäre",
      ],
      excludes: ["Galerie selbst bearbeiten", "Online-Buchungen", "Shop und Zahlungen", "Zwei Sprachversionen"],
      cta: "Eigene Website",
    },
    "profesjonalna-strona": {
      name: "Professionelle Website",
      benefit: "Heben Sie sich von der Konkurrenz ab.",
      priceCaption: sharedPriceCaptionDe,
      idealFor: "Unternehmen, die eine vollständige Präsentation brauchen und noch keine Online-Buchungen benötigen.",
      cardBenefits: [
        "Alles aus Visitenkarte.",
        "Eigene Unterseiten für Leistungen, Speisekarte oder Zimmer.",
        "Professionelle Fotogalerie.",
        "Kundenstimmen und Stärken des Unternehmens.",
        "Lokale Sichtbarkeit in Google.",
        "Inhalte selbst bearbeiten.",
      ],
      includes: [
        "Umfang von Visitenkarte",
        "Mehrseitige Website (Speisekarte, Zimmer, Leistungen)",
        "Fotogalerie",
        "Kundenstimmen und Social Media",
        "Lokale Sichtbarkeit in Google",
        "Selbstständige Inhaltsverwaltung",
      ],
      excludes: ["Online-Buchungen mit Kalender", "Online-Zahlungen", "Echtzeit-Verwaltung von Tischen/Zimmern"],
      cta: "Unternehmen hervorheben",
    },
    "rezerwacje-online": {
      name: "Online-Buchungen",
      badge: "Empfohlenes Paket",
      benefit: "Nehmen Sie Buchungen auch nach Feierabend an.",
      priceCaption: sharedPriceCaptionDe,
      idealFor: "Restaurants, Pensionen, Salons und Unternehmen mit Buchungen.",
      cardBenefits: [
        "Alles aus Professionelle Website.",
        "Online-Buchungen rund um die Uhr.",
        "Verfügbarkeitskalender.",
        "Automatische E-Mail-Bestätigungen.",
        "Absage und Umbuchung.",
        "Verbindung mit Google Kalender.",
      ],
      includes: [
        "Umfang von Professionelle Website",
        "Buchungssystem 24/7",
        "Verfügbarkeitskalender",
        "E-Mail-Bestätigungen",
        "Absage und Umbuchung",
        "Google Kalender",
      ],
      excludes: ["Online-Zahlungen", "Kundenkonten", "E-Mail-Erinnerungen", "Newsletter und Statistiken"],
      cta: "Online-Buchungen wählen",
    },
    "biznes-online": {
      name: "Online-Business",
      benefit: "Verkaufen Sie online und erreichen Sie neue Kunden.",
      priceCaption: sharedPriceCaptionDe,
      idealFor: "Wachsende Unternehmen, die Zahlungen, Bestellungen oder Anzahlungen sowie zusätzliche Automatisierung brauchen.",
      cardBenefits: [
        "Alles aus Online-Buchungen.",
        "Online-Bestellungen oder Anzahlungen.",
        "Bequeme Online-Zahlungen.",
        "Website in zwei Sprachen.",
        "Newsletter und Promo-Seiten.",
        "Besuchs- und Verkaufsstatistiken.",
      ],
      includes: [
        "Umfang von Online-Buchungen",
        "Online-Bestellungen oder Anzahlungen",
        "Online-Zahlungen",
        "Eine zusätzliche Sprache",
        "Newsletter und Aktionen",
        "Statistiken zur Kundenaktivität",
      ],
      excludes: ["Voller Shop-Katalog (kann ergänzt werden)", "Native Mobile Apps", "Volle Hotel- / Kassensystem-Integration"],
      cta: "Business ausbauen",
    },
  },
  faq: [
    {
      question: "Muss ich mich mit dem Erstellen von Websites auskennen?",
      answer:
        "Nein. Ich helfe Ihnen, die passende Lösung zu wählen, und wir besprechen alle technischen Punkte in verständlicher Sprache.",
    },
    {
      question: "Kann ich den Umfang eines gewählten Pakets ändern?",
      answer: "Ja. Pakete sind ein Ausgangspunkt. Wir können Funktionen an Ihre Bedürfnisse und Ihr Budget anpassen.",
    },
    {
      question: "Wie lange dauert die Umsetzung eines Projekts?",
      answer:
        "Der Zeitplan hängt vom Umfang und der Komplexität ab. Den voraussichtlichen Liefertermin erhalten Sie mit Ihrem individuellen Angebot.",
    },
    {
      question: "Muss ich nach dem Erstellen der Website ein Abonnement zahlen?",
      answer:
        "Technische Betreuung ist optional. Manche Lösungen können dennoch Kosten für Hosting, Domain oder externe Dienste verursachen. Alle erwarteten Kosten besprechen wir vor dem Start.",
    },
    {
      question: "Kann ich die Inhalte auf der Website selbst ändern?",
      answer: "Ja, wenn das Projekt ein Content-Management-System umfasst. Ich zeige Ihnen, wie Sie es nutzen.",
    },
    {
      question: "Funktioniert meine Website auf dem Handy?",
      answer: "Ja. Ich gestalte Websites so, dass sie auf Handys, Tablets und Computern bequem funktionieren.",
    },
    {
      question: "Kann ich die Website später erweitern?",
      answer: "In den meisten Fällen ja. Erweiterungsmöglichkeiten hängen von der gewählten Architektur und dem Projektumfang ab.",
    },
    {
      question: "Was ist mit Domain, Hosting und Eigentum an der Website?",
      answer:
        "Bedingungen zu Domain, Hosting, Code-Zugang und Projektrechten legen wir fest, bevor die Zusammenarbeit beginnt.",
    },
    {
      question: "Kümmern Sie sich auch um DSGVO und Sicherheit?",
      answer:
        "Ich kann vereinbarte technische Funktionen zu Sicherheit und Privatsphäre umsetzen. Detaillierte rechtliche Anforderungen brauchen eine individuelle Prüfung.",
    },
    {
      question: "Was, wenn ich nicht weiß, welches Paket ich brauche?",
      answer:
        "Sie müssen vor dem Kontakt kein Paket wählen. Erzählen Sie mir von Ihrem Geschäft, und ich helfe Ihnen, die passende Lösung zu finden.",
    },
  ],
  faqSectionTitle: "Häufig gestellte Fragen",
  closing: {
    ...enCopy.closing,
    title: "Unsicher, wo Sie anfangen sollen?",
    primaryCta: "Sprechen wir",
    secondaryCta: "PDF herunterladen",
  },
  pdf: {
    ...enCopy.pdf,
    netPricesNote: "Nettopreise",
    footerRight: "pwlo.dev · Paketanfragen",
    legalDisclaimer:
      "Die auf dieser Website dargestellten Preise und Leistungsbeschreibungen dienen lediglich der Orientierung und stellen kein verbindliches Angebot dar. Der endgültige Leistungsumfang, Preis, Fertigstellungstermin sowie die weiteren Bedingungen werden individuell mit dem Kunden vereinbart und im Vertrag festgehalten. Verbindlich sind die Vereinbarungen im unterzeichneten Vertrag.",
  },
};

const copyByLocale: Record<Locale, OfferCopy> = {
  pl: plCopy,
  en: enCopy,
  de: deCopy,
};

export function getOfferCopy(locale: string): OfferCopy {
  if (locale === "pl" || locale === "de") {
    return copyByLocale[locale];
  }
  return copyByLocale.en;
}
