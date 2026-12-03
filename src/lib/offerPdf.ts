import {
  comparisonFeatureKeys,
  formatOfferPriceRange,
  getPackagesForCategory,
  offerModules,
  type OfferCategoryId,
} from "@/data/offers";
import type { OfferCopy } from "@/i18n/offersCopy";
import { getOfferCopy } from "@/i18n/offersCopy";

type SaveOfferPdfInput = {
  locale: string;
  categoryId: OfferCategoryId;
  copy?: OfferCopy;
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const printStyles = `
    @page { size: A4; margin: 10mm 11mm; }
    :root {
      --ink: #1a2a33;
      --muted: #4a6270;
      --line: #c9d5dc;
      --accent: #c9a227;
      --accent-soft: #f7f1de;
      --panel: #f4f7f8;
    }
    * { box-sizing: border-box; }
    html, body { margin: 0; }
    body {
      color: var(--ink);
      font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
      font-size: 8.4pt;
      line-height: 1.28;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .sheet {
      min-height: 277mm;
      display: flex;
      flex-direction: column;
      page-break-after: always;
    }
    .sheet:last-child { page-break-after: auto; }
    header {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 12px;
      padding-bottom: 8px;
      border-bottom: 2px solid var(--ink);
      margin-bottom: 8px;
    }
    .brand { font-size: 14pt; font-weight: 700; letter-spacing: -0.03em; }
    .brand span { color: var(--accent); }
    .meta { text-align: right; color: var(--muted); font-size: 7.5pt; line-height: 1.35; }
    .eyebrow {
      margin: 0 0 2px;
      color: var(--accent);
      font-size: 7pt;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
    }
    h1 { margin: 0 0 6px; font-size: 13pt; line-height: 1.15; }
    .note, .tagline { margin: 0 0 8px; color: var(--muted); font-size: 7.8pt; }
    .note {
      padding: 6px 8px;
      background: var(--accent-soft);
      border-left: 3px solid var(--accent);
    }
    .grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 7px;
      flex: 1 1 auto;
    }
    .card {
      border: 1px solid var(--line);
      border-radius: 8px;
      padding: 8px 9px 7px;
      background: #fff;
      break-inside: avoid;
    }
    .card.featured {
      border-color: var(--accent);
      background: linear-gradient(180deg, #fffdf6 0%, #ffffff 55%);
    }
    .card-top { display: flex; justify-content: space-between; gap: 6px; }
    .card h2 { margin: 0; font-size: 11pt; }
    .badge {
      padding: 1px 6px;
      border-radius: 999px;
      background: var(--accent);
      font-size: 6.5pt;
      font-weight: 700;
    }
    .prices {
      margin-bottom: 6px;
      padding: 5px 6px;
      border-radius: 6px;
      background: var(--panel);
    }
    .prices .label, .label {
      display: block;
      color: var(--muted);
      font-size: 6.5pt;
      font-weight: 600;
      text-transform: uppercase;
    }
    .price-main { font-size: 11pt; font-weight: 700; }
  ul { margin: 0; padding-left: 13px; }
  li { margin-bottom: 1px; font-size: 7.5pt; }
  table { width: 100%; border-collapse: collapse; font-size: 7pt; margin-top: 8px; }
  th, td { border: 1px solid var(--line); padding: 4px 5px; text-align: center; }
  th:first-child, td:first-child { text-align: left; }
  .cols-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  .disclaimer {
    margin-top: auto;
    margin-bottom: 0;
    padding: 7px 8px;
    border: 1px solid var(--line);
    border-radius: 6px;
    background: var(--panel);
    color: var(--muted);
    font-size: 6.5pt;
    line-height: 1.4;
    break-inside: avoid;
  }
  footer {
    margin-top: 6px;
    padding-top: 6px;
    border-top: 1px solid var(--line);
    display: flex;
    justify-content: space-between;
    gap: 12px;
    color: var(--muted);
    font-size: 7.2pt;
  }
`;

/** Shared disclaimer markup for every offer PDF / print template. */
export function buildOfferLegalDisclaimerHtml(copy: OfferCopy) {
  return `<p class="disclaimer">${escapeHtml(copy.pdf.legalDisclaimer)}</p>`;
}

function buildPackageCards(locale: string, copy: OfferCopy, categoryId: OfferCategoryId) {
  return getPackagesForCategory(categoryId)
    .map((pkg) => {
      const pkgCopy = copy.packages[pkg.id];
      const priceLabel = formatOfferPriceRange(locale, pkg.minPrice, pkg.maxPrice, pkg.currency);
      const benefits = pkgCopy.cardBenefits
        .slice(0, 6)
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join("");
      const badge = pkgCopy.badge ? `<span class="badge">${escapeHtml(pkgCopy.badge)}</span>` : "";

      return `
        <article class="card${pkg.highlighted ? " featured" : ""}">
          <div class="card-top">
            <h2>${escapeHtml(pkgCopy.name)}</h2>
            ${badge}
          </div>
          <p class="tagline">${escapeHtml(pkgCopy.benefit)}</p>
          <div class="prices">
            <span class="label">${escapeHtml(copy.setupLabel)}</span>
            <div class="price-main">${escapeHtml(priceLabel)}</div>
            <span class="label">${escapeHtml(pkgCopy.priceCaption)}</span>
          </div>
          <ul>${benefits}</ul>
        </article>
      `;
    })
    .join("");
}

function buildComparisonTable(copy: OfferCopy, categoryId: OfferCategoryId) {
  const packages = getPackagesForCategory(categoryId);
  const header = packages
    .map((pkg) => `<th>${escapeHtml(copy.packages[pkg.id].name)}</th>`)
    .join("");
  const rows = comparisonFeatureKeys
    .map((featureKey) => {
      const cells = packages
        .map((pkg) => {
          const value = pkg.comparison[featureKey];
          const cell =
            value === "included" ? "✓" : value === "addon" ? copy.comparisonValueLabels.addon : "—";
          return `<td>${escapeHtml(cell)}</td>`;
        })
        .join("");
      return `<tr><th>${escapeHtml(copy.comparisonFeatureLabels[featureKey])}</th>${cells}</tr>`;
    })
    .join("");
  return `<h1>${escapeHtml(copy.pdf.comparisonPageTitle)}</h1><table><thead><tr><th></th>${header}</tr></thead><tbody>${rows}</tbody></table>`;
}

function buildModulesList(copy: OfferCopy) {
  const items = offerModules
    .map((id) => {
      const mod = copy.modules[id];
      return `<li><strong>${escapeHtml(mod.label)}</strong> — ${escapeHtml(mod.description)}</li>`;
    })
    .join("");
  return `<h1>${escapeHtml(copy.pdf.modulesPageTitle)}</h1><ul>${items}</ul>`;
}

function buildOngoingCosts(copy: OfferCopy) {
  const items = copy.ongoingCosts.items
    .map((item) => `<li><strong>${escapeHtml(item.title)}</strong> — ${escapeHtml(item.body)}</li>`)
    .join("");
  return `<h1>${escapeHtml(copy.pdf.ongoingPageTitle)}</h1><p class="tagline">${escapeHtml(copy.ongoingCosts.intro)}</p><ul>${items}</ul>`;
}

function buildWhyAndProcess(copy: OfferCopy) {
  const benefits = copy.collaborationBenefits
    .map((item) => `<li><strong>${escapeHtml(item.title)}</strong> — ${escapeHtml(item.body)}</li>`)
    .join("");
  const steps = copy.processSteps
    .map((step) => `<li><strong>${escapeHtml(step.title)}</strong> — ${escapeHtml(step.body)}</li>`)
    .join("");
  return `
    <h1>${escapeHtml(copy.pdf.whyPageTitle)}</h1>
    <ul>${benefits}</ul>
    <h1 style="margin-top:10px;">${escapeHtml(copy.pdf.processPageTitle)}</h1>
    <ul>${steps}</ul>
    <p class="note">${escapeHtml(copy.pdf.contactLine)}</p>
  `;
}

export function buildOfferPdfHtml(input: SaveOfferPdfInput) {
  const copy = input.copy ?? getOfferCopy(input.locale);
  const category = copy.categories[input.categoryId];
  const monthYear = new Intl.DateTimeFormat(input.locale, { month: "long", year: "numeric" }).format(
    new Date(),
  );
  const cards = buildPackageCards(input.locale, copy, input.categoryId);
  const comparison = buildComparisonTable(copy, input.categoryId);
  const modules = buildModulesList(copy);
  const ongoing = buildOngoingCosts(copy);
  const closing = buildWhyAndProcess(copy);

  const disclaimer = buildOfferLegalDisclaimerHtml(copy);

  const sheet = (body: string) => `
    <div class="sheet">
      <header>
        <div class="brand">pwlo<span>.dev</span></div>
        <div class="meta">${escapeHtml(category.label)} · ${escapeHtml(copy.pdf.netPricesNote)}<br />${escapeHtml(monthYear)}</div>
      </header>
      ${body}
      ${disclaimer}
      <footer>
        <div>${escapeHtml(copy.pdf.footerRight)}</div>
      </footer>
    </div>
  `;

  return `<!DOCTYPE html>
<html lang="${escapeHtml(input.locale)}">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(copy.eyebrow)} — ${escapeHtml(category.label)}</title>
  <style>${printStyles}</style>
</head>
<body>
  ${sheet(`
    <p class="eyebrow">${escapeHtml(copy.eyebrow)} · ${escapeHtml(category.label)}</p>
    <h1>${escapeHtml(copy.intro.headline)}</h1>
    <p class="tagline">${escapeHtml(copy.intro.description)}</p>
    <p class="tagline">${escapeHtml(copy.intro.supporting)}</p>
    <h1 style="font-size:11pt;">${escapeHtml(category.title)}</h1>
    <p class="note">${escapeHtml(copy.pricingNote)}</p>
    <div class="grid">${cards}</div>
  `)}
  ${sheet(`<div class="cols-2">${modules}${ongoing}</div>${comparison}`)}
  ${sheet(closing)}
</body>
</html>`;
}

export function getOfferPdfFilename(categoryId: OfferCategoryId) {
  return categoryId === "specialists"
    ? "pwlo-dev-oferta-specjalisci"
    : "pwlo-dev-oferta-lokalny-biznes";
}

export function saveOfferAsPdf(input: SaveOfferPdfInput) {
  const html = buildOfferPdfHtml(input);
  const filename = getOfferPdfFilename(input.categoryId);

  const iframe = document.createElement("iframe");
  iframe.setAttribute("aria-hidden", "true");
  iframe.style.cssText =
    "position:fixed;right:0;bottom:0;width:0;height:0;border:0;opacity:0;pointer-events:none";
  document.body.appendChild(iframe);

  const frameWindow = iframe.contentWindow;
  const frameDocument = frameWindow?.document;
  if (!frameWindow || !frameDocument) {
    iframe.remove();
    return false;
  }

  frameDocument.open();
  frameDocument.write(html);
  frameDocument.close();
  frameDocument.title = filename;

  const cleanup = () => window.setTimeout(() => iframe.remove(), 1000);
  const triggerPrint = () => {
    frameWindow.focus();
    frameWindow.print();
    cleanup();
  };

  if (frameDocument.readyState === "complete") {
    window.setTimeout(triggerPrint, 200);
  } else {
    iframe.addEventListener("load", () => window.setTimeout(triggerPrint, 200), { once: true });
  }

  return true;
}