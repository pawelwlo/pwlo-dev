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
  phone,
  legalName,
  postalAddress,
  postalCountry,
  vatId,
  economicId,
  responsibleForContent,
  countryOfEstablishment,
  businessStructure,
  businessStructureEn,
  businessStructurePl,
  businessClassification,
  businessClassificationEn,
  businessClassificationPl,
  businessDesignation,
  businessActivityFocus,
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
          text: `Information pursuant to § 5 of the German Digital Services Act (Digitale-Dienste-Gesetz — DDG) and, where editorial content is concerned, § 18 of the German Interstate Media Treaty (MStV) for ${websiteUrl}.`,
        },
        {
          type: "ul",
          items: [
            `Owner / legal name: ${legalName}`,
            `Business designation: ${businessDesignation}`,
            `Legal form: ${businessStructureEn}`,
            `Classification: ${businessClassificationEn}`,
            `Country of establishment: ${countryOfEstablishment}`,
            `Address: ${postalAddress}, ${postalCountry}`,
            `Website: ${websiteUrl}`,
          ],
        },
        {
          type: "p",
          text: `${siteName} is operated by ${legalName} as a German ${businessStructureEn}. It is not a GmbH, UG, or other company entered in the commercial register (Handelsregister).`,
        },
        {
          type: "p",
          text: `Main business activity: ${businessActivityFocus}.`,
        },
      ],
      pl: [
        {
          type: "p",
          text: `Informacja zgodnie z § 5 niemieckiej ustawy o usługach cyfrowych (Digitale-Dienste-Gesetz — DDG) oraz — w zakresie treści redakcyjnych — § 18 niemieckiej umowy państwowej o mediach (MStV) dla ${websiteUrl}.`,
        },
        {
          type: "ul",
          items: [
            `Właściciel / nazwa prawna: ${legalName}`,
            `Oznaczenie działalności: ${businessDesignation}`,
            `Forma prawna: ${businessStructurePl}`,
            `Klasyfikacja: ${businessClassificationPl}`,
            `Kraj siedziby: Niemcy`,
            `Adres: ${postalAddress}, ${postalCountry}`,
            `Witryna: ${websiteUrl}`,
          ],
        },
        {
          type: "p",
          text: `${siteName} jest prowadzone przez ${legalName} jako niemiecka ${businessStructurePl}. Nie jest to GmbH, UG ani inna spółka wpisana do rejestru handlowego (Handelsregister).`,
        },
        {
          type: "p",
          text: `Główny zakres działalności: ${businessActivityFocus}.`,
        },
      ],
      de: [
        {
          type: "p",
          text: `Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG) sowie — soweit journalistisch-redaktionelle Inhalte betroffen sind — § 18 MStV für ${websiteUrl}.`,
        },
        {
          type: "ul",
          items: [
            `Inhaber / rechtlicher Name: ${legalName}`,
            `Geschäftsbezeichnung: ${businessDesignation}`,
            `Rechtsform: ${businessStructure}`,
            `Einstufung: ${businessClassification}`,
            `Niederlassungsland: Deutschland`,
            `Anschrift: ${postalAddress}, ${postalCountry}`,
            `Website: ${websiteUrl}`,
          ],
        },
        {
          type: "p",
          text: `${siteName} wird von ${legalName} als ${businessStructure} betrieben. Es handelt sich nicht um eine GmbH, UG oder eine sonstige im Handelsregister eingetragene Gesellschaft.`,
        },
        {
          type: "p",
          text: `Tätigkeitsschwerpunkt: ${businessActivityFocus}.`,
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
          text: `Phone: ${phone}`,
        },
        {
          type: "p",
          text: `Postal address for formal correspondence: ${postalAddress}, ${postalCountry}.`,
        },
      ],
      pl: [
        {
          type: "p",
          text: `E-mail: ${contactEmail}`,
        },
        {
          type: "p",
          text: `Telefon: ${phone}`,
        },
        {
          type: "p",
          text: `Adres pocztowy do korespondencji formalnej: ${postalAddress}, ${postalCountry}.`,
        },
      ],
      de: [
        {
          type: "p",
          text: `E-Mail: ${contactEmail}`,
        },
        {
          type: "p",
          text: `Telefon: ${phone}`,
        },
        {
          type: "p",
          text: `Postanschrift für formelle Korrespondenz: ${postalAddress}, ${postalCountry}.`,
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
          text: `As an ${businessStructureEn}, the provider is not entered in the commercial register (Handelsregister). No Handelsregister number is published.`,
        },
      ],
      pl: [
        {
          type: "p",
          text: `Jako ${businessStructurePl} dostawca nie jest wpisany do niemieckiego rejestru handlowego (Handelsregister). Numer rejestrowy nie jest publikowany.`,
        },
      ],
      de: [
        {
          type: "p",
          text: `Als ${businessStructure} ist der Anbieter nicht im Handelsregister eingetragen. Es wird keine Handelsregisternummer veröffentlicht.`,
        },
      ],
    },
  },
  ...(vatId
    ? [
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
                type: "p" as const,
                text: `VAT identification number pursuant to § 27a German VAT Act (UStG): ${vatId}`,
              },
            ],
            pl: [
              {
                type: "p" as const,
                text: `Numer identyfikacji VAT zgodnie z § 27a niemieckiej ustawy o VAT (UStG): ${vatId}`,
              },
            ],
            de: [
              {
                type: "p" as const,
                text: `Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: ${vatId}`,
              },
            ],
          },
        } satisfies SectionDef,
      ]
    : economicId
      ? [
          {
            id: "economic-id",
            titles: {
              en: "Business identification number",
              pl: "Numer identyfikacji gospodarczej",
              de: "Wirtschafts-Identifikationsnummer",
            },
            blocks: {
              en: [
                {
                  type: "p" as const,
                  text: `Wirtschafts-Identifikationsnummer (W-IdNr.) pursuant to § 139c German Fiscal Code (AO), as required where applicable under § 5(1) no. 6 DDG: ${economicId}`,
                },
                {
                  type: "p" as const,
                  text: "This is not a VAT identification number (USt-IdNr.). No separate USt-IdNr. pursuant to § 27a UStG is published here.",
                },
              ],
              pl: [
                {
                  type: "p" as const,
                  text: `Wirtschafts-Identifikationsnummer (W-IdNr.) zgodnie z § 139c niemieckiej Ordynacji podatkowej (AO), o ile wymagane na podstawie § 5 ust. 1 nr 6 DDG: ${economicId}`,
                },
                {
                  type: "p" as const,
                  text: "To nie jest numer identyfikacji VAT (USt-IdNr.). Osobny USt-IdNr. zgodnie z § 27a UStG nie jest tutaj publikowany.",
                },
              ],
              de: [
                {
                  type: "p" as const,
                  text: `Wirtschafts-Identifikationsnummer (W-IdNr.) gemäß § 139c AO, soweit nach § 5 Abs. 1 Nr. 6 DDG anzugeben: ${economicId}`,
                },
                {
                  type: "p" as const,
                  text: "Dies ist keine Umsatzsteuer-Identifikationsnummer (USt-IdNr.). Eine gesonderte USt-IdNr. gemäß § 27a UStG wird hier nicht veröffentlicht.",
                },
              ],
            },
          } satisfies SectionDef,
        ]
      : []),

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
          text: `Responsible for content pursuant to § 18 (2) MStV: ${responsibleForContent}`,
        },
        {
          type: "p",
          text: `Service address: ${postalAddress}`,
        },
      ],
      pl: [
        {
          type: "p",
          text: `Osoba odpowiedzialna za treść na podstawie § 18 ust. 2 MStV: ${responsibleForContent}`,
        },
        {
          type: "p",
          text: `Adres do doręczeń: ${postalAddress}`,
        },
      ],
      de: [
        {
          type: "p",
          text: `Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV: ${responsibleForContent}`,
        },
        {
          type: "p",
          text: `Zustellungsfähige Anschrift: ${postalAddress}`,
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
    lede: `Provider identification for ${siteName} under German DDG. Operated from Germany by ${legalName} as an ${businessStructureEn} (${businessClassificationEn}).`,
    backLabel: "← Back to pwlo.dev",
  },
  pl: {
    eyebrow: "Informacje prawne",
    title: "Impressum",
    lede: `Identyfikacja dostawcy ${siteName} na podstawie niemieckiego DDG. Działalność prowadzona z Niemiec przez ${legalName} jako ${businessStructurePl} (${businessClassificationPl}).`,
    backLabel: "← Powrót do pwlo.dev",
  },
  de: {
    eyebrow: "Rechtliches",
    title: "Impressum",
    lede: `Anbieterkennzeichnung für ${siteName} nach dem DDG. Betrieben aus Deutschland von ${legalName} als ${businessStructure} (${businessClassification}).`,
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