import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CalendarCheck,
  CalendarDays,
  Check,
  ChevronDown,
  Contact,
  CreditCard,
  Download,
  Globe,
  HelpCircle,
  Languages,
  Lock,
  Mail,
  MessageSquare,
  Minus,
  Plug,
  Plus,
  ShoppingBag,
  Store,
  TrendingUp,
  Users,
  Video,
  X,
  type LucideIcon,
} from "lucide-react";

import {
  comparisonFeatureKeys,
  CUSTOM_PROJECT_ID,
  DEFAULT_LANGUAGE_QUANTITY,
  MAX_LANGUAGE_QUANTITY,
  MIN_LANGUAGE_QUANTITY,
  estimateProjectPrice,
  formatEstimateRange,
  formatFromPrice,
  formatOfferPriceRange,
  getBillableExtras,
  getExtraLineTotal,
  getModuleAvailability,
  getModuleDefinition,
  getPackageById,
  getPackagesForCategory,
  maintenancePlans,
  maintenancePlansPublished,
  offerModules,
  reconcileSelectedExtras,
  type ComparisonFeatureKey,
  type ComparisonValue,
  type OfferCategoryId,
  type OfferModuleId,
  type OfferPackageDefinition,
  type OfferPackageId,
} from "@/data/offers";
import {
  type OfferEnquirePayload,
  type ProjectConfigPayload,
} from "@/components/offers/projectConfig";

export type { OfferEnquirePayload, ProjectConfigPayload };
import {
  getOfferCopy,
  type OfferCopy,
  type OfferPackageCopy,
} from "@/i18n/offersCopy";
import { type Locale } from "@/i18n/translations";
import { saveOfferAsPdf } from "@/lib/offerPdf";
import {
  loadOfferSelectionDraft,
  saveOfferSelectionDraft,
  type OfferTabId,
  type SelectedPackageId,
} from "@/lib/offerSelectionPersistence";

const packageIconMap: Record<OfferPackageDefinition["icon"], LucideIcon> = {
  globe: Globe,
  store: Store,
  "calendar-check": CalendarCheck,
  "trending-up": TrendingUp,
  contact: Contact,
  "shopping-bag": ShoppingBag,
  "calendar-days": CalendarDays,
  video: Video,
};

const moduleIconMap: Record<OfferModuleId, LucideIcon> = {
  bookings: CalendarCheck,
  payments: CreditCard,
  shop: ShoppingBag,
  languages: Languages,
  video: Video,
  chat: MessageSquare,
  newsletter: Mail,
  blog: BookOpen,
  accounts: Users,
  notifications: Mail,
  analytics: BarChart3,
  integrations: Plug,
};

type OfferExperienceProps = {
  locale: Locale | string;
  initialCategoryId?: OfferCategoryId;
  onEnquire?: (payload: OfferEnquirePayload) => void;
  className?: string;
};

function PackageBadges({
  pkgCopy,
  isSelected,
  selectedLabel,
}: {
  pkgCopy: OfferPackageCopy;
  isSelected: boolean;
  selectedLabel: string;
}) {
  return (
    <PackageBadgeStack>
      {pkgCopy.badge ? <span className="offer-experience-badge">{pkgCopy.badge}</span> : null}
      {isSelected ? <span className="offer-experience-badge offer-selected-badge">{selectedLabel}</span> : null}
    </PackageBadgeStack>
  );
}

function PackageBadgeStack({ children }: { children: ReactNode }) {
  return <div className="offer-card-badges">{children}</div>;
}

function OfferStickyBar({
  copy,
  packageName,
  priceLabel,
  extraCount,
  onEnquire,
}: {
  copy: OfferCopy;
  packageName: string;
  priceLabel: string;
  extraCount: number;
  onEnquire: () => void;
}) {
  return (
    <div className="offer-sticky-bar" role="region" aria-label={copy.projectSummary.title}>
      <div className="offer-sticky-bar-inner">
        <span className="offer-sticky-package">{packageName}</span>
        <span className="offer-sticky-sep" aria-hidden>
          ·
        </span>
        <span className="offer-sticky-price">{priceLabel}</span>
        {extraCount > 0 ? (
          <>
            <span className="offer-sticky-sep" aria-hidden>
              ·
            </span>
            <span className="offer-sticky-extras">{copy.stickyBar.extras(extraCount)}</span>
          </>
        ) : null}
        <button type="button" className="primary-button offer-sticky-cta" onClick={onEnquire}>
          {copy.stickyBar.enquireCta}
        </button>
      </div>
    </div>
  );
}

