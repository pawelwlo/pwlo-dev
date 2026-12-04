import { formatLastUpdated, legalController } from "@/data/legalController";

export type PrivacyPolicyBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

export type PrivacyPolicySection = {
  id: string;
  title: string;
  blocks: PrivacyPolicyBlock[];
};

export type PrivacyPolicyCopy = {
  eyebrow: string;
  title: string;
  lede: string;
  updatedLine: string;
  tocTitle: string;
  backLabel: string;
  cookieSettingsInline: string;
  openCookieSettings: string;
  sections: PrivacyPolicySection[];
};

type PrivacyLocale = "en" | "pl" | "de";

const { siteName, websiteUrl, contactEmail, legalName, postalAddress } = legalController;

type SectionDef = {
  id: string;
  titles: Record<PrivacyLocale, string>;
  blocks: Record<PrivacyLocale, PrivacyPolicyBlock[]>;
};

const privacySections: SectionDef[] = [
  {
    id: "controller",
    titles: {
      en: "1. Data Controller",
      pl: "1. Administrator danych",
      de: "1. Verantwortlicher",
    },
    blocks: {
      en: [
        {
          type: "p",
          text: `The controller responsible for personal data processed through this website is the operator of ${siteName}, trading as a freelance web development practice.`,
        },
        {
          type: "ul",
          items: [
            `Controller name: ${legalName}`,
            `Postal address: ${postalAddress}`,
            `Email: ${contactEmail}`,
            `Website: ${websiteUrl}`,
          ],
        },
        {
          type: "p",
          text: "For privacy requests, use the email address above. Additional Impressum details (for example VAT or commercial register, where applicable) are published on the Impressum page once verified.",
        },
      ],
      pl: [
        {
          type: "p",
          text: `Administratorem danych osobowych przetwarzanych za pośrednictwem tej witryny jest operator ${siteName}, prowadzący działalność jako niezależna praktyka tworzenia stron internetowych.`,
        },
        {
          type: "ul",
          items: [
            `Nazwa administratora: ${legalName}`,
            `Adres korespondencyjny: ${postalAddress}`,
            `E-mail: ${contactEmail}`,
            `Witryna: ${websiteUrl}`,
          ],
        },
        {
          type: "p",
          text: "W sprawach dotyczących prywatności korzystaj z powyższego adresu e-mail. Dodatkowe dane Impressum (np. NIP UE / USt-IdNr. lub rejestr handlowy, o ile dotyczy) są publikowane na stronie Impressum po weryfikacji.",
        },
      ],
      de: [
        {
          type: "p",
          text: `Verantwortlicher für die über diese Website verarbeiteten personenbezogenen Daten ist der Betreiber von ${siteName}, tätig als freiberufliche Webentwicklungspraxis.`,
        },
        {
          type: "ul",
          items: [
            `Name des Verantwortlichen: ${legalName}`,
            `Postanschrift: ${postalAddress}`,
            `E-Mail: ${contactEmail}`,
            `Website: ${websiteUrl}`,
          ],
        },
        {
          type: "p",
          text: "Für Datenschutzanfragen nutzen Sie die oben genannte E-Mail-Adresse. Weitere Impressum-Angaben (z. B. USt-IdNr. oder Handelsregister, soweit einschlägig) werden auf der Impressum-Seite veröffentlicht, sobald sie verifiziert sind.",
        },
      ],
    },
  },
  {
    id: "data-collected",
    titles: {
      en: "2. Personal Data We Collect",
      pl: "2. Jakie dane osobowe zbieramy",
      de: "2. Von uns verarbeitete personenbezogene Daten",
    },
    blocks: {
      en: [
        {
          type: "p",
          text: "Depending on how you interact with the site, we may process:",
        },
        {
          type: "ul",
          items: [
            "Contact and project enquiries: name, email address, project type or selected offer details, message content, optional company/phone fields where you provide them, locale, and the page URL from which the form was sent.",
            "Technical anti-abuse signals: a honeypot field value (if filled) and approximate form completion time, used only to detect automated spam.",
            "Essential preference data: language preference and privacy / analytics preference flags stored in your browser (cookie and/or local storage).",
            "Aggregated usage measurement: page views, referrers, coarse device / browser information and approximate location derived by Vercel Web Analytics (see section 7).",
          ],
        },
        {
          type: "p",
          text: "We do not ask for special-category data and ask that you do not submit it via the forms.",
        },
      ],
      pl: [
        {
          type: "p",
          text: "W zależności od sposobu korzystania z witryny możemy przetwarzać:",
        },
        {
          type: "ul",
          items: [
            "Zapytania kontaktowe i projektowe: imię i nazwisko, adres e-mail, rodzaj projektu lub szczegóły wybranej oferty, treść wiadomości, opcjonalnie firma/telefon, jeśli je podasz, ustawienie języka oraz adres URL strony, z której wysłano formularz.",
            "Techniczne sygnały anty-nadużyciowe: wartość pola pułapki (honeypot), jeśli zostało wypełnione, oraz przybliżony czas wypełnienia formularza — wyłącznie w celu wykrywania automatycznego spamu.",
            "Niezbędne dane preferencji: preferencja języka oraz ustawienia prywatności / analityki przechowywane w przeglądarce (plik cookie i/lub pamięć lokalna).",
            "Zagregowany pomiar ruchu: odsłony stron, odsyłające, zgrubne informacje o urządzeniu / przeglądarce oraz przybliżona lokalizacja z Vercel Web Analytics (patrz sekcja 7).",
          ],
        },
        {
          type: "p",
          text: "Nie prosimy o dane szczególnych kategorii i prosimy, aby nie przesyłać ich za pośrednictwem formularzy.",
        },
      ],
      de: [
        {
          type: "p",
          text: "Je nach Interaktion mit der Website können wir Folgendes verarbeiten:",
        },
        {
          type: "ul",
          items: [
            "Kontakt- und Projektanfragen: Name, E-Mail-Adresse, Projekttyp oder ausgewählte Angebotsdetails, Nachrichteninhalt, optionale Angaben zu Unternehmen/Telefon, Locale sowie die URL der Seite, von der das Formular gesendet wurde.",
            "Technische Missbrauchssignale: Wert eines Honeypot-Feldes (falls ausgefüllt) und ungefähre Formularbearbeitungszeit, ausschließlich zur Erkennung automatisierter Spam-Eingaben.",
            "Erforderliche Präferenzdaten: Sprachpräferenz sowie Datenschutz- / Analyse-Präferenzen, gespeichert in Ihrem Browser (Cookie und/oder lokaler Speicher).",
            "Aggregierte Nutzungsmessung: Seitenaufrufe, Referrer, grobe Geräte- / Browserinformationen und ungefähre Standortdaten über Vercel Web Analytics (siehe Abschnitt 7).",
          ],
        },
        {
          type: "p",
          text: "Wir erheben keine Daten besonderer Kategorien und bitten Sie, solche Daten nicht über die Formulare zu übermitteln.",
        },
      ],
    },
  },
  {
    id: "purposes",
    titles: {
      en: "3. Purposes and Legal Bases for Processing",
      pl: "3. Cele i podstawy prawne przetwarzania",
      de: "3. Zwecke und Rechtsgrundlagen der Verarbeitung",
    },
    blocks: {
      en: [
        {
          type: "p",
          text: "Processing is limited to specified, explicit and legitimate purposes (GDPR Article 5(1)(b)) and relies on Article 6 legal bases as follows:",
        },
        {
          type: "ul",
          items: [
            "Responding to general contact messages — Article 6(1)(f) legitimate interests in answering requests about services, or Article 6(1)(b) where the message is clearly aimed at concluding a contract.",
            "Pre-contractual project / offer enquiries — Article 6(1)(b) (steps at the request of the data subject prior to entering into a contract).",
            "Operating the website securely (including spam filtering and essential preferences) — Article 6(1)(f).",
            "Privacy-friendly analytics — Article 6(1)(f) legitimate interests in understanding aggregated traffic; you may object or disable this measurement via Cookie Settings. This is not treated as cookie storage consent under ePrivacy where no cookies are set for analytics.",
            "Legal obligations (for example accounting or defending legal claims) — Article 6(1)(c) where applicable.",
          ],
        },
        {
          type: "p",
          text: "We do not claim that all processing relies on consent. Consent (Article 6(1)(a)) is used only where we ask for a voluntary preference that is not otherwise required, such as enabling optional measurement after you customise settings.",
        },
      ],
      pl: [
        {
          type: "p",
          text: "Przetwarzanie ogranicza się do określonych, jednoznacznych i zgodnych z prawem celów (art. 5 ust. 1 lit. b RODO) i opiera się na podstawach z art. 6 w następujący sposób:",
        },
        {
          type: "ul",
          items: [
            "Odpowiadanie na ogólne wiadomości kontaktowe — art. 6 ust. 1 lit. f (prawnie uzasadniony interes w udzielaniu odpowiedzi na zapytania o usługi) lub art. 6 ust. 1 lit. b, gdy wiadomość wyraźnie zmierza do zawarcia umowy.",
            "Zapytania przedumowne dotyczące projektu / oferty — art. 6 ust. 1 lit. b (działania na żądanie osoby, której dane dotyczą, przed zawarciem umowy).",
            "Bezpieczne działanie witryny (w tym filtrowanie spamu i niezbędne preferencje) — art. 6 ust. 1 lit. f.",
            "Analityka przyjazna prywatności — art. 6 ust. 1 lit. f (prawnie uzasadniony interes w zrozumieniu zagregowanego ruchu); możesz wnieść sprzeciw lub wyłączyć pomiar w Ustawieniach plików cookie. Nie traktujemy tego jako zgody na pliki cookie w rozumieniu ePrivacy, jeśli dla analityki nie są ustawiane pliki cookie.",
            "Obowiązki prawne (np. rachunkowość lub obrona roszczeń) — art. 6 ust. 1 lit. c, w stosownych przypadkach.",
          ],
        },
        {
          type: "p",
          text: "Nie twierdzimy, że całe przetwarzanie opiera się na zgodzie. Zgoda (art. 6 ust. 1 lit. a) jest wykorzystywana wyłącznie tam, gdzie prosimy o dobrowolną preferencję, która nie jest inaczej wymagana, np. włączenie opcjonalnego pomiaru po dostosowaniu ustawień.",
        },
      ],
      de: [
        {
          type: "p",
          text: "Die Verarbeitung beschränkt sich auf festgelegte, eindeutige und rechtmäßige Zwecke (DSGVO Art. 5 Abs. 1 lit. b) und stützt sich auf die Rechtsgrundlagen des Art. 6 wie folgt:",
        },
        {
          type: "ul",
          items: [
            "Beantwortung allgemeiner Kontaktnachrichten — Art. 6 Abs. 1 lit. f berechtigte Interessen an der Beantwortung von Serviceanfragen, oder Art. 6 Abs. 1 lit. b, wenn die Nachricht eindeutig auf den Abschluss eines Vertrags abzielt.",
            "Vorvertragliche Projekt- / Angebotsanfragen — Art. 6 Abs. 1 lit. b (Maßnahmen auf Anfrage der betroffenen Person vor Vertragsschluss).",
            "Sicherer Betrieb der Website (einschließlich Spam-Filterung und erforderlicher Präferenzen) — Art. 6 Abs. 1 lit. f.",
            "Datenschutzfreundliche Analyse — Art. 6 Abs. 1 lit. f berechtigte Interessen am Verständnis aggregierten Traffics; Sie können widersprechen oder die Messung über Cookie-Einstellungen deaktivieren. Dies gilt nicht als Einwilligung in Cookie-Speicherung nach ePrivacy, sofern für Analysen keine Cookies gesetzt werden.",
            "Rechtliche Verpflichtungen (z. B. Buchführung oder Rechtsverteidigung) — Art. 6 Abs. 1 lit. c, soweit einschlägig.",
          ],
        },
        {
          type: "p",
          text: "Wir behaupten nicht, dass die gesamte Verarbeitung auf Einwilligung beruht. Einwilligung (Art. 6 Abs. 1 lit. a) wird nur verwendet, wenn wir eine freiwillige Präferenz abfragen, die sonst nicht erforderlich ist, etwa optionale Messung nach Anpassung der Einstellungen.",
        },
      ],
    },
  },
  {
    id: "contact-form",
    titles: {
      en: "4. Contact Form and Data Processing",
      pl: "4. Formularz kontaktowy i przetwarzanie danych",
      de: "4. Kontaktformular und Datenverarbeitung",
    },
    blocks: {
      en: [
        {
          type: "p",
          text: 'When you submit the contact or project enquiry form, your data is transmitted to a Supabase Edge Function (submit-lead), stored in a restricted database table, and used to notify the controller by email via Resend.',
        },
        {
          type: "p",
          text: "Pre-contractual enquiries (for example package configuration or project scoping) are processed to prepare a potential engagement. General contact enquiries are processed to understand and reply to your message. A mandatory marketing consent checkbox is not required for ordinary enquiries of this kind.",
        },
        {
          type: "p",
          text: "Submissions that fail anti-spam checks may still be stored as flagged spam for security review and are not used to start a client relationship.",
        },
      ],
      pl: [
        {
          type: "p",
          text: "Po wysłaniu formularza kontaktowego lub zapytania projektowego dane są przekazywane do funkcji brzegowej Supabase (submit-lead), zapisywane w ograniczonej tabeli bazy danych oraz wykorzystywane do powiadomienia administratora e-mailem za pośrednictwem Resend.",
        },
        {
          type: "p",
          text: "Zapytania przedumowne (np. konfiguracja pakietu lub zakres projektu) są przetwarzane w celu przygotowania ewentualnej współpracy. Ogólne zapytania kontaktowe służą zrozumieniu i udzieleniu odpowiedzi na wiadomość. Obowiązkowe pole zgody marketingowej nie jest wymagane przy zwykłych zapytaniach tego rodzaju.",
        },
        {
          type: "p",
          text: "Zgłoszenia, które nie przejdą kontroli antyspamowej, mogą nadal zostać zapisane jako oznaczony spam do przeglądu bezpieczeństwa i nie są wykorzystywane do nawiązania relacji z klientem.",
        },
      ],
      de: [
        {
          type: "p",
          text: "Wenn Sie das Kontakt- oder Projektanfrageformular absenden, werden Ihre Daten an eine Supabase Edge Function (submit-lead) übermittelt, in einer eingeschränkten Datenbanktabelle gespeichert und per E-Mail über Resend zur Benachrichtigung des Verantwortlichen verwendet.",
        },
        {
          type: "p",
          text: "Vorvertragliche Anfragen (z. B. Paketkonfiguration oder Projektumfang) werden verarbeitet, um eine mögliche Beauftragung vorzubereiten. Allgemeine Kontaktanfragen dienen dem Verständnis und der Beantwortung Ihrer Nachricht. Eine Pflicht-Marketing-Einwilligung ist für solche üblichen Anfragen nicht erforderlich.",
        },
        {
          type: "p",
          text: "Eingaben, die Anti-Spam-Prüfungen nicht bestehen, können dennoch als markierter Spam zur Sicherheitsprüfung gespeichert werden und werden nicht zur Begründung einer Kundenbeziehung genutzt.",
        },
      ],
    },
  },
  {
    id: "processors",
    titles: {
      en: "5. Supabase and Resend",
      pl: "5. Supabase i Resend",
      de: "5. Supabase und Resend",
    },
    blocks: {
      en: [
        {
          type: "ul",
          items: [
            "Supabase — hosts the database and Edge Functions used to receive and store contact submissions. Access from the public website is limited to the intended Edge Function path; anonymous clients cannot read submission rows directly.",
            "Resend — sends operational notification emails about new enquiries to the controller’s alert address, and a transactional confirmation email to the submitter. Message content necessary to handle the enquiry is included in the controller notification; the confirmation summarises the enquiry topic and message for the sender.",
          ],
        },
        {
          type: "p",
          text: "Processor locations, subprocessors and Data Processing Agreements must be confirmed in the operator’s vendor records. Do not assume EU-only hosting without verifying the live Supabase project region and Resend processing terms.",
        },
      ],
      pl: [
        {
          type: "ul",
          items: [
            "Supabase — hostuje bazę danych i funkcje brzegowe służące do odbioru i przechowywania zgłoszeń kontaktowych. Dostęp z publicznej witryny jest ograniczony do przewidzianej ścieżki funkcji brzegowej; anonimowi klienci nie mogą bezpośrednio odczytywać wierszy zgłoszeń.",
            "Resend — wysyła operacyjne e-maile powiadamiające o nowych zapytaniach na adres alertów administratora oraz transakcyjny e-mail potwierdzający do nadawcy. W powiadomieniu dla administratora znajduje się treść niezbędna do obsługi zapytania; potwierdzenie zawiera podsumowanie tematu i wiadomości dla nadawcy.",
          ],
        },
        {
          type: "p",
          text: "Lokalizacje podmiotów przetwarzających, podprocesorów oraz umowy powierzenia przetwarzania danych należy potwierdzić w dokumentacji dostawców operatora. Nie należy zakładać hostingu wyłącznie w UE bez weryfikacji regionu projektu Supabase oraz warunków przetwarzania Resend.",
        },
      ],
      de: [
        {
          type: "ul",
          items: [
            "Supabase — hostet die Datenbank und Edge Functions zum Empfang und zur Speicherung von Kontakteingaben. Der Zugriff von der öffentlichen Website ist auf den vorgesehenen Edge-Function-Pfad beschränkt; anonyme Clients können Eingabezeilen nicht direkt lesen.",
            "Resend — versendet betriebliche Benachrichtigungs-E-Mails über neue Anfragen an die Alert-Adresse des Verantwortlichen sowie eine transaktionale Bestätigungs-E-Mail an die absendende Person. Für die Bearbeitung erforderliche Nachrichteninhalte sind in der Betreiber-Benachrichtigung enthalten; die Bestätigung fasst Thema und Nachricht für den Absender zusammen.",
          ],
        },
        {
          type: "p",
          text: "Standorte der Auftragsverarbeiter, Unterauftragsverarbeiter und Auftragsverarbeitungsverträge müssen in den Anbieterunterlagen des Betreibers bestätigt werden. Nehmen Sie kein ausschließlich EU-basiertes Hosting an, ohne die Supabase-Projektregion und die Resend-Verarbeitungsbedingungen zu prüfen.",
        },
      ],
    },
  },
  {
    id: "transfers",
    titles: {
      en: "6. International Data Transfers",
      pl: "6. Międzynarodowe przekazywanie danych",
      de: "6. Internationale Datenübermittlungen",
    },
    blocks: {
      en: [
        {
          type: "p",
          text: "Some providers used by this site (including Vercel and, depending on configuration, Supabase or Resend infrastructure) may process data in countries outside the European Economic Area. Where a transfer of personal data occurs, GDPR Chapter V requires an appropriate safeguard such as an adequacy decision or Standard Contractual Clauses, together with any necessary transfer assessments.",
        },
        {
          type: "p",
          text: "This policy does not assert that every transfer is already compliant. The controller must verify executed DPAs, SCCs and transfer documentation for each provider before treating transfers as authorised.",
        },
      ],
      pl: [
        {
          type: "p",
          text: "Część dostawców używanych przez tę witrynę (w tym Vercel oraz — w zależności od konfiguracji — infrastruktura Supabase lub Resend) może przetwarzać dane w państwach poza Europejskim Obszarem Gospodarczym. Gdy dochodzi do przekazania danych osobowych, rozdział V RODO wymaga odpowiedniego zabezpieczenia, takiego jak decyzja stwierdzająca odpowiedni stopień ochrony lub standardowe klauzule umowne, wraz z niezbędną oceną przekazania.",
        },
        {
          type: "p",
          text: "Niniejsza polityka nie stwierdza, że każde przekazanie jest już zgodne z prawem. Administrator musi zweryfikować zawarte umowy powierzenia, SCC oraz dokumentację przekazań dla każdego dostawcy, zanim uzna przekazania za uprawnione.",
        },
      ],
      de: [
        {
          type: "p",
          text: "Einige von dieser Website genutzte Anbieter (einschließlich Vercel und je nach Konfiguration Supabase- oder Resend-Infrastruktur) können Daten in Staaten außerhalb des Europäischen Wirtschaftsraums verarbeiten. Bei einer Übermittlung personenbezogener Daten verlangt DSGVO Kapitel V geeignete Garantien wie einen Angemessenheitsbeschluss oder Standardvertragsklauseln sowie erforderliche Transferbewertungen.",
        },
        {
          type: "p",
          text: "Diese Richtlinie behauptet nicht, dass jede Übermittlung bereits rechtskonform ist. Der Verantwortliche muss abgeschlossene AV-Verträge, SCCs und Transferdokumentation für jeden Anbieter prüfen, bevor Übermittlungen als zulässig behandelt werden.",
        },
      ],
    },
  },
  {
    id: "analytics",
    titles: {
      en: "7. Vercel Web Analytics",
      pl: "7. Vercel Web Analytics",
      de: "7. Vercel Web Analytics",
    },
    blocks: {
      en: [
        {
          type: "p",
          text: `${siteName} uses Vercel Web Analytics for aggregated traffic measurement. According to Vercel’s documentation:`,
        },
        {
          type: "ul",
          items: [
            "It is designed not to use third-party cookies for visitor identification.",
            "Visitors are represented by a hash derived from the incoming request; the hash is not retained as a permanent cross-day identifier (Vercel describes a daily reset).",
            "Data points may include timestamp, URL/path, referrer, filtered query parameters, coarse geolocation, device/OS, browser and device type.",
            "Vercel states that raw information is processed for aggregated statistics and that the product is not intended to reconstruct cross-site browsing profiles.",
          ],
        },
        {
          type: "p",
          text: "Even without conventional cookies, transient processing involved in generating a visitor hash may still involve personal data under the GDPR. Transparency and a lawful basis remain required. Custom events from this site are configured not to include names, email addresses, phone numbers or message contents.",
        },
        {
          type: "p",
          text: "You can disable loading of Vercel Web Analytics for your browser via the Cookie Settings control in this policy.",
        },
        {
          type: "p",
          text: "Inspect events in the Vercel project dashboard under Analytics → Events. Provider retention and transfer details are governed by Vercel’s then-current terms and DPA — confirm those documents rather than relying on summaries alone.",
        },
      ],
      pl: [
        {
          type: "p",
          text: `${siteName} korzysta z Vercel Web Analytics do zagregowanego pomiaru ruchu. Zgodnie z dokumentacją Vercel:`,
        },
        {
          type: "ul",
          items: [
            "Produkt ma nie wykorzystywać plików cookie stron trzecich do identyfikacji odwiedzających.",
            "Odwiedzający są reprezentowani przez skrót (hash) wyprowadzony z żądania; skrót nie jest przechowywany jako stały identyfikator między dniami (Vercel opisuje codzienne resetowanie).",
            "Punkty danych mogą obejmować znacznik czasu, URL/ścieżkę, odsyłające, filtrowane parametry zapytania, zgrubną geolokalizację, urządzenie/system, przeglądarkę i typ urządzenia.",
            "Vercel oświadcza, że surowe informacje są przetwarzane do statystyk zagregowanych i że produkt nie ma służyć do odtwarzania profili przeglądania między witrynami.",
          ],
        },
        {
          type: "p",
          text: "Nawet bez konwencjonalnych plików cookie przejściowe przetwarzanie związane z generowaniem skrótu odwiedzającego może nadal dotyczyć danych osobowych w rozumieniu RODO. Wymagana pozostaje przejrzystość i podstawa prawna. Zdarzenia niestandardowe z tej witryny są skonfigurowane tak, aby nie zawierały imion, adresów e-mail, numerów telefonów ani treści wiadomości.",
        },
        {
          type: "p",
          text: "Możesz wyłączyć ładowanie Vercel Web Analytics w swojej przeglądarce za pomocą kontrolki Ustawienia plików cookie w niniejszej polityce.",
        },
        {
          type: "p",
          text: "Zdarzenia można sprawdzić w panelu projektu Vercel w Analytics → Events. Okres przechowywania i szczegóły przekazań u dostawcy regulują aktualne warunki Vercel i umowa DPA — potwierdź te dokumenty zamiast polegać wyłącznie na skrótach.",
        },
      ],
      de: [
        {
          type: "p",
          text: `${siteName} nutzt Vercel Web Analytics für aggregierte Traffic-Messung. Laut Vercel-Dokumentation:`,
        },
        {
          type: "ul",
          items: [
            "Es ist so konzipiert, dass keine Drittanbieter-Cookies zur Besucheridentifikation verwendet werden.",
            "Besucher werden durch einen aus der Anfrage abgeleiteten Hash dargestellt; der Hash wird nicht als dauerhafter tagübergreifender Identifikator aufbewahrt (Vercel beschreibt einen täglichen Reset).",
            "Datenpunkte können Zeitstempel, URL/Pfad, Referrer, gefilterte Query-Parameter, grobe Geolokalisierung, Gerät/Betriebssystem, Browser und Gerätetyp umfassen.",
            "Vercel gibt an, dass Rohinformationen für aggregierte Statistiken verarbeitet werden und das Produkt nicht dazu dient, sitzübergreifende Surfprofile zu rekonstruieren.",
          ],
        },
        {
          type: "p",
          text: "Auch ohne herkömmliche Cookies kann die vorübergehende Verarbeitung zur Erzeugung eines Besucher-Hashes personenbezogene Daten im Sinne der DSGVO betreffen. Transparenz und eine Rechtsgrundlage bleiben erforderlich. Custom Events dieser Website sind so konfiguriert, dass sie keine Namen, E-Mail-Adressen, Telefonnummern oder Nachrichteninhalte enthalten.",
        },
        {
          type: "p",
          text: "Sie können das Laden von Vercel Web Analytics für Ihren Browser über die Cookie-Einstellungen in dieser Richtlinie deaktivieren.",
        },
        {
          type: "p",
          text: "Ereignisse können im Vercel-Projektdashboard unter Analytics → Events eingesehen werden. Aufbewahrung und Übermittlungsdetails des Anbieters richten sich nach den jeweils gültigen Vercel-Bedingungen und dem DPA — prüfen Sie diese Dokumente statt allein auf Zusammenfassungen zu vertrauen.",
        },
      ],
    },
  },
  {
    id: "retention",
    titles: {
      en: "8. Data Retention",
      pl: "8. Okres przechowywania danych",
      de: "8. Speicherdauer",
    },
    blocks: {
      en: [
        {
          type: "p",
          text: "Retention follows purpose limitation and storage minimisation (GDPR Article 5(1)(e)):",
        },
        {
          type: "ul",
          items: [
            "Open enquiries that do not become a client relationship: targeted for deletion approximately 12 months after last recorded activity, unless a longer period is required.",
            "Active clients / ongoing projects: retained as needed to perform the contract and related administration; not deleted by the routine enquiry purge.",
            "Legal hold / statutory recordkeeping: retained while a legal hold flag is set or while a mandatory retention duty applies (for example commercial correspondence or accounting rules under German law, which can require longer periods). Routine deletion must not override these holds.",
            "Spam submissions: may be removed on a shorter operational schedule (for example 90 days) after review needs end.",
            "Browser preferences: until you clear site data or change settings.",
          ],
        },
        {
          type: "p",
          text: "Automatic purge logic only removes rows that are not marked as converted clients and not under legal hold, and whose last activity is older than the configured enquiry window. Operators must mark client or legally retained records appropriately. Exact statutory periods should be confirmed with counsel for the controller’s situation.",
        },
      ],
      pl: [
        {
          type: "p",
          text: "Przechowywanie następuje zgodnie z zasadą ograniczenia celu i minimalizacji (art. 5 ust. 1 lit. e RODO):",
        },
        {
          type: "ul",
          items: [
            "Otwarte zapytania, które nie przerodzą się w relację z klientem: planowane usunięcie około 12 miesięcy po ostatniej zarejestrowanej aktywności, o ile dłuższy okres nie jest wymagany.",
            "Aktywni klienci / trwające projekty: przechowywane tak długo, jak to konieczne do wykonania umowy i powiązanej administracji; nie są usuwane przez rutynowe czyszczenie zapytań.",
            "Legal hold / obowiązkowa dokumentacja: przechowywane, dopóki ustawiona jest flaga legal hold lub obowiązuje ustawowy obowiązek przechowywania (np. korespondencja handlowa lub przepisy rachunkowe według prawa niemieckiego, które mogą wymagać dłuższych okresów). Rutynowe usuwanie nie może nadpisywać tych blokad.",
            "Zgłoszenia spam: mogą być usuwane według krótszego harmonogramu operacyjnego (np. 90 dni) po zakończeniu potrzeb przeglądu.",
            "Preferencje przeglądarki: do czasu wyczyszczenia danych witryny lub zmiany ustawień.",
          ],
        },
        {
          type: "p",
          text: "Automatyczna logika usuwania usuwa wyłącznie wiersze nieoznaczone jako przekonwertowani klienci i nieobjęte legal hold, których ostatnia aktywność jest starsza niż skonfigurowane okno zapytań. Operatorzy muszą odpowiednio oznaczać rekordy klientów lub prawnie przechowywane. Dokładne okresy ustawowe należy potwierdzić z doradcą prawnym w sytuacji administratora.",
        },
      ],
      de: [
        {
          type: "p",
          text: "Die Speicherung folgt Zweckbindung und Datensparsamkeit (DSGVO Art. 5 Abs. 1 lit. e):",
        },
        {
          type: "ul",
          items: [
            "Offene Anfragen ohne Kundenbeziehung: Löschung etwa 12 Monate nach der zuletzt erfassten Aktivität vorgesehen, sofern kein längerer Zeitraum erforderlich ist.",
            "Aktive Kunden / laufende Projekte: Aufbewahrung soweit für Vertragserfüllung und zugehörige Administration nötig; nicht durch routinemäßige Anfrage-Bereinigung gelöscht.",
            "Legal Hold / gesetzliche Aufbewahrung: Aufbewahrung, solange ein Legal-Hold-Flag gesetzt ist oder eine gesetzliche Aufbewahrungspflicht gilt (z. B. Handelskorrespondenz oder buchhalterische Vorschriften nach deutschem Recht, die längere Fristen verlangen können). Routinelöschung darf diese Sperren nicht überschreiben.",
            "Spam-Eingaben: können nach kürzerem operativen Zeitplan entfernt werden (z. B. 90 Tage), sobald Prüfbedarf endet.",
            "Browser-Präferenzen: bis Sie Website-Daten löschen oder Einstellungen ändern.",
          ],
        },
        {
          type: "p",
          text: "Automatische Bereinigungslogik entfernt nur Datensätze, die nicht als konvertierte Kunden markiert sind und nicht unter Legal Hold stehen, und deren letzte Aktivität älter als das konfigurierte Anfragefenster ist. Betreiber müssen Kunden- oder rechtlich aufzubewahrende Einträge entsprechend kennzeichnen. Genaue gesetzliche Fristen sollten mit Beratern für die Situation des Verantwortlichen abgestimmt werden.",
        },
      ],
    },
  },
  {
    id: "rights",
    titles: {
      en: "9. Your GDPR Rights",
      pl: "9. Twoje prawa na mocy RODO",
      de: "9. Ihre Rechte nach der DSGVO",
    },
    blocks: {
      en: [
        {
          type: "p",
          text: "Subject to statutory conditions, you may exercise the rights in GDPR Articles 15–22, including:",
        },
        {
          type: "ul",
          items: [
            "Access (Art. 15)",
            "Rectification (Art. 16)",
            "Erasure (Art. 17)",
            "Restriction of processing (Art. 18)",
            "Data portability (Art. 20), where applicable",
            "Objection to processing based on legitimate interests (Art. 21)",
            "Withdrawal of consent where processing is consent-based (Art. 7(3)), without affecting lawfulness before withdrawal",
          ],
        },
        {
          type: "p",
          text: `To exercise these rights, email ${contactEmail}. You also have the right to lodge a complaint with a supervisory authority (Art. 77). Because the site is operated from Germany, you may contact the authority of the German Land where the controller is established, or your local authority if you live elsewhere in the EU/EEA (including Poland). For Germany, see the Federal Commissioner for Data Protection and Freedom of Information (BfDI) and the competent state data protection authority (Landesbeauftragte). A directory is published at https://www.bfdi.bund.de/.`,
        },
      ],
      pl: [
        {
          type: "p",
          text: "Z zastrzeżeniem warunków ustawowych możesz korzystać z praw wynikających z art. 15–22 RODO, w tym:",
        },
        {
          type: "ul",
          items: [
            "Dostępu do danych (art. 15)",
            "Sprostowania (art. 16)",
            "Usunięcia (art. 17)",
            "Ograniczenia przetwarzania (art. 18)",
            "Przenoszenia danych (art. 20), gdy ma to zastosowanie",
            "Sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie (art. 21)",
            "Wycofania zgody, gdy przetwarzanie opiera się na zgodzie (art. 7 ust. 3), bez wpływu na zgodność z prawem przed wycofaniem",
          ],
        },
        {
          type: "p",
          text: `Aby skorzystać z tych praw, napisz na adres ${contactEmail}. Masz również prawo wnieść skargę do organu nadzorczego (art. 77). Ponieważ witryna jest obsługiwana z Niemiec, możesz zwrócić się do organu landu, w którym ma siedzibę administrator, lub do lokalnego organu, jeśli mieszkasz gdzie indziej w UE/EOG (w tym w Polsce). W Niemczech patrz Federalny Pełnomocnik ds. Ochrony Danych i Wolności Informacji (BfDI) oraz właściwy landowy organ ochrony danych (Landesbeauftragte). Katalog jest dostępny pod adresem https://www.bfdi.bund.de/.`,
        },
      ],
      de: [
        {
          type: "p",
          text: "Vorbehaltlich gesetzlicher Voraussetzungen können Sie die Rechte aus den DSGVO-Artikeln 15–22 ausüben, einschließlich:",
        },
        {
          type: "ul",
          items: [
            "Auskunft (Art. 15)",
            "Berichtigung (Art. 16)",
            "Löschung (Art. 17)",
            "Einschränkung der Verarbeitung (Art. 18)",
            "Datenübertragbarkeit (Art. 20), soweit anwendbar",
            "Widerspruch gegen Verarbeitung auf Grundlage berechtigter Interessen (Art. 21)",
            "Widerruf der Einwilligung, sofern die Verarbeitung einwilligungsbasiert ist (Art. 7 Abs. 3), ohne die Rechtmäßigkeit vor dem Widerruf zu beeinträchtigen",
          ],
        },
        {
          type: "p",
          text: `Zur Ausübung dieser Rechte schreiben Sie an ${contactEmail}. Sie haben außerdem das Recht, bei einer Aufsichtsbehörde Beschwerde einzulegen (Art. 77). Da die Website aus Deutschland betrieben wird, können Sie die Behörde des Bundeslandes kontaktieren, in dem der Verantwortliche ansässig ist, oder Ihre örtliche Behörde, wenn Sie anderswo in der EU/EWR leben (einschließlich Polen). Für Deutschland siehe den Bundesbeauftragten für den Datenschutz und die Informationsfreiheit (BfDI) und die zuständige Landesdatenschutzbehörde. Ein Verzeichnis finden Sie unter https://www.bfdi.bund.de/.`,
        },
      ],
    },
  },
  {
    id: "cookies",
    titles: {
      en: "10. Cookies and Similar Technologies",
      pl: "10. Pliki cookie i podobne technologie",
      de: "10. Cookies und ähnliche Technologien",
    },
    blocks: {
      en: [
        {
          type: "ul",
          items: [
            "Essential: language preference and privacy-preference storage required to operate the site as you configured it. These are necessary and are not offered as optional.",
            "Optional cookie-based analytics: not used. There is no Google Analytics or Google Tag Manager installation.",
            "Vercel Web Analytics: cookieless measurement as described in section 7; controllable via Cookie Settings as a privacy preference.",
          ],
        },
        {
          type: "p",
          text: 'A conventional "analytics cookies" toggle is therefore not modelling third-party cookie consent for GA-style trackers. The Customise panel explains categories that actually exist on this site.',
        },
      ],
      pl: [
        {
          type: "ul",
          items: [
            "Niezbędne: preferencja języka oraz przechowywanie ustawień prywatności wymagane do działania witryny zgodnie z Twoją konfiguracją. Są konieczne i nie są opcjonalne.",
            "Opcjonalna analityka oparta na plikach cookie: nie jest używana. Nie ma instalacji Google Analytics ani Google Tag Manager.",
            "Vercel Web Analytics: pomiar bez plików cookie, jak opisano w sekcji 7; można go kontrolować w Ustawieniach plików cookie jako preferencję prywatności.",
          ],
        },
        {
          type: "p",
          text: "Przełącznik „pliki cookie analityczne” nie odwzorowuje więc zgody na pliki cookie stron trzecich dla trackerów w stylu GA. Panel Dostosuj wyjaśnia kategorie faktycznie występujące w tej witrynie.",
        },
      ],
      de: [
        {
          type: "ul",
          items: [
            "Erforderlich: Sprachpräferenz und Speicherung von Datenschutzeinstellungen, die für den Betrieb der Website nach Ihrer Konfiguration nötig sind. Diese sind notwendig und nicht optional.",
            "Optionale cookiebasierte Analyse: wird nicht verwendet. Es gibt keine Installation von Google Analytics oder Google Tag Manager.",
            "Vercel Web Analytics: cookielose Messung wie in Abschnitt 7 beschrieben; steuerbar über Cookie-Einstellungen als Datenschutzpräferenz.",
          ],
        },
        {
          type: "p",
          text: "Ein herkömmlicher Schalter „Analyse-Cookies“ modelliert daher keine Drittanbieter-Cookie-Einwilligung für GA-ähnliche Tracker. Das Anpassen-Panel erläutert die Kategorien, die auf dieser Website tatsächlich vorkommen.",
        },
      ],
    },
  },
  {
    id: "security",
    titles: {
      en: "11. Data Security",
      pl: "11. Bezpieczeństwo danych",
      de: "11. Datensicherheit",
    },
    blocks: {
      en: [
        {
          type: "p",
          text: "Technical measures include HTTPS transport, server-side validation, spam heuristics, service-role restricted database writes for contact storage, and admin endpoints protected by a separate administrative key. No security measure is perfect; please use unique passwords on your own accounts and avoid sending unnecessary sensitive data through the contact form.",
        },
      ],
      pl: [
        {
          type: "p",
          text: "Środki techniczne obejmują transport HTTPS, walidację po stronie serwera, heurystyki antyspamowe, zapis do bazy z ograniczoną rolą serwisową dla przechowywania kontaktów oraz endpointy administracyjne chronione osobnym kluczem administracyjnym. Żaden środek bezpieczeństwa nie jest doskonały; używaj unikalnych haseł na własnych kontach i unikaj przesyłania zbędnych wrażliwych danych przez formularz kontaktowy.",
        },
      ],
      de: [
        {
          type: "p",
          text: "Technische Maßnahmen umfassen HTTPS-Transport, serverseitige Validierung, Spam-Heuristiken, Datenbankschreibzugriffe mit eingeschränkter Service-Rolle für Kontaktspeicherung sowie Admin-Endpunkte, die durch einen separaten Administrations-Schlüssel geschützt sind. Keine Sicherheitsmaßnahme ist perfekt; verwenden Sie eindeutige Passwörter für eigene Konten und vermeiden Sie unnötige Übermittlung sensibler Daten über das Kontaktformular.",
        },
      ],
    },
  },
  {
    id: "third-parties",
    titles: {
      en: "12. Third-Party Websites",
      pl: "12. Witryny stron trzecich",
      de: "12. Websites Dritter",
    },
    blocks: {
      en: [
        {
          type: "p",
          text: "Links to third-party sites (for example GitHub) are outside this controller’s responsibility. Their privacy practices are governed by their own policies.",
        },
      ],
      pl: [
        {
          type: "p",
          text: "Linki do witryn stron trzecich (np. GitHub) nie należą do odpowiedzialności tego administratora. Ich praktyki prywatności regulują własne polityki.",
        },
      ],
      de: [
        {
          type: "p",
          text: "Links zu Websites Dritter (z. B. GitHub) liegen außerhalb der Verantwortung dieses Verantwortlichen. Deren Datenschutzpraktiken richten sich nach deren eigenen Richtlinien.",
        },
      ],
    },
  },
  {
    id: "international",
    titles: {
      en: "13. International Visitors",
      pl: "13. Odwiedzający z zagranicy",
      de: "13. Internationale Besucher",
    },
    blocks: {
      en: [
        {
          type: "p",
          text: "The site serves visitors and clients in Germany, Poland and other countries. GDPR rights apply to individuals in the EU/EEA regardless of nationality when the controller offers services to them. Non-EU visitors should be aware that processing described here still occurs on EU-operated systems and potentially via international providers as noted above.",
        },
      ],
      pl: [
        {
          type: "p",
          text: "Witryna obsługuje odwiedzających i klientów w Niemczech, Polsce i innych państwach. Prawa RODO przysługują osobom w UE/EOG niezależnie od obywatelstwa, gdy administrator świadczy im usługi. Odwiedzający spoza UE powinni wiedzieć, że opisane tutaj przetwarzanie nadal odbywa się na systemach prowadzonych w UE i potencjalnie za pośrednictwem międzynarodowych dostawców, jak wskazano powyżej.",
        },
      ],
      de: [
        {
          type: "p",
          text: "Die Website richtet sich an Besucher und Kunden in Deutschland, Polen und anderen Ländern. DSGVO-Rechte gelten für Personen in der EU/EWR unabhängig von der Staatsangehörigkeit, wenn der Verantwortliche ihnen Dienste anbietet. Besucher außerhalb der EU sollten wissen, dass die hier beschriebene Verarbeitung weiterhin auf in der EU betriebenen Systemen und ggf. über internationale Anbieter wie oben genannt erfolgt.",
        },
      ],
    },
  },
  {
    id: "changes",
    titles: {
      en: "14. Changes to This Privacy Policy",
      pl: "14. Zmiany niniejszej polityki prywatności",
      de: "14. Änderungen dieser Datenschutzerklärung",
    },
    blocks: {
      en: [
        {
          type: "p",
          text: 'We may update this policy to reflect technical or legal changes. The "Last updated" date at the top will change when revisions are published. Material changes should be highlighted on the site where appropriate.',
        },
      ],
      pl: [
        {
          type: "p",
          text: "Możemy aktualizować niniejszą politykę, aby odzwierciedlić zmiany techniczne lub prawne. Data „Ostatnia aktualizacja” u góry zmieni się po opublikowaniu rewizji. Istotne zmiany powinny być odpowiednio wyróżnione w witrynie.",
        },
      ],
      de: [
        {
          type: "p",
          text: "Wir können diese Erklärung aktualisieren, um technische oder rechtliche Änderungen widerzuspiegeln. Das Datum „Zuletzt aktualisiert“ oben ändert sich bei Veröffentlichung von Überarbeitungen. Wesentliche Änderungen sollten auf der Website entsprechend hervorgehoben werden.",
        },
      ],
    },
  },
  {
    id: "contact",
    titles: {
      en: "15. Contact Information",
      pl: "15. Informacje kontaktowe",
      de: "15. Kontaktinformationen",
    },
    blocks: {
      en: [
        {
          type: "p",
          text: `Privacy requests: ${contactEmail}`,
        },
        {
          type: "p",
          text: `Controller postal identity: ${legalName}, ${postalAddress}`,
        },
      ],
      pl: [
        {
          type: "p",
          text: `Wnioski dotyczące prywatności: ${contactEmail}`,
        },
        {
          type: "p",
          text: `Tożsamość pocztowa administratora: ${legalName}, ${postalAddress}`,
        },
      ],
      de: [
        {
          type: "p",
          text: `Datenschutzanfragen: ${contactEmail}`,
        },
        {
          type: "p",
          text: `Postidentität des Verantwortlichen: ${legalName}, ${postalAddress}`,
        },
      ],
    },
  },
];

