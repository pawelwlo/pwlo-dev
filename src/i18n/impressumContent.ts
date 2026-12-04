import { formatLastUpdated, legalController } from "@/data/legalController";

export type ImpressumBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

export type ImpressumSection = {
  id: string;
  title: string;
  blocks: ImpressumBlock[];
};

export type ImpressumCopy = {
  eyebrow: string;
  title: string;
  lede: string;
  updatedLine: string;
  backLabel: string;
  sections: ImpressumSection[];
};

type ImpressumLocale = "en" | "pl" | "de";

const {
  siteName,
  websiteUrl,
  contactEmail,
  legalName,
  postalAddress,
  vatId,
  commercialRegister,
  responsibleForContent,
} = legalController;

type SectionDef = {
  id: string;
  titles: Record<ImpressumLocale, string>;
  blocks: Record<ImpressumLocale, ImpressumBlock[]>;
};

const impressumSections: SectionDef[] = [
  {
    id: "provider",
    titles: {
      en: "Service provider",
      pl: "Dostawca usługi",
      de: "Diensteanbieter",
    },
    blocks: {
      en: [
        {
          type: "p",
          text: `Information pursuant to § 5 German Telemedia Act (TMG) and § 18 German State Media Treaty (MStV) for ${websiteUrl} (${siteName}).`,
        },
        {
          type: "ul",
          items: [
            `Legal name: ${legalName}`,
            `Address: ${postalAddress}`,
            `Website: ${websiteUrl}`,
          ],
        },
      ],
      pl: [
        {
          type: "p",
          text: `Informacja zgodnie z § 5 niemieckiej ustawy o telemediach (TMG) oraz § 18 niemieckiej umowy państwowej o mediach (MStV) dla ${websiteUrl} (${siteName}).`,
        },
        {
          type: "ul",
          items: [
            `Nazwa prawna: ${legalName}`,
            `Adres: ${postalAddress}`,
            `Witryna: ${websiteUrl}`,
          ],
        },
      ],
      de: [
        {
          type: "p",
          text: `Angaben gemäß § 5 TMG und § 18 MStV für ${websiteUrl} (${siteName}).`,
        },
        {
          type: "ul",
          items: [
            `Rechtlicher Name: ${legalName}`,
            `Anschrift: ${postalAddress}`,
            `Website: ${websiteUrl}`,
          ],
        },
      ],
    },
  },
  {
    id: "contact",
    titles: {
      en: "Contact",
      pl: "Kontakt",
      de: "Kontakt",
    },
    blocks: {
      en: [
        {
          type: "p",
          text: `Email: ${contactEmail}`,
        },
        {
          type: "p",
          text: "Please use email for initial contact. A verified postal address for formal correspondence is listed under Service provider once confirmed.",
        },
      ],
      pl: [
        {
          type: "p",
          text: `E-mail: ${contactEmail}`,
        },
        {
          type: "p",
          text: "Prosimy o pierwszy kontakt e-mailem. Zweryfikowany adres pocztowy do korespondencji formalnej jest podany w sekcji Dostawca usługi po potwierdzeniu.",
        },
      ],
      de: [
        {
          type: "p",
          text: `E-Mail: ${contactEmail}`,
        },
        {
          type: "p",
          text: "Bitte kontaktieren Sie uns zunächst per E-Mail. Eine verifizierte Postanschrift für formelle Korrespondenz ist unter Diensteanbieter aufgeführt, sobald bestätigt.",
        },
      ],
    },
  },
  {
    id: "register",
    titles: {
      en: "Commercial register",
      pl: "Rejestr handlowy",
      de: "Handelsregister",
    },
    blocks: {
      en: [
        {
          type: "p",
          text: commercialRegister,
        },
        {
          type: "p",
          text: "If the controller is not entered in a commercial register, this placeholder should state that fact once verified. Do not publish fictitious register numbers.",
        },
      ],
      pl: [
        {
          type: "p",
          text: commercialRegister,
        },
        {
          type: "p",
          text: "Jeśli administrator nie jest wpisany do rejestru handlowego, po weryfikacji należy to tutaj wskazać. Nie publikuj fikcyjnych numerów rejestrowych.",
        },
      ],
      de: [
        {
          type: "p",
          text: commercialRegister,
        },
        {
          type: "p",
          text: "Ist der Verantwortliche nicht im Handelsregister eingetragen, soll dies nach Verifizierung hier angegeben werden. Keine fiktiven Registernummern veröffentlichen.",
        },
      ],
    },
  },
  {
    id: "vat",
    titles: {
      en: "VAT identification",
      pl: "Identyfikacja VAT",
      de: "Umsatzsteuer-ID",
    },
    blocks: {
      en: [
        {
          type: "p",
          text: `VAT identification number pursuant to § 27a German VAT Act (UStG), where applicable: ${vatId}`,
        },
        {
          type: "p",
          text: "If no VAT ID has been assigned, replace the placeholder with a verified statement (for example that no VAT ID is shown because none applies).",
        },
      ],
      pl: [
        {
          type: "p",
          text: `Numer identyfikacji VAT zgodnie z § 27a niemieckiej ustawy o VAT (UStG), jeśli ma zastosowanie: ${vatId}`,
        },
        {
          type: "p",
          text: "Jeśli nie nadano numeru VAT, zastąp symbol zastępczy zweryfikowanym oświadczeniem (np. że numer VAT nie jest podawany, ponieważ nie ma zastosowania).",
        },
      ],
      de: [
        {
          type: "p",
          text: `Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG, soweit vorhanden: ${vatId}`,
        },
        {
          type: "p",
          text: "Wurde keine USt-IdNr. erteilt, ersetzen Sie den Platzhalter durch eine verifizierte Angabe (z. B. dass keine USt-IdNr. ausgewiesen wird, weil keine anfällt).",
        },
      ],
    },
  },
  {
    id: "content-responsibility",
    titles: {
      en: "Responsible for content",
      pl: "Odpowiedzialność za treść",
      de: "Verantwortlich für den Inhalt",
    },
    blocks: {
      en: [
        {
          type: "p",
          text: `Responsible for editorial content pursuant to § 18 (2) MStV: ${responsibleForContent}`,
        },
        {
          type: "p",
          text: `Postal address for service of process may match the provider address above once confirmed: ${postalAddress}`,
        },
      ],
      pl: [
        {
          type: "p",
          text: `Osoba odpowiedzialna za treści redakcyjne na podstawie § 18 ust. 2 MStV: ${responsibleForContent}`,
        },
        {
          type: "p",
          text: `Adres pocztowy do doręczeń może odpowiadać adresowi dostawcy powyżej po potwierdzeniu: ${postalAddress}`,
        },
      ],
      de: [
        {
          type: "p",
          text: `Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV: ${responsibleForContent}`,
        },
        {
          type: "p",
          text: `Zustellungsfähige Postanschrift kann nach Bestätigung der Anbieteranschrift oben entsprechen: ${postalAddress}`,
        },
      ],
    },
  },
  {
    id: "odr",
    titles: {
      en: "EU online dispute resolution",
      pl: "Pozasądowe rozwiązywanie sporów UE",
      de: "EU-Streitschlichtung",
    },
    blocks: {
      en: [
        {
          type: "p",
          text: "The European Commission provides a platform for online dispute resolution (ODR): https://ec.europa.eu/consumers/odr/",
        },
        {
          type: "p",
          text: "We are not obliged and are not generally willing to participate in dispute resolution proceedings before a consumer arbitration board, unless a separate agreement requires it. Business clients should address disputes directly via the contact details above.",
        },
      ],
      pl: [
        {
          type: "p",
          text: "Komisja Europejska udostępnia platformę pozasądowego rozwiązywania sporów online (ODR): https://ec.europa.eu/consumers/odr/",
        },
        {
          type: "p",
          text: "Nie jesteśmy zobowiązani ani co do zasady nie jesteśmy gotowi uczestniczyć w postępowaniach przed organem pozasądowego rozstrzygania sporów konsumenckich, o ile odrębna umowa tego nie wymaga. Klienci biznesowi powinni kierować spory bezpośrednio na dane kontaktowe powyżej.",
        },
      ],
      de: [
        {
          type: "p",
          text: "Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: https://ec.europa.eu/consumers/odr/",
        },
        {
          type: "p",
          text: "Wir sind nicht verpflichtet und grundsätzlich nicht bereit, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen, sofern keine gesonderte Vereinbarung dies verlangt. Geschäftskunden wenden sich bei Streitigkeiten direkt an die obigen Kontaktdaten.",
        },
      ],
    },
  },
  {
    id: "liability",
    titles: {
      en: "Liability for content and links",
      pl: "Odpowiedzialność za treści i linki",
      de: "Haftung für Inhalte und Links",
    },
    blocks: {
      en: [
        {
          type: "p",
          text: "As a service provider we are responsible for our own content on these pages under general laws. We are not obliged to monitor transmitted or stored third-party information or to investigate circumstances indicating illegal activity.",
        },
        {
          type: "p",
          text: "Obligations to remove or block use of information under general law remain unaffected. Liability is only possible from the time of knowledge of a specific infringement. Upon becoming aware of corresponding violations we will remove such content promptly.",
        },
        {
          type: "p",
          text: "This site contains links to external websites. We have no influence on their content and assume no liability for external content. The respective provider or operator of the pages is always responsible for linked content. Illegal links were not identifiable at the time of linking.",
        },
      ],
      pl: [
        {
          type: "p",
          text: "Jako dostawca usług odpowiadamy za własne treści na tych stronach na podstawie ogólnych przepisów prawa. Nie jesteśmy zobowiązani do monitorowania przekazywanych lub przechowywanych informacji stron trzecich ani do badania okoliczności wskazujących na działalność niezgodną z prawem.",
        },
        {
          type: "p",
          text: "Obowiązki usunięcia lub zablokowania korzystania z informacji na podstawie przepisów ogólnych pozostają nienaruszone. Odpowiedzialność jest możliwa dopiero od chwili wiedzy o konkretnym naruszeniu. Po uzyskaniu wiadomości o naruszeniach niezwłocznie usuniemy takie treści.",
        },
        {
          type: "p",
          text: "Witryna zawiera linki do zewnętrznych stron. Nie mamy wpływu na ich treść i nie ponosimy odpowiedzialności za treści zewnętrzne. Za treść linkowanych stron odpowiada zawsze odpowiedni dostawca lub operator. W chwili linkowania nie stwierdzono nielegalnych odnośników.",
        },
      ],
      de: [
        {
          type: "p",
          text: "Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Wir sind nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.",
        },
        {
          type: "p",
          text: "Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben unberührt. Eine diesbezügliche Haftung ist erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden entsprechender Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.",
        },
        {
          type: "p",
          text: "Diese Website enthält Links zu externen Websites. Auf deren Inhalte haben wir keinen Einfluss und übernehmen keine Haftung für fremde Inhalte. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber verantwortlich. Rechtswidrige Links waren zum Zeitpunkt der Verlinkung nicht erkennbar.",
        },
      ],
    },
  },
  {
    id: "copyright",
    titles: {
      en: "Copyright",
      pl: "Prawa autorskie",
      de: "Urheberrecht",
    },
    blocks: {
      en: [
        {
          type: "p",
          text: `Content, layout, design, code, and graphics on ${siteName} are protected by copyright and related rights unless marked otherwise. Reproduction, distribution, or public display beyond what is permitted by mandatory law or an express licence requires prior written consent from the rights holder.`,
        },
        {
          type: "p",
          text: "Third-party trademarks and logos remain the property of their respective owners. Portfolio references and client names are shown only where permitted.",
        },
        {
          type: "p",
          text: `Enquiries regarding use rights: ${contactEmail}`,
        },
      ],
      pl: [
        {
          type: "p",
          text: `Treści, układ, projekt, kod i grafika na ${siteName} są chronione prawem autorskim i pokrewnymi, o ile nie oznaczono inaczej. Powielanie, rozpowszechnianie lub publiczne udostępnianie wykraczające poza to, co dopuszcza przepis bezwzględnie obowiązujący lub wyraźna licencja, wymaga uprzedniej pisemnej zgody uprawnionego.`,
        },
        {
          type: "p",
          text: "Znaki towarowe i logotypy stron trzecich pozostają własnością odpowiednich podmiotów. Odniesienia portfolio i nazwy klientów są pokazywane wyłącznie tam, gdzie jest to dozwolone.",
        },
        {
          type: "p",
          text: `Zapytania dotyczące praw użytkowania: ${contactEmail}`,
        },
      ],
      de: [
        {
          type: "p",
          text: `Inhalte, Layout, Design, Code und Grafiken auf ${siteName} sind urheberrechtlich und verwandten Schutzrechten unterlegen, sofern nicht anders gekennzeichnet. Vervielfältigung, Verbreitung oder öffentliche Wiedergabe über das durch zwingendes Recht oder eine ausdrückliche Lizenz Erlaubte hinaus bedarf der vorherigen schriftlichen Zustimmung des Rechteinhabers.`,
        },
        {
          type: "p",
          text: "Marken und Logos Dritter bleiben Eigentum der jeweiligen Inhaber. Portfolio-Verweise und Kundennamen werden nur gezeigt, soweit dies erlaubt ist.",
        },
        {
          type: "p",
          text: `Anfragen zu Nutzungsrechten: ${contactEmail}`,
        },
      ],
    },
  },
];

