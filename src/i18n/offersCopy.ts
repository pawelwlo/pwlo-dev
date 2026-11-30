import type {
  ComparisonFeatureKey,
  OfferCategoryId,
  OfferModuleId,
  OfferPackageId,
} from "@/data/offers";
import { CUSTOM_PROJECT_ID } from "@/data/offers";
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
  };
  moduleState: {
    available: string;
    selected: string;
    included: string;
    bundled: string;
  };
  moduleBundledBy: (sourceLabel: string) => string;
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
    enquireCta: string;
    extras: (count: number) => string;
  };
  enquiry: OfferEnquiryCopy;
  comparisonTitle: string;
  comparisonToggleShow: string;
  comparisonToggleHide: string;
  comparisonFeatureLabels: Record<ComparisonFeatureKey, string>;
  comparisonValueLabels: {
    included: string;
    optional: string;
    custom: string;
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
  website: "Profesjonalna strona internetowa",
  expandedOffer: "Rozbudowana prezentacja oferty",
  cms: "Samodzielna edycja treści",
  shop: "Sklep internetowy",
  payments: "Płatności online",
  bookings: "Rezerwacje online",
  accounts: "Konta klientów",
  notifications: "Automatyczne powiadomienia",
  languages: "Dodatkowe wersje językowe",
  app: "Indywidualna aplikacja",
};

const comparisonFeatureLabelsEn: Record<ComparisonFeatureKey, string> = {
  website: "Professional business website",
  expandedOffer: "Expanded service presentation",
  cms: "Self-service content editing",
  shop: "Online shop",
  payments: "Online payments",
  bookings: "Online bookings",
  accounts: "Client accounts",
  notifications: "Automated notifications",
  languages: "Additional language versions",
  app: "Custom web application",
};

const comparisonFeatureLabelsDe: Record<ComparisonFeatureKey, string> = {
  website: "Professionelle Website",
  expandedOffer: "Erweiterte Angebotsdarstellung",
  cms: "Inhalte selbst bearbeiten",
  shop: "Onlineshop",
  payments: "Online-Zahlungen",
  bookings: "Online-Buchungen",
  accounts: "Kundenkonten",
  notifications: "Automatische Benachrichtigungen",
  languages: "Weitere Sprachversionen",
  app: "Individuelle Webanwendung",
};

const sharedPriceCaptionPl = "Jednorazowy koszt realizacji · netto";