const privacyShell: Record<
  PrivacyLocale,
  Omit<PrivacyPolicyCopy, "updatedLine" | "sections">
> = {
  en: {
    eyebrow: "Legal",
    title: "Privacy Policy",
    lede:
      "This Privacy Policy explains how personal data is processed when you use pwlo.dev, including contact enquiries, essential site preferences, and privacy-friendly traffic measurement. It is written to meet transparency duties under the GDPR (in particular Articles 5, 6, 12 and 13).",
    tocTitle: "On this page",
    backLabel: "← Back to pwlo.dev",
    cookieSettingsInline: "Cookie Settings",
    openCookieSettings: "Open Cookie Settings",
  },
  pl: {
    eyebrow: "Informacje prawne",
    title: "Polityka prywatności",
    lede:
      "Niniejsza polityka prywatności wyjaśnia, jak przetwarzane są dane osobowe podczas korzystania z pwlo.dev, w tym zapytań kontaktowych, niezbędnych preferencji witryny oraz pomiaru ruchu przyjaznego prywatności. Została sporządzona w celu spełnienia obowiązków informacyjnych na mocy RODO (w szczególności art. 5, 6, 12 i 13).",
    tocTitle: "Na tej stronie",
    backLabel: "← Powrót do pwlo.dev",
    cookieSettingsInline: "Ustawienia plików cookie",
    openCookieSettings: "Otwórz ustawienia plików cookie",
  },
  de: {
    eyebrow: "Rechtliches",
    title: "Datenschutzerklärung",
    lede:
      "Diese Datenschutzerklärung erläutert, wie personenbezogene Daten verarbeitet werden, wenn Sie pwlo.dev nutzen — einschließlich Kontaktanfragen, erforderlicher Website-Präferenzen und datenschutzfreundlicher Traffic-Messung. Sie dient der Erfüllung von Transparenzpflichten nach der DSGVO (insbesondere Art. 5, 6, 12 und 13).",
    tocTitle: "Auf dieser Seite",
    backLabel: "← Zurück zu pwlo.dev",
    cookieSettingsInline: "Cookie-Einstellungen",
    openCookieSettings: "Cookie-Einstellungen öffnen",
  },
};

const updatedPrefix: Record<PrivacyLocale, string> = {
  en: "Last updated:",
  pl: "Ostatnia aktualizacja:",
  de: "Zuletzt aktualisiert:",
};

function buildSections(locale: PrivacyLocale): PrivacyPolicySection[] {
  return privacySections.map((section) => ({
    id: section.id,
    title: section.titles[locale],
    blocks: section.blocks[locale],
  }));
}

export function getPrivacyPolicyCopy(locale: PrivacyLocale): PrivacyPolicyCopy {
  return {
    ...privacyShell[locale],
    updatedLine: `${updatedPrefix[locale]} ${formatLastUpdated(locale)}`,
    sections: buildSections(locale),
  };
}