const impressumShell: Record<
  ImpressumLocale,
  Omit<ImpressumCopy, "updatedLine" | "sections">
> = {
  en: {
    eyebrow: "Legal",
    title: "Impressum",
    lede:
      "Legal notice and provider identification for pwlo.dev, operated from Germany. Optional fields such as VAT ID or commercial register remain marked until verified or confirmed as not applicable.",
    backLabel: "← Back to pwlo.dev",
  },
  pl: {
    eyebrow: "Informacje prawne",
    title: "Impressum",
    lede:
      "Informacja prawna i identyfikacja dostawcy dla pwlo.dev, obsługiwanego z Niemiec. Opcjonalne pola (np. NIP UE / USt-IdNr. lub rejestr handlowy) pozostają oznaczone do weryfikacji lub potwierdzenia, że nie mają zastosowania.",
    backLabel: "← Powrót do pwlo.dev",
  },
  de: {
    eyebrow: "Rechtliches",
    title: "Impressum",
    lede:
      "Rechtliche Anbieterkennzeichnung für pwlo.dev, betrieben aus Deutschland. Optionale Angaben wie USt-IdNr. oder Handelsregister bleiben markiert, bis sie verifiziert oder als nicht einschlägig bestätigt sind.",
    backLabel: "← Zurück zu pwlo.dev",
  },
};

const updatedPrefix: Record<ImpressumLocale, string> = {
  en: "Last updated:",
  pl: "Ostatnia aktualizacja:",
  de: "Zuletzt aktualisiert:",
};

function buildSections(locale: ImpressumLocale): ImpressumSection[] {
  return impressumSections.map((section) => ({
    id: section.id,
    title: section.titles[locale],
    blocks: section.blocks[locale],
  }));
}

export function getImpressumCopy(locale: ImpressumLocale): ImpressumCopy {
  return {
    ...impressumShell[locale],
    updatedLine: `${updatedPrefix[locale]} ${formatLastUpdated(locale)}`,
    sections: buildSections(locale),
  };
}