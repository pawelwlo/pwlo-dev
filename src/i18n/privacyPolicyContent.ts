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

const {
  siteName,
  websiteUrl,
  contactEmail,
  legalName,
  postalAddress,
  businessStructureEn,
  businessStructurePl,
  businessStructure,
  businessClassificationEn,
  businessClassificationPl,
  businessClassification,
  countryOfEstablishment,
} = legalController;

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
          text: `The controller responsible for personal data processed through this website is ${legalName}, operating ${siteName} from ${countryOfEstablishment} as an ${businessStructureEn} and ${businessClassificationEn}. German law is the primary domestic legal framework for the controller; EU law — in particular the GDPR — applies alongside German rules including the BDSG where relevant.`,
        },
        {
          type: "ul",
          items: [
            `Controller / owner: ${legalName}`,
            `Business / brand name: ${siteName}`,
            `Legal form: ${businessStructureEn}`,
            `Classification: ${businessClassificationEn}`,
            `Country of establishment: ${countryOfEstablishment}`,
            `Postal address: ${postalAddress}`,
            `Email: ${contactEmail}`,
            `Website: ${websiteUrl}`,
          ],
        },
        {
          type: "p",
          text: `For privacy requests, use ${contactEmail}. Provider identification under the German DDG and further Impressum details are published on the Impressum page. This notice does not claim that every Polish or other national consumer-law requirement is governed exclusively by German law.`,
        },
      ],
      pl: [
        {
          type: "p",
          text: `Administratorem danych osobowych przetwarzanych za pośrednictwem tej witryny jest ${legalName}, prowadzący ${siteName} z Niemiec jako ${businessStructurePl} i ${businessClassificationPl}. Pierwotnym krajowym porządkiem prawnym administratora jest prawo niemieckie; prawo UE — w szczególności RODO — stosuje się wraz z przepisami niemieckimi, w tym BDSG, o ile mają zastosowanie.`,
        },
        {
          type: "ul",
          items: [
            `Administrator / właściciel: ${legalName}`,
            `Nazwa działalności / marki: ${siteName}`,
            `Forma prawna: ${businessStructurePl}`,
            `Klasyfikacja: ${businessClassificationPl}`,
            `Kraj siedziby: Niemcy`,
            `Adres korespondencyjny: ${postalAddress}`,
            `E-mail: ${contactEmail}`,
            `Witryna: ${websiteUrl}`,
          ],
        },
        {
          type: "p",
          text: `W sprawach dotyczących prywatności korzystaj z adresu ${contactEmail}. Identyfikacja dostawcy na podstawie niemieckiego DDG oraz dalsze dane Impressum są publikowane na stronie Impressum. Niniejsza informacja nie twierdzi, że każdy wymóg polskiego lub innego krajowego prawa konsumenckiego podlega wyłącznie prawu niemieckiemu.`,
        },
      ],
      de: [
        {
          type: "p",
          text: `Verantwortlicher für die über diese Website verarbeiteten personenbezogenen Daten ist ${legalName}, der ${siteName} aus Deutschland als ${businessStructure} und ${businessClassification} betreibt. Primärer innerstaatlicher Rechtsrahmen ist deutsches Recht; Unionsrecht — insbesondere die DSGVO — gilt neben deutschen Vorschriften einschließlich des BDSG, soweit einschlägig.`,
        },
        {
          type: "ul",
          items: [
            `Verantwortlicher / Inhaber: ${legalName}`,
            `Geschäfts- / Markenname: ${siteName}`,
            `Rechtsform: ${businessStructure}`,
            `Einstufung: ${businessClassification}`,
            `Niederlassungsland: Deutschland`,
            `Postanschrift: ${postalAddress}`,
            `E-Mail: ${contactEmail}`,
            `Website: ${websiteUrl}`,
          ],
        },
        {
          type: "p",
          text: `Für Datenschutzanfragen nutzen Sie ${contactEmail}. Die Anbieterkennzeichnung nach dem DDG und weitere Impressum-Angaben sind auf der Impressum-Seite veröffentlicht. Diese Erklärung behauptet nicht, dass jede polnische oder sonstige nationale verbraucherrechtliche Anforderung ausschließlich deutschem Recht unterliegt.`,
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
            "Website speed-check enquiries: website domain or URL, email address, and an optional message (see section 5).",
            "Technical anti-abuse signals: a honeypot field value (if filled) and approximate form completion time, used only to detect automated spam.",
            "Essential preference data: language preference and privacy / analytics preference flags stored in your browser (cookie and/or local storage).",
            "Aggregated usage measurement (only after you opt in): page views, referrers, coarse device / browser information and approximate location derived by Vercel Web Analytics (see section 8).",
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
            "Zapytania o sprawdzenie szybkości strony: domena lub adres URL witryny, adres e-mail oraz opcjonalna wiadomość (patrz sekcja 5).",
            "Techniczne sygnały anty-nadużyciowe: wartość pola pułapki (honeypot), jeśli zostało wypełnione, oraz przybliżony czas wypełnienia formularza — wyłącznie w celu wykrywania automatycznego spamu.",
            "Niezbędne dane preferencji: preferencja języka oraz ustawienia prywatności / analityki przechowywane w przeglądarce (plik cookie i/lub pamięć lokalna).",
            "Zagregowany pomiar ruchu (dopiero po wyrażeniu zgody): odsłony stron, odsyłające, zgrubne informacje o urządzeniu / przeglądarce oraz przybliżona lokalizacja z Vercel Web Analytics (patrz sekcja 8).",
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
            "Anfragen zur Website-Geschwindigkeitsprüfung: Website-Domain oder URL, E-Mail-Adresse und optionale Nachricht (siehe Abschnitt 5).",
            "Technische Missbrauchssignale: Wert eines Honeypot-Feldes (falls ausgefüllt) und ungefähre Formularbearbeitungszeit, ausschließlich zur Erkennung automatisierter Spam-Eingaben.",
            "Erforderliche Präferenzdaten: Sprachpräferenz sowie Datenschutz- / Analyse-Präferenzen, gespeichert in Ihrem Browser (Cookie und/oder lokaler Speicher).",
            "Aggregierte Nutzungsmessung (erst nach Ihrer Einwilligung): Seitenaufrufe, Referrer, grobe Geräte- / Browserinformationen und ungefähre Standortdaten über Vercel Web Analytics (siehe Abschnitt 8).",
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
            "Responding to free website speed-check enquiries — Article 6(1)(b) or Article 6(1)(f) (handling your requested analysis or reply), on the same basis as ordinary contact enquiries; not marketing consent.",
            "Operating the website securely (including spam filtering and essential preferences) — Article 6(1)(f).",
            "Vercel Web Analytics — Article 6(1)(a) consent only. The script is disabled by default and loads only after you explicitly opt in via Cookie Settings (Accept all or enabling analytics under Customise). Rejecting analytics or withdrawing your choice via Cookie Settings stops future loading for your browser.",
            "Legal obligations (for example accounting or defending legal claims) — Article 6(1)(c) where applicable.",
          ],
        },
        {
          type: "p",
          text: "We do not claim that all processing relies on consent. Consent (Article 6(1)(a)) applies to optional Vercel Web Analytics as described above. Contact and speed-check enquiries do not require a marketing consent checkbox.",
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
            "Odpowiadanie na bezpłatne zapytania o sprawdzenie szybkości strony — art. 6 ust. 1 lit. b lub lit. f (obsługa żądanej analizy lub odpowiedzi), na tej samej zasadzie co zwykłe zapytania kontaktowe; to nie jest zgoda marketingowa.",
            "Bezpieczne działanie witryny (w tym filtrowanie spamu i niezbędne preferencje) — art. 6 ust. 1 lit. f.",
            "Vercel Web Analytics — wyłącznie art. 6 ust. 1 lit. a (zgoda). Skrypt jest domyślnie wyłączony i ładuje się dopiero po wyraźnej zgodzie w Ustawieniach plików cookie (Zaakceptuj wszystkie lub włączenie analityki w Dostosuj). Odrzucenie analityki lub wycofanie wyboru w Ustawieniach plików cookie zatrzymuje dalsze ładowanie w Twojej przeglądarce.",
            "Obowiązki prawne (np. rachunkowość lub obrona roszczeń) — art. 6 ust. 1 lit. c, w stosownych przypadkach.",
          ],
        },
        {
          type: "p",
          text: "Nie twierdzimy, że całe przetwarzanie opiera się na zgodzie. Zgoda (art. 6 ust. 1 lit. a) dotyczy opcjonalnego Vercel Web Analytics, jak opisano powyżej. Zapytania kontaktowe i o sprawdzenie szybkości nie wymagają pola zgody marketingowej.",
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
            "Beantwortung kostenloser Anfragen zur Website-Geschwindigkeitsprüfung — Art. 6 Abs. 1 lit. b oder lit. f (Bearbeitung der angeforderten Analyse oder Antwort), analog zu üblichen Kontaktanfragen; keine Marketing-Einwilligung.",
            "Sicherer Betrieb der Website (einschließlich Spam-Filterung und erforderlicher Präferenzen) — Art. 6 Abs. 1 lit. f.",
            "Vercel Web Analytics — ausschließlich Art. 6 Abs. 1 lit. a (Einwilligung). Das Skript ist standardmäßig deaktiviert und wird erst nach ausdrücklicher Zustimmung über die Cookie-Einstellungen geladen (Alle akzeptieren oder Aktivierung der Analyse unter Anpassen). Ablehnung der Analyse oder Widerruf über die Cookie-Einstellungen beendet künftiges Laden in Ihrem Browser.",
            "Rechtliche Verpflichtungen (z. B. Buchführung oder Rechtsverteidigung) — Art. 6 Abs. 1 lit. c, soweit einschlägig.",
          ],
        },
        {
          type: "p",
          text: "Wir behaupten nicht, dass die gesamte Verarbeitung auf Einwilligung beruht. Einwilligung (Art. 6 Abs. 1 lit. a) gilt für optionales Vercel Web Analytics wie oben beschrieben. Kontakt- und Geschwindigkeitsprüfungsanfragen erfordern keine Marketing-Einwilligungs-Checkbox.",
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
    id: "speed-check",
    titles: {
      en: "5. Website speed-check form",
      pl: "5. Formularz sprawdzenia szybkości strony",
      de: "5. Formular zur Website-Geschwindigkeitsprüfung",
    },
    blocks: {
      en: [
        {
          type: "p",
          text: "The website speed-check form collects your website domain or URL, your email address, and an optional message. It uses the same submission path as the contact form: your data is sent to the Supabase Edge Function submit-lead and stored in the contact_submissions table.",
        },
        {
          type: "p",
          text: 'The submission is labelled with the name field value "Speed Audit Request". Your domain and any notes you provide are embedded in the message text. The controller receives an owner alert by email via Resend, and you receive a transactional confirmation email — the same pattern as for the contact form.',
        },
        {
          type: "p",
          text: "No external automated speed-testing service (such as PageSpeed Insights or Lighthouse APIs) receives your domain or email. The form is an enquiry requesting a manual speed audit response; processing is not contingent on a marketing consent checkbox.",
        },
        {
          type: "p",
          text: "Retention follows the same rules as other contact_submissions rows (see section 9): ordinary enquiries are targeted for deletion about 12 months after last activity; spam about 90 days; rows marked converted_to_client or legal_hold are excluded from routine purge.",
        },
      ],
      pl: [
        {
          type: "p",
          text: "Formularz sprawdzenia szybkości strony zbiera domenę lub adres URL witryny, adres e-mail oraz opcjonalną wiadomość. Korzysta z tej samej ścieżki wysyłki co formularz kontaktowy: dane trafiają do funkcji brzegowej Supabase submit-lead i są zapisywane w tabeli contact_submissions.",
        },
        {
          type: "p",
          text: 'Zgłoszenie jest oznaczone wartością pola nazwy „Speed Audit Request”. Twoja domena i ewentualne uwagi są umieszczone w treści wiadomości. Administrator otrzymuje powiadomienie e-mailem przez Resend, a Ty — transakcyjne potwierdzenie — tak samo jak przy formularzu kontaktowym.',
        },
        {
          type: "p",
          text: "Żadna zewnętrzna zautomatyzowana usługa testowania szybkości (np. API PageSpeed Insights lub Lighthouse) nie otrzymuje Twojej domeny ani e-maila. Formularz służy jako zapytanie o ręczną odpowiedź z audytem szybkości; przetwarzanie nie zależy od pola zgody marketingowej.",
        },
        {
          type: "p",
          text: "Przechowywanie podlega tym samym zasadom co inne wiersze contact_submissions (patrz sekcja 9): zwykłe zapytania — planowane usunięcie około 12 miesięcy po ostatniej aktywności; spam — około 90 dni; wiersze oznaczone converted_to_client lub legal_hold są wyłączone z rutynowego czyszczenia.",
        },
      ],
      de: [
        {
          type: "p",
          text: "Das Formular zur Website-Geschwindigkeitsprüfung erfasst Ihre Website-Domain oder URL, Ihre E-Mail-Adresse und eine optionale Nachricht. Es nutzt denselben Übermittlungsweg wie das Kontaktformular: Ihre Daten werden an die Supabase Edge Function submit-lead gesendet und in der Tabelle contact_submissions gespeichert.",
        },
        {
          type: "p",
          text: 'Die Eingabe wird mit dem Namensfeldwert „Speed Audit Request“ gekennzeichnet. Ihre Domain und etwaige Anmerkungen sind im Nachrichtentext enthalten. Der Verantwortliche erhält eine Betreiber-Benachrichtigung per E-Mail über Resend, und Sie erhalten eine transaktionale Bestätigungs-E-Mail — wie beim Kontaktformular.',
        },
        {
          type: "p",
          text: "Kein externer automatisierter Geschwindigkeitstest-Dienst (z. B. PageSpeed Insights- oder Lighthouse-APIs) erhält Ihre Domain oder E-Mail. Das Formular ist eine Anfrage auf eine manuelle Geschwindigkeitsaudit-Antwort; die Verarbeitung hängt nicht von einer Marketing-Einwilligungs-Checkbox ab.",
        },
        {
          type: "p",
          text: "Die Aufbewahrung folgt denselben Regeln wie andere contact_submissions-Zeilen (siehe Abschnitt 9): übliche Anfragen — Löschung etwa 12 Monate nach letzter Aktivität vorgesehen; Spam — etwa 90 Tage; als converted_to_client oder legal_hold markierte Zeilen sind von der Routinelöschung ausgenommen.",
        },
      ],
    },
  },
  {
    id: "processors",
    titles: {
      en: "6. Supabase, Resend and Vercel",
      pl: "6. Supabase, Resend i Vercel",
      de: "6. Supabase, Resend und Vercel",
    },
    blocks: {
      en: [
        {
          type: "ul",
          items: [
            "Supabase — processor for the database and Edge Functions used to receive and store contact and speed-check submissions. Access from the public website is limited to the intended Edge Function path; anonymous clients cannot read submission rows directly. The primary database region for this project is configured as West EU (Paris), identifier eu-west-3. Primary database storage and in-region backups for that project are in the EU. Operational logs, telemetry, and technical support access may involve processing outside the EEA under Supabase’s published DPA and subprocessor arrangements; not all Supabase processing is confined to the EU.",
            "Resend — processor for transactional email (owner alerts when a form is submitted and confirmation emails to submitters). Email content and delivery-related processing are handled under Resend’s published data processing terms. Resend’s documentation indicates that primary processing may occur outside the EU (for example in the United States), with Standard Contractual Clauses described as a transfer safeguard in its published DPA. Resend does not process exclusively in the EU.",
            "Vercel — hosts the public website and, if you opt in, Vercel Web Analytics. Primary facilities for Vercel services are commonly outside the EEA (for example the United States). Vercel’s published Data Processing Agreement (vercel.com/legal/dpa) is stated to apply to Pro and Enterprise customers. Hobby/free plans are not covered by that published DPA and are not licensed for commercial use; the controller must use a plan that permits commercial operation and, where personal data is processed, an applicable processing agreement.",
          ],
        },
        {
          type: "p",
          text: "Where providers transfer personal data outside the EEA, their published materials describe safeguards such as adequacy decisions or Standard Contractual Clauses. Subprocessors are listed in each provider’s published subprocessor documentation.",
        },
      ],
      pl: [
        {
          type: "ul",
          items: [
            "Supabase — podmiot przetwarzający dla bazy danych i funkcji brzegowych służących do odbioru i przechowywania zgłoszeń kontaktowych oraz o sprawdzenie szybkości. Dostęp z publicznej witryny jest ograniczony do przewidzianej ścieżki funkcji brzegowej; anonimowi klienci nie mogą bezpośrednio odczytywać wierszy zgłoszeń. Główny region bazy dla tego projektu jest skonfigurowany jako West EU (Paryż), identyfikator eu-west-3. Główne przechowywanie bazy i kopie zapasowe w regionie dla tego projektu znajdują się w UE. Logi operacyjne, telemetria i dostęp wsparcia technicznego mogą obejmować przetwarzanie poza EOG zgodnie z opublikowaną umową powierzenia i listą podprocesorów Supabase; nie całe przetwarzanie Supabase ogranicza się do UE.",
            "Resend — podmiot przetwarzający dla e-maili transakcyjnych (alerty dla właściciela przy wysłaniu formularza oraz potwierdzenia dla nadawcy). Treść wiadomości i przetwarzanie związane z doręczeniem odbywa się na podstawie opublikowanych warunków powierzenia Resend. Dokumentacja Resend wskazuje, że główne przetwarzanie może następować poza UE (np. w Stanach Zjednoczonych), a w opublikowanej umowie powierzenia opisane są standardowe klauzule umowne jako zabezpieczenie przekazania. Resend nie przetwarza wyłącznie w UE.",
            "Vercel — hosting publicznej witryny oraz, po Twojej zgodzie, Vercel Web Analytics. Główne obiekty usług Vercel są często poza EOG (np. Stany Zjednoczone). Opublikowana umowa powierzenia Vercel (vercel.com/legal/dpa) według dostawcy dotyczy klientów Pro i Enterprise. Plany Hobby/bezpłatne nie są objęte tą umową i nie są licencjonowane do użytku komercyjnego; administrator musi korzystać z planu dopuszczającego działalność komercyjną oraz — gdy przetwarzane są dane osobowe — z właściwej umowy powierzenia.",
          ],
        },
        {
          type: "p",
          text: "Gdy dostawcy przekazują dane osobowe poza EOG, w opublikowanych materiałach opisują zabezpieczenia, takie jak decyzje stwierdzające odpowiedni stopień ochrony lub standardowe klauzule umowne. Podprocesorów wymieniają w opublikowanej dokumentacji każdego dostawcy.",
        },
      ],
      de: [
        {
          type: "ul",
          items: [
            "Supabase — Auftragsverarbeiter für Datenbank und Edge Functions zum Empfang und zur Speicherung von Kontakt- und Geschwindigkeitsprüfungs-Eingaben. Der Zugriff von der öffentlichen Website ist auf den vorgesehenen Edge-Function-Pfad beschränkt; anonyme Clients können Eingabezeilen nicht direkt lesen. Die primäre Datenbankregion dieses Projekts ist als West EU (Paris), Kennung eu-west-3, konfiguriert. Primäre Datenspeicherung und regionale Backups für dieses Projekt liegen in der EU. Betriebslogs, Telemetrie und technischer Supportzugriff können Verarbeitung außerhalb des EWR betreffen gemäß Supabase’ veröffentlichtem AV-Vertrag und Unterauftragsverarbeiter-Informationen; nicht die gesamte Supabase-Verarbeitung ist auf die EU beschränkt.",
            "Resend — Auftragsverarbeiter für Transaktions-E-Mails (Betreiber-Alerts bei Formularabsendung und Bestätigungen an Absender). E-Mail-Inhalte und zustellungsbezogene Verarbeitung erfolgen unter Resends veröffentlichten Auftragsverarbeitungsbedingungen. Resends Dokumentation weist darauf hin, dass die Hauptverarbeitung außerhalb der EU erfolgen kann (z. B. in den USA), wobei Standardvertragsklauseln in der veröffentlichten AV-Vereinbarung als Transfergarantie beschrieben sind. Resend verarbeitet nicht ausschließlich in der EU.",
            "Vercel — Hosting der öffentlichen Website und, nach Ihrer Einwilligung, Vercel Web Analytics. Primäre Rechenzentren für Vercel-Dienste liegen häufig außerhalb des EWR (z. B. USA). Der veröffentlichte Auftragsverarbeitungsvertrag von Vercel (vercel.com/legal/dpa) gilt laut Anbieter für Pro- und Enterprise-Kunden. Hobby-/Gratis-Tarife sind davon nicht erfasst und nicht für kommerzielle Nutzung lizenziert; der Verantwortliche muss einen Tarif nutzen, der kommerziellen Betrieb erlaubt, und — soweit personenbezogene Daten verarbeitet werden — eine anwendbare Auftragsverarbeitung vereinbaren.",
          ],
        },
        {
          type: "p",
          text: "Übermitteln Anbieter personenbezogene Daten außerhalb des EWR, beschreiben ihre veröffentlichten Unterlagen Garantien wie Angemessenheitsbeschlüsse oder Standardvertragsklauseln. Unterauftragsverarbeiter sind in der jeweiligen veröffentlichten Dokumentation der Anbieter aufgeführt.",
        },
      ],
    },
  },
  {
    id: "transfers",
    titles: {
      en: "7. International Data Transfers",
      pl: "7. Międzynarodowe przekazywanie danych",
      de: "7. Internationale Datenübermittlungen",
    },
    blocks: {
      en: [
        {
          type: "p",
          text: "Personal data for this site is processed using a mix of EU-based storage and international service providers. The following reflects the configured project and published provider documentation:",
        },
        {
          type: "ul",
          items: [
            "Primary Supabase database storage for contact and speed-check submissions: EU (Paris / eu-west-3).",
            "Database backups for this project: in the same primary region.",
            "Supabase operational logs, telemetry, and support-related access: may occur outside the EEA as described in Supabase’s published materials.",
            "Email via Resend: content and delivery processing may occur outside the EEA; Resend’s published DPA references safeguards such as Standard Contractual Clauses for such transfers.",
            "Website hosting and optional Vercel Web Analytics: may involve processing outside the EEA.",
            "Further subprocessors: as listed in each provider’s published subprocessor information.",
          ],
        },
        {
          type: "p",
          text: "Where personal data is transferred to countries outside the EEA without an adequacy decision, GDPR Chapter V requires appropriate safeguards (for example Standard Contractual Clauses or other mechanisms recognised by law). Providers describe such safeguards in their published terms and DPAs; this notice summarises those public descriptions and does not state that any specific contractual instrument has been executed on behalf of the controller.",
        },
      ],
      pl: [
        {
          type: "p",
          text: "Dane osobowe dla tej witryny są przetwarzane z użyciem zarówno przechowywania w UE, jak i międzynarodowych dostawców usług. Poniżej odzwierciedlono skonfigurowany projekt i opublikowaną dokumentację dostawców:",
        },
        {
          type: "ul",
          items: [
            "Główne przechowywanie bazy Supabase dla zgłoszeń kontaktowych i o sprawdzenie szybkości: UE (Paryż / eu-west-3).",
            "Kopie zapasowe bazy dla tego projektu: w tym samym regionie głównym.",
            "Logi operacyjne, telemetria i dostęp związany ze wsparciem Supabase: mogą następować poza EOG, jak opisano w materiałach Supabase.",
            "E-mail przez Resend: treść i przetwarzanie doręczenia mogą następować poza EOG; opublikowana umowa powierzenia Resend odnosi się do zabezpieczeń, takich jak standardowe klauzule umowne.",
            "Hosting witryny i opcjonalne Vercel Web Analytics: mogą obejmować przetwarzanie poza EOG.",
            "Dalsi podprocesorzy: zgodnie z listami w opublikowanych materiałach każdego dostawcy.",
          ],
        },
        {
          type: "p",
          text: "Gdy dane osobowe są przekazywane do państw poza EOG bez decyzji stwierdzającej odpowiedni stopień ochrony, rozdział V RODO wymaga odpowiednich zabezpieczeń (np. standardowych klauzul umownych lub innych mechanizmów uznanych prawem). Dostawcy opisują takie zabezpieczenia w opublikowanych warunkach i umowach powierzenia; niniejsza informacja podsumowuje te publiczne opisy i nie stwierdza, że konkretny instrument umowny został zawarty w imieniu administratora.",
        },
      ],
      de: [
        {
          type: "p",
          text: "Personenbezogene Daten für diese Website werden mit einer Mischung aus EU-basierter Speicherung und internationalen Dienstleistern verarbeitet. Folgendes entspricht dem konfigurierten Projekt und der veröffentlichten Anbieterdokumentation:",
        },
        {
          type: "ul",
          items: [
            "Primäre Supabase-Datenspeicherung für Kontakt- und Geschwindigkeitsprüfungs-Eingaben: EU (Paris / eu-west-3).",
            "Datenbank-Backups für dieses Projekt: in derselben Primärregion.",
            "Supabase-Betriebslogs, Telemetrie und supportbezogener Zugriff: können außerhalb des EWR erfolgen, wie in Supabase-Materialien beschrieben.",
            "E-Mail über Resend: Inhalte und Zustellungsverarbeitung können außerhalb des EWR erfolgen; Resends veröffentlichte AV-Vereinbarung verweist auf Garantien wie Standardvertragsklauseln.",
            "Website-Hosting und optionales Vercel Web Analytics: können Verarbeitung außerhalb des EWR betreffen.",
            "Weitere Unterauftragsverarbeiter: wie in den veröffentlichten Unterauftragsverarbeiter-Listen jedes Anbieters aufgeführt.",
          ],
        },
        {
          type: "p",
          text: "Werden personenbezogene Daten in Staaten ohne Angemessenheitsbeschluss außerhalb des EWR übermittelt, verlangt DSGVO Kapitel V geeignete Garantien (z. B. Standardvertragsklauseln oder andere gesetzlich anerkannte Mechanismen). Anbieter beschreiben solche Garantien in veröffentlichten Bedingungen und AV-Verträgen; diese Erklärung fasst diese öffentlichen Beschreibungen zusammen und behauptet nicht, dass ein bestimmtes Vertragsinstrument im Namen des Verantwortlichen abgeschlossen wurde.",
        },
      ],
    },
  },
  {
    id: "analytics",
    titles: {
      en: "8. Vercel Web Analytics",
      pl: "8. Vercel Web Analytics",
      de: "8. Vercel Web Analytics",
    },
    blocks: {
      en: [
        {
          type: "p",
          text: `${siteName} may use Vercel Web Analytics for aggregated traffic measurement only after you give consent (GDPR Article 6(1)(a)). The analytics script is disabled by default and loads only when you choose Accept all or enable analytics under Customise in Cookie Settings. Rejecting analytics or withdrawing your choice in Cookie Settings prevents further loading for your browser.`,
        },
        {
          type: "p",
          text: "According to Vercel’s documentation:",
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
          text: "You can reject or withdraw consent for Vercel Web Analytics at any time via Cookie Settings in this policy, which stops future loading for your browser.",
        },
        {
          type: "p",
          text: "Events can be reviewed in the Vercel project dashboard under Analytics → Events. Retention and international processing for this product are described in Vercel’s then-current terms and published DPA.",
        },
      ],
      pl: [
        {
          type: "p",
          text: `${siteName} może korzystać z Vercel Web Analytics do zagregowanego pomiaru ruchu wyłącznie po Twojej zgodzie (art. 6 ust. 1 lit. a RODO). Skrypt analityczny jest domyślnie wyłączony i ładuje się dopiero po wyborze Zaakceptuj wszystkie lub włączeniu analityki w Dostosuj w Ustawieniach plików cookie. Odrzucenie analityki lub wycofanie wyboru w Ustawieniach plików cookie zapobiega dalszemu ładowaniu w Twojej przeglądarce.`,
        },
        {
          type: "p",
          text: "Zgodnie z dokumentacją Vercel:",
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
          text: "Możesz w każdej chwili odrzucić lub wycofać zgodę na Vercel Web Analytics w Ustawieniach plików cookie w niniejszej polityce, co zatrzymuje dalsze ładowanie w Twojej przeglądarce.",
        },
        {
          type: "p",
          text: "Zdarzenia można przeglądać w panelu projektu Vercel w Analytics → Events. Okres przechowywania i międzynarodowe przetwarzanie dla tego produktu są opisane w aktualnych warunkach Vercel i opublikowanej umowie powierzenia.",
        },
      ],
      de: [
        {
          type: "p",
          text: `${siteName} kann Vercel Web Analytics für aggregierte Traffic-Messung nur nach Ihrer Einwilligung nutzen (DSGVO Art. 6 Abs. 1 lit. a). Das Analyse-Skript ist standardmäßig deaktiviert und wird erst geladen, wenn Sie Alle akzeptieren oder die Analyse unter Anpassen in den Cookie-Einstellungen aktivieren. Ablehnung der Analyse oder Widerruf in den Cookie-Einstellungen verhindert künftiges Laden in Ihrem Browser.`,
        },
        {
          type: "p",
          text: "Laut Vercel-Dokumentation:",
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
          text: "Sie können die Einwilligung in Vercel Web Analytics jederzeit über die Cookie-Einstellungen in dieser Erklärung ablehnen oder widerrufen; dadurch wird künftiges Laden in Ihrem Browser gestoppt.",
        },
        {
          type: "p",
          text: "Ereignisse können im Vercel-Projektdashboard unter Analytics → Events eingesehen werden. Aufbewahrung und internationale Verarbeitung für dieses Produkt sind in den jeweils gültigen Vercel-Bedingungen und dem veröffentlichten AV-Vertrag beschrieben.",
        },
      ],
    },
  },
  {
    id: "retention",
    titles: {
      en: "9. Data Retention",
      pl: "9. Okres przechowywania danych",
      de: "9. Speicherdauer",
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
            "Ordinary contact and speed-check enquiries stored in contact_submissions: targeted for deletion approximately 12 months after last_activity_at, unless a longer period is required for another lawful purpose.",
            "Rows marked converted_to_client or legal_hold: excluded from the routine enquiry purge; retained while the flag applies or while contract / statutory duties require.",
            "Spam submissions: targeted for deletion on a shorter schedule (90 days) after review needs end.",
            "Browser preferences (language and privacy / analytics choices): until you clear site data or change settings.",
          ],
        },
        {
          type: "p",
          text: "Until an automatic purge schedule is configured and verified in production, the controller deletes eligible contact and speed-check enquiries manually according to the periods above (about 12 months for ordinary enquiries; about 90 days for spam), excluding rows marked converted_to_client or legal_hold. Database helpers and an Edge Function exist to support that deletion when invoked; they are not presented here as a running daily job.",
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
            "Zwykłe zapytania kontaktowe i o sprawdzenie szybkości w contact_submissions: planowane usunięcie około 12 miesięcy po last_activity_at, o ile dłuższy okres nie jest wymagany z innego uzasadnionego powodu.",
            "Wiersze oznaczone converted_to_client lub legal_hold: wyłączone z rutynowego czyszczenia zapytań; przechowywane, dopóki flaga obowiązuje lub dopóki wymagają tego umowa / obowiązki ustawowe.",
            "Zgłoszenia spam: planowane usunięcie według krótszego harmonogramu (90 dni) po zakończeniu potrzeb przeglądu.",
            "Preferencje przeglądarki (język oraz wybory prywatności / analityki): do czasu wyczyszczenia danych witryny lub zmiany ustawień.",
          ],
        },
        {
          type: "p",
          text: "Dopóki automatyczny harmonogram usuwania nie zostanie skonfigurowany i zweryfikowany w produkcji, administrator usuwa kwalifikujące się zapytania kontaktowe i o sprawdzenie szybkości ręcznie zgodnie z powyższymi okresami (około 12 miesięcy dla zwykłych zapytań; około 90 dni dla spamu), z wyłączeniem wierszy oznaczonych converted_to_client lub legal_hold. Pomocnicze funkcje bazy i funkcja brzegowa wspierają to usuwanie po ich uruchomieniu; nie są tu przedstawiane jako działające codzienne zadanie.",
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
            "Übliche Kontakt- und Geschwindigkeitsprüfungsanfragen in contact_submissions: Löschung etwa 12 Monate nach last_activity_at vorgesehen, sofern kein längerer Zeitraum aus einem anderen rechtmäßigen Zweck erforderlich ist.",
            "Als converted_to_client oder legal_hold markierte Zeilen: von der routinemäßigen Anfrage-Bereinigung ausgenommen; Aufbewahrung, solange die Kennzeichnung gilt oder Vertrag / gesetzliche Pflichten es erfordern.",
            "Spam-Eingaben: Löschung nach kürzerem Zeitplan (90 Tage) vorgesehen, sobald Prüfbedarf endet.",
            "Browser-Präferenzen (Sprache sowie Datenschutz- / Analyse-Wahlen): bis Sie Website-Daten löschen oder Einstellungen ändern.",
          ],
        },
        {
          type: "p",
          text: "Solange kein automatischer Löschzeitplan in der Produktion konfiguriert und geprüft ist, löscht der Verantwortliche berechtigte Kontakt- und Geschwindigkeitsprüfungsanfragen manuell nach den oben genannten Fristen (etwa 12 Monate für übliche Anfragen; etwa 90 Tage für Spam), ausgenommen als converted_to_client oder legal_hold markierte Zeilen. Datenbankhilfen und eine Edge Function unterstützen diese Löschung bei Aufruf; sie werden hier nicht als laufender täglicher Job dargestellt.",
        },
      ],
    },
  },
  {
    id: "rights",
    titles: {
      en: "10. Your GDPR Rights",
      pl: "10. Twoje prawa na mocy RODO",
      de: "10. Ihre Rechte nach der DSGVO",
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
          text: `To exercise these rights, email ${contactEmail}. Under Article 77 GDPR you have the right to lodge a complaint with a competent supervisory authority, typically in the EU/EEA member state of your habitual residence, place of work, or place of the alleged infringement. Because the controller is established in Garmisch-Partenkirchen, Bavaria, Germany, the competent German supervisory authority for this establishment is the Bayerisches Landesamt für Datenschutzaufsicht (BayLDA), https://www.lda.bayern.de/. Individuals in Poland may also lodge a complaint with the Urząd Ochrony Danych Osobowych (UODO), https://uodo.gov.pl/, where Polish law affords them that right; UODO does not replace BayLDA as the competent authority for the controller’s German establishment. A federal directory of German authorities is published at https://www.bfdi.bund.de/.`,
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
          text: `Aby skorzystać z tych praw, napisz na adres ${contactEmail}. Na podstawie art. 77 RODO masz prawo wnieść skargę do właściwego organu nadzorczego, zwykle w państwie członkowskim UE/EOG Twojego miejsca zamieszkania, pracy lub miejsca domniemanego naruszenia. Ponieważ administrator ma siedzibę w Garmisch-Partenkirchen w Bawarii (Niemcy), właściwym niemieckim organem nadzorczym dla tej siedziby jest Bayerisches Landesamt für Datenschutzaufsicht (BayLDA), https://www.lda.bayern.de/. Osoby w Polsce mogą również złożyć skargę do Urzędu Ochrony Danych Osobowych (UODO), https://uodo.gov.pl/, jeśli prawo polskie przyznaje im takie prawo; UODO nie zastępuje BayLDA jako organu właściwego dla niemieckiej siedziby administratora. Federalny katalog niemieckich organów jest dostępny pod adresem https://www.bfdi.bund.de/.`,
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
          text: `Zur Ausübung dieser Rechte schreiben Sie an ${contactEmail}. Nach Art. 77 DSGVO haben Sie das Recht, bei einer zuständigen Aufsichtsbehörde Beschwerde einzulegen, in der Regel in dem EU-/EWR-Mitgliedstaat Ihres gewöhnlichen Aufenthalts, Arbeitsplatzes oder des Ortes des mutmaßlichen Verstoßes. Da der Verantwortliche in Garmisch-Partenkirchen, Bayern, niedergelassen ist, ist die zuständige deutsche Aufsichtsbehörde für diese Niederlassung das Bayerische Landesamt für Datenschutzaufsicht (BayLDA), https://www.lda.bayern.de/. Personen in Polen können unter polnischem Recht auch beim Urząd Ochrony Danych Osobowych (UODO), https://uodo.gov.pl/, Beschwerde einlegen; das UODO ersetzt nicht das BayLDA als zuständige Behörde für die deutsche Niederlassung des Verantwortlichen. Ein bundesweites Verzeichnis deutscher Behörden finden Sie unter https://www.bfdi.bund.de/.`,
        },
      ],
    },
  },
  {
    id: "cookies",
    titles: {
      en: "11. Cookies and Similar Technologies",
      pl: "11. Pliki cookie i podobne technologie",
      de: "11. Cookies und ähnliche Technologien",
    },
    blocks: {
      en: [
        {
          type: "p",
          text: "Storage of and access to information on end-user devices is assessed under the GDPR and, where German telecommunications/telemedia privacy rules apply, the TDDDG (Telecommunications-Telemedia Data Protection Act), alongside the BDSG where relevant. Essential storage required to provide a service expressly requested by you is treated accordingly. Vercel Web Analytics loads only after explicit opt-in via Cookie Settings and is disabled by default.",
        },
        {
          type: "ul",
          items: [
            "Essential: language preference and privacy-preference storage required to operate the site as you configured it. These are necessary and are not offered as optional.",
            "Optional cookie-based analytics: not used. There is no Google Analytics or Google Tag Manager installation.",
            "Vercel Web Analytics: optional, consent-based measurement as described in section 8; not loaded until you opt in; you can reject or withdraw via Cookie Settings.",
          ],
        },
        {
          type: "p",
          text: 'The Customise panel explains categories that actually exist on this site. Privacy and analytics behaviour is as described in sections 8 and 11.',
        },
      ],
      pl: [
        {
          type: "p",
          text: "Przechowywanie informacji i dostęp do nich na urządzeniach użytkowników końcowych oceniane są na podstawie RODO oraz — o ile mają zastosowanie niemieckie przepisy o ochronie prywatności w telekomunikacji/telemediach — TDDDG (ustawa o ochronie danych w telekomunikacji i telemediach), a także BDSG, gdy jest to istotne. Niezbędne przechowywanie wymagane do świadczenia usługi wyraźnie żądanej przez Ciebie jest odpowiednio traktowane. Vercel Web Analytics ładuje się dopiero po wyraźnej zgodzie w Ustawieniach plików cookie i jest domyślnie wyłączone.",
        },
        {
          type: "ul",
          items: [
            "Niezbędne: preferencja języka oraz przechowywanie ustawień prywatności wymagane do działania witryny zgodnie z Twoją konfiguracją. Są konieczne i nie są opcjonalne.",
            "Opcjonalna analityka oparta na plikach cookie: nie jest używana. Nie ma instalacji Google Analytics ani Google Tag Manager.",
            "Vercel Web Analytics: opcjonalny pomiar wymagający zgody, jak opisano w sekcji 8; nie ładuje się do momentu opt-in; możesz odrzucić lub wycofać w Ustawieniach plików cookie.",
          ],
        },
        {
          type: "p",
          text: "Panel Dostosuj wyjaśnia kategorie faktycznie występujące w tej witrynie. Zachowanie dotyczące prywatności i analityki opisano w sekcjach 8 i 11.",
        },
      ],
      de: [
        {
          type: "p",
          text: "Speicherung von und Zugriff auf Informationen auf Endgeräten werden anhand der DSGVO und — soweit deutsche telekommunikations-/telemedienrechtliche Datenschutzvorschriften gelten — des TDDDG (Telekommunikation-Telemedien-Datenschutz-Gesetz) sowie des BDSG, soweit einschlägig, bewertet. Erforderliche Speicherung zur Bereitstellung eines von Ihnen ausdrücklich gewünschten Dienstes wird entsprechend behandelt. Vercel Web Analytics wird erst nach ausdrücklicher Einwilligung über die Cookie-Einstellungen geladen und ist standardmäßig deaktiviert.",
        },
        {
          type: "ul",
          items: [
            "Erforderlich: Sprachpräferenz und Speicherung von Datenschutzeinstellungen, die für den Betrieb der Website nach Ihrer Konfiguration nötig sind. Diese sind notwendig und nicht optional.",
            "Optionale cookiebasierte Analyse: wird nicht verwendet. Es gibt keine Installation von Google Analytics oder Google Tag Manager.",
            "Vercel Web Analytics: optionale, einwilligungsbasierte Messung wie in Abschnitt 8 beschrieben; kein Laden bis zur Einwilligung; Ablehnung oder Widerruf über Cookie-Einstellungen.",
          ],
        },
        {
          type: "p",
          text: "Das Anpassen-Panel erläutert die Kategorien, die auf dieser Website tatsächlich vorkommen. Datenschutz- und Analyseverhalten ist wie in den Abschnitten 8 und 11 beschrieben.",
        },
      ],
    },
  },
  {
    id: "security",
    titles: {
      en: "12. Data Security",
      pl: "12. Bezpieczeństwo danych",
      de: "12. Datensicherheit",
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
      en: "13. Third-Party Websites",
      pl: "13. Witryny stron trzecich",
      de: "13. Websites Dritter",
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
      en: "14. International Visitors",
      pl: "14. Odwiedzający z zagranicy",
      de: "14. Internationale Besucher",
    },
    blocks: {
      en: [
        {
          type: "p",
          text: "The site serves visitors and clients in Germany, Poland and other countries. The controller is established in Germany; German law is the primary domestic framework, and EU legislation (especially the GDPR) applies. GDPR rights apply to individuals in the EU/EEA regardless of nationality when the controller offers services to them. This does not mean that every Polish or other national consumer-protection rule is replaced by German law alone. Processing uses the primary Supabase database in the EU (Paris) as described in sections 6 and 7, and also international providers such as Resend and Vercel; Supabase operational logs, telemetry, or support access may occur outside the EEA. Visitors outside the EU should read those sections when assessing where their data may be processed.",
        },
      ],
      pl: [
        {
          type: "p",
          text: "Witryna obsługuje odwiedzających i klientów w Niemczech, Polsce i innych państwach. Administrator ma siedzibę w Niemczech; pierwotnym krajowym porządkiem prawnym jest prawo niemieckie, a prawo UE (w szczególności RODO) ma zastosowanie. Prawa RODO przysługują osobom w UE/EOG niezależnie od obywatelstwa, gdy administrator świadczy im usługi. Nie oznacza to, że każdy polski lub inny krajowy przepis konsumencki zostaje zastąpiony wyłącznie prawem niemieckim. Przetwarzanie korzysta z głównej bazy Supabase w UE (Paryż), jak opisano w sekcjach 6 i 7, oraz z międzynarodowych dostawców takich jak Resend i Vercel; logi operacyjne, telemetria lub dostęp wsparcia Supabase mogą następować poza EOG. Odwiedzający spoza UE powinni zapoznać się z tymi sekcjami, oceniając, gdzie ich dane mogą być przetwarzane.",
        },
      ],
      de: [
        {
          type: "p",
          text: "Die Website richtet sich an Besucher und Kunden in Deutschland, Polen und anderen Ländern. Der Verantwortliche ist in Deutschland niedergelassen; primärer innerstaatlicher Rahmen ist deutsches Recht, und Unionsrecht (insbesondere die DSGVO) gilt. DSGVO-Rechte gelten für Personen in der EU/EWR unabhängig von der Staatsangehörigkeit, wenn der Verantwortliche ihnen Dienste anbietet. Das bedeutet nicht, dass jede polnische oder sonstige nationale Verbraucherschutzregel allein durch deutsches Recht ersetzt wird. Die Verarbeitung nutzt die primäre Supabase-Datenbank in der EU (Paris) wie in den Abschnitten 6 und 7 beschrieben sowie internationale Anbieter wie Resend und Vercel; Supabase-Betriebslogs, Telemetrie oder Supportzugriff können außerhalb des EWR erfolgen. Besucher außerhalb der EU sollten diese Abschnitte lesen, wenn sie einschätzen, wo ihre Daten verarbeitet werden können.",
        },
      ],
    },
  },
  {
    id: "changes",
    titles: {
      en: "15. Changes to This Privacy Policy",
      pl: "15. Zmiany niniejszej polityki prywatności",
      de: "15. Änderungen dieser Datenschutzerklärung",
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
      en: "16. Contact Information",
      pl: "16. Informacje kontaktowe",
      de: "16. Kontaktinformationen",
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
      "This Privacy Policy explains how personal data is processed when you use pwlo.dev, including contact enquiries, essential site preferences, and privacy-friendly traffic measurement. It is written for transparency under the GDPR (in particular Articles 5, 6, 12 and 13), with German BDSG and — where device storage/access rules apply — TDDDG also considered. The controller is established in Germany.",
    tocTitle: "On this page",
    backLabel: "← Back to pwlo.dev",
    cookieSettingsInline: "Cookie Settings",
    openCookieSettings: "Open Cookie Settings",
  },
  pl: {
    eyebrow: "Informacje prawne",
    title: "Polityka prywatności",
    lede:
      "Niniejsza polityka prywatności wyjaśnia, jak przetwarzane są dane osobowe podczas korzystania z pwlo.dev, w tym zapytań kontaktowych, niezbędnych preferencji witryny oraz pomiaru ruchu przyjaznego prywatności. Została sporządzona z myślą o przejrzystości na mocy RODO (w szczególności art. 5, 6, 12 i 13), z uwzględnieniem niemieckiego BDSG oraz — gdy mają zastosowanie reguły przechowywania/dostępu na urządzeniach — TDDDG. Administrator ma siedzibę w Niemczech.",
    tocTitle: "Na tej stronie",
    backLabel: "← Powrót do pwlo.dev",
    cookieSettingsInline: "Ustawienia plików cookie",
    openCookieSettings: "Otwórz ustawienia plików cookie",
  },
  de: {
    eyebrow: "Rechtliches",
    title: "Datenschutzerklärung",
    lede:
      "Diese Datenschutzerklärung erläutert, wie personenbezogene Daten verarbeitet werden, wenn Sie pwlo.dev nutzen — einschließlich Kontaktanfragen, erforderlicher Website-Präferenzen und datenschutzfreundlicher Traffic-Messung. Sie dient der Transparenz nach der DSGVO (insbesondere Art. 5, 6, 12 und 13); ergänzend werden das BDSG und — soweit Speicherung/Zugriff auf Endgeräten betroffen ist — das TDDDG berücksichtigt. Der Verantwortliche ist in Deutschland niedergelassen.",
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