const plCopy: OfferCopy = {
  eyebrow: "Oferta współpracy",
  intro: {
    headline: "Ty rozwijasz swój biznes. Ja zajmuję się technologią.",
    description:
      "Niezależnie od tego, czy potrzebujesz profesjonalnej strony internetowej, systemu rezerwacji, sklepu czy własnej aplikacji, pomogę Ci stworzyć rozwiązanie dopasowane do Twoich potrzeb.",
    supporting: "Indywidualny projekt. Przejrzyste ceny. Możliwość rozbudowy.",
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
  excludesLabel: "Poza standardowym zakresem",
  modulesTitle: "Twój biznes. Twoje rozwiązanie.",
  modulesSubtitle:
    "Każda firma działa inaczej. Nie musisz płacić za funkcje, których nie potrzebujesz. Możemy dopasować wybrany pakiet lub stworzyć indywidualne rozwiązanie.",
  modulesAddonsNote:
    "Ceny dodatków to ceny startowe netto („od”). Dokładny zakres i wycenę ustalamy przed startem projektu.",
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
    title: "Indywidualny projekt",
    description:
      "Potrzebujesz czegoś spoza gotowych pakietów? Opiszemy zakres wspólnie i przygotujemy dedykowaną wycenę.",
    priceLabel: "Indywidualna wycena",
    cta: "Wybieram projekt indywidualny",
    selectedCta: "Wybrany projekt indywidualny",
  },
  moduleState: {
    available: "Dodaj do projektu",
    selected: "Wybrano",
    included: "W pakiecie",
    bundled: "W pakiecie",
  },
  moduleBundledBy: (sourceLabel) => `W ramach: ${sourceLabel}`,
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
      "Ceny dodatków to ceny startowe. Ostateczna wycena zależy od zakresu projektu.",
    estimateLabel: "Szacunkowy koszt projektu",
    estimateCustomNote:
      "Dla projektu indywidualnego przygotuję osobną wycenę. Poniższe dodatki to orientacyjne ceny startowe.",
    estimateHint:
      "Szacunek = zakres ceny pakietu + ceny startowe wybranych dodatków (netto).",
    removeExtra: "Usuń",
    primaryCta: "Stwórzmy rozwiązanie dla Twojej firmy",
    changePackageCta: "Zmień pakiet",
    clearCta: "Wyczyść wybór",
    noPackage: "Nie wybrano pakietu",
  },
  stickyBar: {
    enquireCta: "Przejdź do zapytania",
    extras: (count) => (count === 1 ? "1 dodatek" : `${count} dodatków`),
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
    customProjectLabel: "Indywidualny projekt",
    indicativePriceNote: "Orientacyjnie (netto)",
  },
  comparisonTitle: "Porównaj pakiety",
  comparisonToggleShow: "Rozwiń tabelę porównania",
  comparisonToggleHide: "Zwiń tabelę porównania",
  comparisonFeatureLabels: comparisonFeatureLabelsPl,
  comparisonValueLabels: {
    included: "W standardowym zakresie",
    optional: "Opcjonalnie",
    custom: "Wymaga indywidualnej wyceny",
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
        "Strona dopasowana do telefonów i komputerów.",
        "Podstawowa optymalizacja widoczności w Google.",
      ],
      includes: [
        "Profesjonalna strona internetowa",
        "Prezentacja usług i sposobu współpracy",
        "Sekcje: o mnie, oferta, kontakt, FAQ",
        "Formularz kontaktowy",
        "Wygodne korzystanie na telefonie i komputerze",
        "Baner zgody na cookies i podstawy prywatności",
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
        "Profesjonalna strona i własny blog.",
        "Sprzedaż e-booków i materiałów cyfrowych.",
        "Wygodne płatności online.",
        "Automatyczne dostarczanie zakupionych materiałów.",
        "Konta klientów.",
        "Samodzielne zarządzanie sklepem i treściami.",
      ],
      includes: [
        "Profesjonalna strona i blog z artykułami",
        "Katalog produktów cyfrowych",
        "Płatności online (np. Przelewy24)",
        "Automatyczne wysyłanie plików po zakupie",
        "Konta klientów",
        "Samodzielne zarządzanie stroną",
      ],
      excludes: ["Kalendarz rezerwacji wizyt", "Czat z klientami w panelu", "Konsultacje wideo", "Pełna obsługa zwrotów"],
      cta: "Chcę sprzedawać online",
    },
    "moj-gabinet": {
      name: "Mój gabinet online",
      badge: "Polecany pakiet",
      benefit: "Mniej organizacji, więcej czasu dla klientów.",
      priceCaption: sharedPriceCaptionPl,
      idealFor: "Psychologowie, terapeuci, dietetycy, trenerzy i konsultanci.",
      cardBenefits: [
        "Samodzielna rezerwacja wizyt przez klientów.",
        "Kalendarz spotkań i dostępnych terminów.",
        "Automatyczne potwierdzenia i przypomnienia.",
        "Płatności za konsultacje online.",
        "Indywidualne konto klienta z informacjami o wizytach.",
        "Zarządzanie odwoływaniem i zmianą terminów.",
      ],
      includes: [
        "Rezerwacje online i reguły anulowania",
        "Kalendarz terminów",
        "Połączenie z Kalendarzem Google (opcjonalnie)",
        "Automatyczne potwierdzenia i przypomnienia",
        "Płatności online",
        "Panel klienta z historią wizyt",
      ],
      excludes: ["Prywatny czat w aplikacji", "Konsultacje wideo w panelu", "Natywna aplikacja mobilna"],
      cta: "Chcę gabinet online",
    },
    "moja-platforma": {
      name: "Moja platforma",
      benefit: "Prowadź konsultacje we własnej aplikacji.",
      priceCaption: sharedPriceCaptionPl,
      idealFor: "Specjaliści potrzebujący kompleksowego rozwiązania dopasowanego do własnego modelu działalności.",
      cardBenefits: [
        "Prywatna komunikacja z klientami.",
        "Konsultacje wideo i audio.",
        "Sprzedaż pakietów konsultacji.",
        "Zarządzanie klientami i usługami.",
        "Obsługa płatności, zwrotów i reklamacji.",
        "Indywidualnie dopasowane funkcje aplikacji.",
      ],
      includes: [
        "Panel klienta z komunikacją",
        "Konsultacje wideo/audio (integracja zewnętrzna)",
        "Pakiety wielokrotnych wizyt",
        "Rezerwacje, płatności i konta klientów",
        "Rozbudowane samodzielne zarządzanie",
        "Obsługa zwrotów i reklamacji (wg uzgodnionego zakresu)",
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
      idealFor: "Restauracje, pensjonaty, salony i rozwijające się firmy.",
      cardBenefits: [
        "Osobne podstrony dla usług, menu lub pokoi.",
        "Profesjonalna galeria zdjęć.",
        "Opinie klientów i prezentacja atutów firmy.",
        "Optymalizacja lokalnej widoczności w Google.",
        "Samodzielna edycja treści.",
        "Kompletna prezentacja firmy w internecie.",
      ],
      includes: [
        "Wielostronicowa strona (menu, pokoje, usługi)",
        "Galeria zdjęć",
        "Opinie klientów i media społecznościowe",
        "Lokalna widoczność w Google",
        "Samodzielne zarządzanie treściami",
        "Formularz kontaktowy i mapa",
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
        "Rezerwacje online dostępne przez całą dobę.",
        "Kalendarz dostępnych terminów.",
        "Automatyczne potwierdzenia rezerwacji.",
        "Wygodne zarządzanie rezerwacjami.",
        "Możliwość połączenia z Kalendarzem Google.",
        "Profesjonalna strona internetowa.",
      ],
      includes: [
        "Formularz lub system rezerwacji (wg uzgodnionego zakresu)",
        "Kalendarz dostępności",
        "Automatyczne potwierdzenia e-mail / SMS",
        "Panel do obsługi zapytań",
        "Połączenie z Kalendarzem Google (opcjonalnie)",
        "Profesjonalna strona z ofertą firmy",
      ],
      excludes: ["Sklep z koszykiem", "Płatności zaliczkowe online", "Integracja z portalami rezerwacji (OTA)"],
      cta: "Chcę rezerwacje online",
    },
    "biznes-online": {
      name: "Biznes online",
      benefit: "Sprzedawaj online i docieraj do nowych klientów.",
      priceCaption: sharedPriceCaptionPl,
      idealFor: "Rozwijające się firmy potrzebujące sprzedaży online, płatności lub zaawansowanej automatyzacji.",
      cardBenefits: [
        "Zamówienia online lub pobieranie zaliczek.",
        "Wygodne płatności internetowe.",
        "Strona dostępna w dwóch językach.",
        "Newsletter i strony promocyjne.",
        "Statystyki odwiedzin i sprzedaży.",
        "Funkcje dopasowane do potrzeb Twojej firmy.",
      ],
      includes: [
        "Zamówienia online lub płatności zaliczkowe",
        "Płatności internetowe",
        "Wersje językowe strony",
        "Newsletter i promocje",
        "Statystyki działań klientów",
        "Rezerwacje i profesjonalna strona (wg zakresu)",
      ],
      excludes: ["Natywne aplikacje mobilne", "Pełna integracja z systemem hotelowym / kasowym"],
      cta: "Chcę rozwijać biznes",
    },
  },
  modules: {
    bookings: {
      label: "Rezerwacje online",
      description:
        "Klienci rezerwują terminy sami, bez telefonów i wiadomości. W zakresie: kalendarz, formularz, zarządzanie rezerwacjami i podstawowe potwierdzenie e-mail.",
    },
    payments: {
      label: "Płatności online",
      description:
        "Wygodne opłacanie usług i zamówień przez internet. Opłaty transakcyjne operatora płatności są poza zakresem.",
    },
    shop: {
      label: "Sklep internetowy",
      description:
        "Sprzedawaj produkty lub usługi bez ręcznej obsługi każdego zamówienia. Podstawowe płatności online są w ramach sklepu.",
    },
    languages: {
      label: "Dodatkowe języki",
      description:
        "Dotarcie do klientów mówiących innym językiem. Tłumaczenia dostarczasz Ty, chyba że ustalimy inaczej. Cena za każdy dodatkowy język.",
    },
    video: {
      label: "Konsultacje wideo",
      description:
        "Spotkania online w ramach Twojej strony lub aplikacji. Integracja z zewnętrznym dostawcą wideo — bez własnej infrastruktury.",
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
        "Potwierdzenia i przypomnienia e-mail / SMS dla wybranych działań. Podstawowe potwierdzenie rezerwacji e-mail jest już w module rezerwacji — ten dodatek obejmuje szersze scenariusze. Koszty SMS osobno.",
    },
    analytics: {
      label: "Statystyki i raporty",
      description: "Wgląd w to, skąd przychodzą klienci i co działa. Integracja analityki, śledzenie konwersji i podstawowe raporty.",
    },
    integrations: {
      label: "Indywidualne integracje",
      description:
        "Połączenie z kalendarzem, CRM lub innymi narzędziami. Prostsze integracje od tej ceny — bardziej złożone wyceniam indywidualnie.",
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
      title: "01 — Rozmawiamy o Twoim biznesie",
      body: "Poznaję Twoje potrzeby, cele i sposób działania. Wspólnie ustalamy, jakie rozwiązanie będzie odpowiednie.",
    },
    {
      title: "02 — Ustalamy zakres i cenę",
      body: "Otrzymujesz szczegółowy zakres projektu, konkretną cenę oraz przewidywany termin realizacji.",
    },
    {
      title: "03 — Projektuję i tworzę",
      body: "Projektuję i tworzę Twoją stronę lub aplikację, konsultując z Tobą najważniejsze decyzje.",
    },
    {
      title: "04 — Sprawdzasz i akceptujesz",
      body: "Przeglądasz gotowe rozwiązanie, zgłaszasz uwagi i zatwierdzasz przed uruchomieniem.",
    },
    {
      title: "05 — Uruchamiamy",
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
    footerLeft: "Paweł Włodarczyk · Garmisch-Partenkirchen, DE · Poznań, PL",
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

const sharedPriceCaptionEn = "One-time project cost · net";
const sharedPriceCaptionDe = "Einmalige Projektkosten · netto";

const enCopy: OfferCopy = {
  ...plCopy,
  eyebrow: "Collaboration offer",
  intro: {
    headline: "You grow your business. I handle the technology.",
    description:
      "Whether you need a professional website, booking system, online shop, or your own app, I'll help you build something tailored to your needs.",
    supporting: "Custom project. Transparent pricing. Room to grow.",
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
  excludesLabel: "Outside standard scope",
  modulesTitle: "Your business. Your solution.",
  modulesSubtitle:
    "Every business works differently. You don't have to pay for features you don't need. We can adapt a package or build something custom.",
  modulesAddonsNote:
    "Add-on prices are starting net prices (“from”). Final scope and quote are agreed before we start.",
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
    title: "Custom project",
    description:
      "Need something beyond the ready-made packages? We'll scope it together and prepare a dedicated quote.",
    priceLabel: "Custom quote",
    cta: "Choose custom project",
    selectedCta: "Custom project selected",
  },
  moduleState: {
    available: "Add to project",
    selected: "Selected",
    included: "In package",
    bundled: "Included",
  },
  moduleBundledBy: (sourceLabel) => `Included with: ${sourceLabel}`,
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
    extrasDisclaimer: "Add-on prices are starting prices. Final quote depends on scope.",
    estimateLabel: "Estimated project cost",
    estimateCustomNote:
      "For a custom project I’ll prepare a dedicated quote. Add-ons below are starting prices only.",
    estimateHint: "Estimate = package price range + starting prices of selected extras (net).",
    removeExtra: "Remove",
    primaryCta: "Let's design your solution",
    changePackageCta: "Change package",
    clearCta: "Clear selection",
    noPackage: "No package selected",
  },
  stickyBar: {
    enquireCta: "Continue to enquiry",
    extras: (count) => (count === 1 ? "1 extra" : `${count} extras`),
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
    customProjectLabel: "Custom project",
    indicativePriceNote: "Indicative (net)",
  },
  comparisonTitle: "Compare packages",
  comparisonToggleShow: "Expand comparison table",
  comparisonToggleHide: "Collapse comparison table",
  comparisonFeatureLabels: comparisonFeatureLabelsEn,
  comparisonValueLabels: {
    included: "In standard scope",
    optional: "Optional",
    custom: "Custom quote",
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
    ...plCopy.packages,
    "moja-wizytowka": {
      ...plCopy.packages["moja-wizytowka"],
      name: "My profile site",
      benefit: "Build a professional image and trust.",
      priceCaption: sharedPriceCaptionEn,
      idealFor: "Specialists starting or growing their practice.",
      cta: "I want my own site",
    },
    "moja-marka": {
      ...plCopy.packages["moja-marka"],
      name: "My brand & shop",
      benefit: "Earn beyond one-to-one sessions.",
      priceCaption: sharedPriceCaptionEn,
      idealFor: "Specialists selling e-books, plans, and digital products.",
      cta: "I want to sell online",
    },
    "moj-gabinet": {
      ...plCopy.packages["moj-gabinet"],
      name: "My online practice",
      badge: "Recommended package",
      benefit: "Less admin, more time for clients.",
      priceCaption: sharedPriceCaptionEn,
      idealFor: "Psychologists, therapists, dietitians, trainers, and consultants.",
      cta: "I want an online practice",
    },
    "moja-platforma": {
      ...plCopy.packages["moja-platforma"],
      name: "My platform",
      benefit: "Run consultations in your own app.",
      priceCaption: sharedPriceCaptionEn,
      cta: "I want my own platform",
    },
    wizytowka: {
      ...plCopy.packages.wizytowka,
      name: "Business card site",
      benefit: "Get found online.",
      priceCaption: sharedPriceCaptionEn,
      idealFor: "Small businesses and new local services.",
      cta: "I want my own site",
    },
    "profesjonalna-strona": {
      ...plCopy.packages["profesjonalna-strona"],
      name: "Professional website",
      benefit: "Stand out from competitors.",
      priceCaption: sharedPriceCaptionEn,
      cta: "I want to stand out",
    },
    "rezerwacje-online": {
      ...plCopy.packages["rezerwacje-online"],
      name: "Online bookings",
      badge: "Recommended package",
      benefit: "Take bookings after hours too.",
      priceCaption: sharedPriceCaptionEn,
      cta: "I want online bookings",
    },
    "biznes-online": {
      ...plCopy.packages["biznes-online"],
      name: "Online business",
      benefit: "Sell online and reach new customers.",
      priceCaption: sharedPriceCaptionEn,
      cta: "I want to grow online",
    },
  },
  modules: {
    bookings: { label: "Online bookings", description: "Clients book slots themselves — fewer calls and messages." },
    payments: { label: "Online payments", description: "Easy payment for services and orders on the web." },
    shop: { label: "Online shop", description: "Sell products without handling every order manually." },
    languages: { label: "Extra languages", description: "Reach customers in another language." },
    video: { label: "Video consultations", description: "Online meetings within your site or app." },
    chat: { label: "Client chat", description: "Direct messaging in the client area." },
    newsletter: { label: "Newsletter", description: "Stay in touch and promote offers." },
    blog: { label: "Blog & articles", description: "Build trust with helpful content." },
    accounts: { label: "Client accounts", description: "History of visits and purchases in one place." },
    notifications: { label: "Automated notifications", description: "Confirmations and reminders by email / SMS." },
    analytics: { label: "Stats & reports", description: "See what brings clients and what works." },
    integrations: { label: "Custom integrations", description: "Connect calendar, CRM, or other tools." },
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
    { title: "01 — We talk about your business", body: "I learn your goals and how you work. We pick the right solution together." },
    { title: "02 — We agree scope and price", body: "You get a clear scope, fixed quote, and expected timeline." },
    { title: "03 — I design and build", body: "I create your site or app and consult you on key decisions." },
    { title: "04 — You review and approve", body: "You check the result, share feedback, and approve before go-live." },
    { title: "05 — We launch", body: "I publish the project and show you how to use it." },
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
  customProject: {
    title: "Individuelles Projekt",
    description:
      "Benötigen Sie mehr als die Standardpakete? Wir klären den Umfang gemeinsam und erstellen ein Angebot.",
    priceLabel: "Individuelle Anfrage",
    cta: "Individuelles Projekt wählen",
    selectedCta: "Individuelles Projekt gewählt",
  },
  moduleState: {
    available: "Zum Projekt hinzufügen",
    selected: "Ausgewählt",
    included: "Im Paket",
    bundled: "Enthalten",
  },
  moduleBundledBy: (sourceLabel) => `Im Rahmen von: ${sourceLabel}`,
  moduleFromPriceLabel: (priceLabel) => priceLabel,
  moduleLanguageQtyLabel: (count) => (count === 1 ? "1 Sprache" : `${count} Sprachen`),
  moduleLanguageDecrease: "Sprachen verringern",
  moduleLanguageIncrease: "Sprachen erhöhen",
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
    extrasDisclaimer: "Zusatzpreise sind Startpreise. Das Endangebot hängt vom Umfang ab.",
    estimateLabel: "Geschätzte Projektkosten",
    estimateCustomNote:
      "Für ein individuelles Projekt erstelle ich ein separates Angebot. Zusatzmodule unten sind Startpreise.",
    estimateHint: "Schätzung = Paketpreis-Spanne + Startpreise der gewählten Zusätze (netto).",
    removeExtra: "Entfernen",
    primaryCta: "Lösung für Ihr Unternehmen gestalten",
    changePackageCta: "Paket ändern",
    clearCta: "Auswahl löschen",
    noPackage: "Kein Paket gewählt",
  },
  stickyBar: {
    enquireCta: "Zur Anfrage",
    extras: (count) => (count === 1 ? "1 Zusatz" : `${count} Zusätze`),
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
    customProjectLabel: "Individuelles Projekt",
    indicativePriceNote: "Richtwert (netto)",
  },
  eyebrow: "Zusammenarbeitsangebot",
  intro: {
    headline: "Sie entwickeln Ihr Geschäft. Ich kümmere mich um die Technik.",
    description:
      "Ob Website, Buchungssystem, Shop oder eigene App — ich helfe Ihnen, eine passende Lösung zu schaffen.",
    supporting: "Individuelles Projekt. Transparente Preise. Wachstum möglich.",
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
    included: "Im Standardumfang",
    optional: "Optional",
    custom: "Individuelle Anfrage",
  },
  packages: {
    ...enCopy.packages,
    "moja-wizytowka": { ...enCopy.packages["moja-wizytowka"], name: "Meine Visitenkarte", priceCaption: sharedPriceCaptionDe, cta: "Eigene Website" },
    "moja-marka": { ...enCopy.packages["moja-marka"], name: "Meine Marke & Shop", priceCaption: sharedPriceCaptionDe, badge: undefined },
    "moj-gabinet": { ...enCopy.packages["moj-gabinet"], name: "Meine Online-Praxis", badge: "Empfohlenes Paket", priceCaption: sharedPriceCaptionDe },
    "moja-platforma": { ...enCopy.packages["moja-platforma"], name: "Meine Plattform", priceCaption: sharedPriceCaptionDe },
    wizytowka: { ...enCopy.packages.wizytowka, name: "Visitenkarte", priceCaption: sharedPriceCaptionDe },
    "profesjonalna-strona": { ...enCopy.packages["profesjonalna-strona"], name: "Professionelle Website", priceCaption: sharedPriceCaptionDe },
    "rezerwacje-online": { ...enCopy.packages["rezerwacje-online"], name: "Online-Buchungen", badge: "Empfohlenes Paket", priceCaption: sharedPriceCaptionDe },
    "biznes-online": { ...enCopy.packages["biznes-online"], name: "Online-Business", priceCaption: sharedPriceCaptionDe },
  },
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