function ComparisonCell({ value, copy }: { value: ComparisonValue; copy: OfferCopy }) {
  const label = copy.comparisonValueLabels[value];
  if (value === "included") {
    return (
      <span className="offer-experience-comparison-included" title={label}>
        <Check size={16} aria-hidden />
        <span className="sr-only">{label}</span>
      </span>
    );
  }
  if (value === "optional") {
    return (
      <span title={label}>
        <Minus size={16} aria-hidden />
        <span className="sr-only">{label}</span>
      </span>
    );
  }
  return (
    <span title={label}>
      <HelpCircle size={16} aria-hidden />
      <span className="sr-only">{label}</span>
    </span>
  );
}

export function OfferExperience({
  locale,
  initialCategoryId = "specialists",
  onEnquire,
  className = "",
}: OfferExperienceProps) {
  const copy = useMemo(() => getOfferCopy(locale), [locale]);
  const restoredSelection = useMemo(() => loadOfferSelectionDraft(), []);
  const [categoryId, setCategoryId] = useState<OfferCategoryId>(
    () => restoredSelection?.categoryId ?? initialCategoryId,
  );
  const [activeTab, setActiveTab] = useState<OfferTabId>(
    () => restoredSelection?.activeTab ?? initialCategoryId,
  );
  const [expandedPackages, setExpandedPackages] = useState<Record<string, boolean>>({});
  const [comparisonOpen, setComparisonOpen] = useState(false);
  const [selectedPackageId, setSelectedPackageId] = useState<SelectedPackageId>(
    () => restoredSelection?.selectedPackageId ?? null,
  );
  const [selectedModules, setSelectedModules] = useState<Set<OfferModuleId>>(
    () => new Set(restoredSelection?.selectedModules ?? []),
  );
  const [languageQuantity, setLanguageQuantity] = useState(
    () => restoredSelection?.languageQuantity ?? DEFAULT_LANGUAGE_QUANTITY,
  );
  const [includedNotice, setIncludedNotice] = useState<string | null>(null);
  const packagesSectionRef = useRef<HTMLElement>(null);
  const modulesSectionRef = useRef<HTMLElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const isCustomTab = activeTab === CUSTOM_PROJECT_ID;

  useEffect(() => {
    saveOfferSelectionDraft({
      categoryId,
      activeTab,
      selectedPackageId,
      selectedModules: Array.from(selectedModules),
      languageQuantity,
    });
  }, [activeTab, categoryId, languageQuantity, selectedModules, selectedPackageId]);

  const category = copy.categories[categoryId];
  const packages = useMemo(() => getPackagesForCategory(categoryId), [categoryId]);

  const billableExtras = useMemo(
    () => getBillableExtras(selectedPackageId, selectedModules, languageQuantity),
    [selectedPackageId, selectedModules, languageQuantity],
  );

  const extraModuleIds = billableExtras.map((item) => item.id);
  const selectedModuleLabels = billableExtras.map((item) => copy.modules[item.id].label);
  const priceEstimate = useMemo(
    () => estimateProjectPrice(selectedPackageId, selectedModules, languageQuantity),
    [selectedPackageId, selectedModules, languageQuantity],
  );

  const scrollToSection = useCallback((element: HTMLElement | null) => {
    if (!element) {
      return;
    }
  const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior = reducedMotion ? "auto" : "smooth";
    const scrollRoot =
      rootRef.current?.closest(".window-body") ??
      rootRef.current?.parentElement ??
      null;
    if (scrollRoot instanceof HTMLElement && scrollRoot.scrollHeight > scrollRoot.clientHeight) {
      const rootRect = scrollRoot.getBoundingClientRect();
      const targetRect = element.getBoundingClientRect();
      const nextTop = scrollRoot.scrollTop + (targetRect.top - rootRect.top) - 12;
      scrollRoot.scrollTo({ top: Math.max(0, nextTop), behavior });
      return;
    }
    element.scrollIntoView({ behavior, block: "start" });
  }, []);

  const applyExtrasReconciliation = useCallback(
    (packageId: SelectedPackageId, extras: Set<OfferModuleId>) => {
      const { next, removed } = reconcileSelectedExtras(packageId, extras);
      if (removed.length > 0) {
        setIncludedNotice(copy.includedModulesNotice(removed.map((id) => copy.modules[id].label)));
      } else {
        setIncludedNotice(null);
      }
      if (!next.has("languages")) {
        setLanguageQuantity(DEFAULT_LANGUAGE_QUANTITY);
      }
      return next;
    },
    [copy],
  );

  const handleSelectPackage = (packageId: OfferPackageId) => {
    if (selectedPackageId === packageId) {
      setSelectedPackageId(null);
      setIncludedNotice(null);
      return;
    }
    setSelectedPackageId(packageId);
    setSelectedModules((extras) => applyExtrasReconciliation(packageId, extras));
    window.requestAnimationFrame(() => scrollToSection(modulesSectionRef.current));
  };

  const handleTabChange = (tab: OfferTabId) => {
    setActiveTab(tab);
    setIncludedNotice(null);
    if (tab === CUSTOM_PROJECT_ID) {
      setSelectedPackageId(CUSTOM_PROJECT_ID);
      setSelectedModules((extras) => applyExtrasReconciliation(CUSTOM_PROJECT_ID, extras));
      return;
    }
    setCategoryId(tab);
    setSelectedPackageId(null);
    setSelectedModules(new Set());
    setLanguageQuantity(DEFAULT_LANGUAGE_QUANTITY);
  };

  const clearConfiguration = () => {
    if (isCustomTab) {
      setSelectedModules(new Set());
      setLanguageQuantity(DEFAULT_LANGUAGE_QUANTITY);
      setIncludedNotice(null);
      return;
    }
    setSelectedPackageId(null);
    setSelectedModules(new Set());
    setLanguageQuantity(DEFAULT_LANGUAGE_QUANTITY);
    setIncludedNotice(null);
  };

  const buildConfigPayload = (): ProjectConfigPayload => {
    const pkg =
      selectedPackageId && selectedPackageId !== CUSTOM_PROJECT_ID
        ? getPackageById(selectedPackageId)
        : undefined;
    const isCustom = selectedPackageId === CUSTOM_PROJECT_ID;
    const packageName = isCustom
      ? copy.customProject.title
      : selectedPackageId && pkg
        ? copy.packages[selectedPackageId].name
        : copy.projectSummary.noPackage;
    const priceLabel = pkg
      ? formatOfferPriceRange(locale, pkg.minPrice, pkg.maxPrice, pkg.currency)
      : undefined;
    const billableExtrasView = billableExtras.map((item) => ({
      id: item.id,
      name: copy.modules[item.id].label,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      lineTotal: item.lineTotal,
      priceLabel: formatFromPrice(locale, item.lineTotal, "PLN"),
    }));

    return {
      categoryId,
      packageId: selectedPackageId,
      packageName,
      priceLabel: isCustom ? copy.customProject.priceLabel : priceLabel,
      minPrice: pkg?.minPrice,
      maxPrice: pkg?.maxPrice,
      currency: pkg?.currency,
      isCustomProject: isCustom,
      moduleIds: extraModuleIds,
      moduleNames: selectedModuleLabels,
      billableExtras: billableExtrasView,
      languageQuantity: selectedModules.has("languages") ? languageQuantity : undefined,
      estimateMin: priceEstimate?.estimateMin,
      estimateMax: priceEstimate?.estimateMax,
      estimateLabel: priceEstimate
        ? formatEstimateRange(locale, priceEstimate.estimateMin, priceEstimate.estimateMax, "PLN")
        : undefined,
    };
  };

  const fireEnquire = () => {
    if (!onEnquire) {
      return;
    }
    onEnquire(buildConfigPayload());
  };

  const togglePackageDetails = (id: string) => {
    setExpandedPackages((current) => ({ ...current, [id]: !current[id] }));
  };

  const toggleModule = (id: OfferModuleId) => {
    const availability = getModuleAvailability(selectedPackageId, id, selectedModules);
    if (availability.state === "included" || availability.state === "bundled") {
      return;
    }
    setSelectedModules((current) => {
      const draft = new Set(current);
      if (draft.has(id)) {
        draft.delete(id);
        if (id === "languages") {
          setLanguageQuantity(DEFAULT_LANGUAGE_QUANTITY);
        }
      } else {
        draft.add(id);
      }
      return applyExtrasReconciliation(selectedPackageId, draft);
    });
  };

  const adjustLanguageQuantity = (delta: number) => {
    setLanguageQuantity((current) =>
      Math.min(MAX_LANGUAGE_QUANTITY, Math.max(MIN_LANGUAGE_QUANTITY, current + delta)),
    );
  };

  const handlePdf = () => {
    saveOfferAsPdf({ locale, categoryId, copy });
  };

  return (
    <div ref={rootRef} className={`offer-experience ${className}`.trim()}>
      <header className="offer-experience-header">
        <p className="offer-experience-eyebrow">{copy.eyebrow}</p>
        <h3 className="offer-experience-brand-headline">{copy.intro.headline}</h3>
        <p className="offer-experience-muted">{copy.intro.description}</p>
        <p className="offer-experience-intro-support">{copy.intro.supporting}</p>
        <div
          className="offer-experience-tabs"
          role="tablist"
          aria-label={copy.categorySwitcherAria}
        >
          {(["specialists", "local-business"] as const).map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={activeTab === id}
              className={`offer-experience-tab${activeTab === id ? " active" : ""}`}
              onClick={() => handleTabChange(id)}
            >
              {copy.categories[id].label}
            </button>
          ))}
          <button
            type="button"
            role="tab"
            aria-selected={isCustomTab}
            className={`offer-experience-tab${isCustomTab ? " active" : ""}`}
            onClick={() => handleTabChange(CUSTOM_PROJECT_ID)}
          >
            {copy.customProject.title}
          </button>
        </div>
        {!isCustomTab ? (
          <>
            <div className="offer-experience-heading">
              <h3>{category.title}</h3>
              <button className="offers-pdf-button" type="button" onClick={handlePdf}>
                <Download size={16} aria-hidden />
                {copy.savePdf}
              </button>
            </div>
            <p className="offer-experience-muted">{category.description}</p>
            <p className="offer-experience-audience">{category.recommendation}</p>
            <p className="offer-experience-note">{copy.pricingNote}</p>
          </>
        ) : null}
      </header>

      <aside className="offer-experience-legal" role="note">
        <p className="offer-experience-legal-disclaimer">{copy.pdf.legalDisclaimer}</p>
      </aside>

      {isCustomTab ? (
        <>
          <section className="offer-experience-section offer-custom-tab-panel" aria-label={copy.customProject.title}>
            <h3>{copy.customProject.title}</h3>
            <p className="offer-experience-muted">{copy.customProject.description}</p>
            <p className="offer-experience-price">{copy.customProject.priceLabel}</p>
            <p className="offer-experience-muted">{copy.modulesSubtitle}</p>
            {onEnquire ? (
              <div className="offer-experience-actions">
                <button type="button" className="primary-button offer-package-cta" onClick={fireEnquire}>
                  {copy.stickyBar.enquireCta}
                  <ArrowRight size={16} />
                </button>
              </div>
            ) : null}
          </section>
        </>
      ) : null}

      {!isCustomTab ? (
      <section
        ref={packagesSectionRef}
        className="offer-experience-grid"
        aria-label={category.title}
      >
        {packages.map((pkg) => {
          const pkgCopy = copy.packages[pkg.id];
          const Icon = packageIconMap[pkg.icon];
          const priceLabel = formatOfferPriceRange(
            locale,
            pkg.minPrice,
            pkg.maxPrice,
            pkg.currency,
          );
          const expanded = expandedPackages[pkg.id];
          const isSelected = selectedPackageId === pkg.id;

          return (
            <article
              key={pkg.id}
              className={`offer-experience-card${pkg.highlighted ? " featured" : ""}${isSelected ? " offer-package-selected" : ""}`}
            >
              <div className="offer-experience-card-top">
                <div className="offer-experience-card-icon">
                  <Icon size={20} aria-hidden />
                </div>
                <div className="offer-experience-card-head">
                  <div>
                    <h4>{pkgCopy.name}</h4>
                    <p className="offer-experience-muted">{pkgCopy.benefit}</p>
                  </div>
                  <PackageBadges pkgCopy={pkgCopy} isSelected={isSelected} selectedLabel={copy.selectedPackageBadge} />
                </div>
              </div>
              <div>
                <div className="offer-experience-price">{priceLabel}</div>
                <p className="offer-experience-price-caption">{pkgCopy.priceCaption}</p>
              </div>
              <p className="offer-experience-muted">
                <strong>{copy.idealForLabel}:</strong> {pkgCopy.idealFor}
              </p>
              <ul className="offer-experience-benefits">
                {pkgCopy.cardBenefits.slice(0, 6).map((item) => (
                  <li key={item}>
                    <Check size={14} aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {expanded ? (
                <div className="offer-experience-details">
                  <p className="offer-experience-muted">
                    <strong>{copy.includesLabel}</strong>
                  </p>
                  <ul className="offer-list">
                    {pkgCopy.includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p className="offer-experience-muted">
                    <strong>{copy.excludesLabel}</strong>
                  </p>
                  <ul className="offer-list offer-list-muted">
                    {pkgCopy.excludes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
              <button
                type="button"
                className="offer-experience-ghost"
                onClick={() => togglePackageDetails(pkg.id)}
                aria-expanded={expanded}
              >
                {expanded ? copy.hideDetailsLabel : copy.showDetailsLabel}
                <ChevronDown
                  size={14}
                  style={{ display: "inline", verticalAlign: "middle", marginLeft: 4 }}
                  aria-hidden
                />
              </button>
              <button
                className={`primary-button offer-package-cta${isSelected ? " offer-package-cta-selected" : ""}`}
                type="button"
                onClick={() => handleSelectPackage(pkg.id)}
                aria-pressed={isSelected}
              >
                {isSelected ? (
                  <>
                    <Check size={16} aria-hidden />
                    {copy.selectedPackageCta}
                  </>
                ) : (
                  <>
                    {copy.selectPackageCta}
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </article>
          );
        })}
      </section>
      ) : null}

      {!isCustomTab ? (
      <>
      <section ref={modulesSectionRef} className="offer-experience-section">
        <h4>{copy.modulesTitle}</h4>
        <p className="offer-experience-muted">{copy.modulesSubtitle}</p>
        <p className="offer-experience-muted">{copy.modulesAddonsNote}</p>
        {includedNotice ? (
          <p className="offer-included-notice" role="status">
            {includedNotice}
          </p>
        ) : null}
        <div className="offer-experience-modules">
          {offerModules.map((moduleId) => {
            const mod = copy.modules[moduleId];
            const ModuleIcon = moduleIconMap[moduleId];
            const definition = getModuleDefinition(moduleId);
            const availability = getModuleAvailability(
              selectedPackageId,
              moduleId,
              selectedModules,
            );
            const state = availability.state;
            const isLocked = state === "included" || state === "bundled";
            const line =
              moduleId === "languages"
                ? getExtraLineTotal(moduleId, languageQuantity)
                : getExtraLineTotal(moduleId);
            const priceLabel = formatFromPrice(locale, line.lineTotal, definition.currency);
            const stateLabel =
              state === "bundled" && availability.bundledBy
                ? copy.moduleBundledBy(copy.modules[availability.bundledBy].label)
                : copy.moduleState[state];

            return (
              <div
                key={moduleId}
                className={`offer-experience-module offer-module-${state}${isLocked ? " offer-module-locked" : ""}`}
              >
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={state === "selected"}
                  aria-disabled={isLocked}
                  disabled={isLocked}
                  className="offer-module-select"
                  onClick={() => toggleModule(moduleId)}
                >
                  <span className="offer-experience-module-icon" aria-hidden>
                    <ModuleIcon size={18} />
                  </span>
                  <span className="offer-experience-module-check" aria-hidden>
                    {state === "selected" ? <Check size={14} /> : null}
                    {isLocked ? <Lock size={14} /> : null}
                    {state === "available" ? <Plus size={14} /> : null}
                  </span>
                  <span className="offer-experience-module-text">
                    <strong>{mod.label}</strong>
                    <span className="offer-experience-muted">{mod.description}</span>
                    {!isLocked ? (
                      <span className="offer-module-price">{priceLabel}</span>
                    ) : null}
                    <span className="offer-module-state-label">{stateLabel}</span>
                  </span>
                </button>
                {state === "selected" && moduleId === "languages" ? (
                  <div className="offer-module-qty" onClick={(event) => event.stopPropagation()}>
                    <button
                      type="button"
                      className="offer-experience-ghost offer-module-qty-btn"
                      aria-label={copy.moduleLanguageDecrease}
                      disabled={languageQuantity <= MIN_LANGUAGE_QUANTITY}
                      onClick={() => adjustLanguageQuantity(-1)}
                    >
                      −
                    </button>
                    <span className="offer-module-qty-value">
                      {copy.moduleLanguageQtyLabel(languageQuantity)} ×{" "}
                      {formatFromPrice(locale, definition.minPrice, definition.currency)}
                    </span>
                    <button
                      type="button"
                      className="offer-experience-ghost offer-module-qty-btn"
                      aria-label={copy.moduleLanguageIncrease}
                      disabled={languageQuantity >= MAX_LANGUAGE_QUANTITY}
                      onClick={() => adjustLanguageQuantity(1)}
                    >
                      +
                    </button>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
        <p className="offer-experience-modules-summary">{copy.modulesSelectedSummary(selectedModuleLabels)}</p>
      </section>

      {(selectedPackageId || extraModuleIds.length > 0) && onEnquire ? (
        <section className="offer-experience-section offer-project-summary">
          <h4>{copy.projectSummary.title}</h4>
          <dl className="offer-project-summary-dl">
            <div>
              <dt>{copy.projectSummary.categoryLabel}</dt>
              <dd>{category.label}</dd>
            </div>
            <div>
              <dt>{copy.projectSummary.packageLabel}</dt>
              <dd>{buildConfigPayload().packageName}</dd>
            </div>
            <div>
              <dt>
                {selectedPackageId === CUSTOM_PROJECT_ID
                  ? copy.projectSummary.customPriceLabel
                  : copy.projectSummary.basePriceLabel}
              </dt>
              <dd>
                {selectedPackageId === CUSTOM_PROJECT_ID
                  ? copy.customProject.priceLabel
                  : buildConfigPayload().priceLabel ?? "—"}
              </dd>
            </div>
          </dl>
          {billableExtras.length > 0 ? (
            <>
              <p className="offer-experience-muted">
                <strong>{copy.projectSummary.extrasLabel}</strong>
              </p>
              <ul className="offer-project-extras">
                {billableExtras.map((item) => (
                  <li key={item.id}>
                    <span>
                      {copy.modules[item.id].label}
                      {item.quantity > 1 ? ` × ${item.quantity}` : ""}
                      {" — "}
                      {formatFromPrice(locale, item.lineTotal, "PLN")}
                    </span>
                    <button
                      type="button"
                      className="offer-experience-ghost offer-extra-remove"
                      onClick={() => toggleModule(item.id)}
                    >
                      <X size={14} aria-hidden />
                      {copy.projectSummary.removeExtra}
                    </button>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          <div className="offer-project-estimate">
            <strong>{copy.projectSummary.estimateLabel}</strong>
            {priceEstimate ? (
              <p className="offer-project-estimate-value">
                {formatEstimateRange(
                  locale,
                  priceEstimate.estimateMin,
                  priceEstimate.estimateMax,
                  "PLN",
                )}
              </p>
            ) : (
              <p className="offer-experience-muted">{copy.projectSummary.estimateCustomNote}</p>
            )}
            <p className="offer-experience-muted offer-extras-disclaimer">
              {priceEstimate ? copy.projectSummary.estimateHint : copy.projectSummary.extrasDisclaimer}
            </p>
          </div>
          <div className="offer-experience-actions">
            <button
              type="button"
              className="offer-experience-ghost"
              onClick={() => {
                if (isCustomTab) {
                  handleTabChange(categoryId);
                }
                window.requestAnimationFrame(() => scrollToSection(packagesSectionRef.current));
              }}
            >
              {copy.projectSummary.changePackageCta}
            </button>
            <button type="button" className="offer-experience-ghost" onClick={clearConfiguration}>
              {copy.projectSummary.clearCta}
            </button>
          </div>
        </section>
      ) : null}

      {selectedPackageId && onEnquire ? (
        <OfferStickyBar
          copy={copy}
          packageName={buildConfigPayload().packageName}
          priceLabel={
            buildConfigPayload().estimateLabel ??
            buildConfigPayload().priceLabel ??
            ""
          }
          extraCount={extraModuleIds.length}
          onEnquire={fireEnquire}
        />
      ) : null}

      <section className="offer-experience-section">
        <div className="offer-experience-heading">
          <h4>{copy.comparisonTitle}</h4>
          <button
            type="button"
            className="offer-experience-ghost"
            onClick={() => setComparisonOpen((value) => !value)}
            aria-expanded={comparisonOpen}
          >
            {comparisonOpen ? copy.comparisonToggleHide : copy.comparisonToggleShow}
          </button>
        </div>
        {comparisonOpen ? (
          <div className="offer-experience-comparison-wrap">
            <table className="offer-experience-comparison">
              <thead>
                <tr>
                  <th scope="col"> </th>
                  {packages.map((pkg) => (
                    <th key={pkg.id} scope="col">
                      {copy.packages[pkg.id].name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonFeatureKeys.map((featureKey) => (
                  <tr key={featureKey}>
                    <th scope="row">{copy.comparisonFeatureLabels[featureKey]}</th>
                    {packages.map((pkg) => (
                      <td key={pkg.id}>
                        <ComparisonCell value={pkg.comparison[featureKey]} copy={copy} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </section>

      {maintenancePlansPublished ? (
        <section className="offer-experience-section">
          <h4>{copy.maintenance.title}</h4>
          <p className="offer-experience-muted">{copy.maintenance.intro}</p>
          <div className="offer-experience-benefits-grid">
            {maintenancePlans.map((plan) => {
              const planCopy = copy.maintenance.plans[plan.id];
              return (
                <article key={plan.id} className="offer-experience-benefit-card">
                  <strong>
                    {planCopy.name} · {planCopy.priceNote}
                  </strong>
                  <ul className="offer-list">
                    {planCopy.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>
      ) : null}

      <section className="offer-experience-closing">
        <h4>{copy.closing.title}</h4>
        <p className="offer-experience-muted">{copy.closing.body}</p>
        <p className="offer-experience-muted">{copy.closing.supporting}</p>
        <div className="offer-experience-actions">
          {onEnquire ? (
            <button type="button" className="primary-button offer-package-cta" onClick={fireEnquire}>
              {copy.closing.primaryCta}
              <ArrowRight size={16} />
            </button>
          ) : null}
          <button type="button" className="offer-experience-ghost" onClick={handlePdf}>
            {copy.closing.secondaryCta}
          </button>
        </div>
      </section>
      </>
      ) : null}
    </div>
  );
}