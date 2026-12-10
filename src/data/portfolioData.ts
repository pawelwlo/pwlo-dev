export type WindowId = "projects" | "about" | "tech" | "contact" | "speed" | "offers";

export type DesktopIconItem = {
  id: WindowId;
  label: string;
  subtitle: string;
  stat: string;
};

export type ProjectTechTagId =
  | "admin-panel"
  | "team-management"
  | "live-demo"
  | "online-store"
  | "product-page"
  | "rwd"
  | "kanban-tasks"
  | "dashboard"
  | "online-booking"
  | "brand-site"
  | "seo-friendly"
  | "ai-integration"
  | "html5-canvas"
  | "pdf-generation"
  | "marketplace"
  | "job-listings"
  | "geolocation";

export type ProjectGroup = "selected" | "tools";

export type Project = {
  id: string;
  title: string;
  domain: string;
  previewUrl: string;
  screenshotSrc: string;
  group: ProjectGroup;
  description: string;
  tech: ProjectTechTagId[];
  performanceBadge: string;
  screenshotLabel: string;
  screenshotDetails: string[];
  caseStudy: {
    before: string;
    after: string;
    seo: string[];
    codeSnippet: string;
    deployment: string[];
    testimonial: string;
  };
};

export const desktopIcons: DesktopIconItem[] = [
  { id: "projects", label: "Projects", subtitle: "Case studies", stat: "06" },
  { id: "about", label: "About Me", subtitle: "Profile", stat: "01" },
  { id: "tech", label: "FAQ", subtitle: "Q&A", stat: "12+" },
  { id: "contact", label: "Contact", subtitle: "Start a project", stat: "24h" },
  { id: "speed", label: "Speed and Performance", subtitle: "Audit lab", stat: "95+" },
  { id: "offers", label: "Offers", subtitle: "Packages", stat: "8" },
];

export const projects: Project[] = [
  {
    id: "dieta-na-codzien",
    title: "Dieta Na Co Dzień",
    domain: "dietanacodzien.pl",
    previewUrl: "https://dietanacodzien.pl",
    screenshotSrc: "/dietanacodzien.png",
    group: "selected",
    description:
      "Strona dla dietetyka: oferta, blog i rezerwacja wizyt w jednym miejscu.",
    tech: ["online-booking", "brand-site", "seo-friendly"],
    performanceBadge: "Live preview",
    screenshotLabel: "Live domain / Landing / Content flow",
    screenshotDetails: ["Dietetyk", "rezerwacje", "blog"],
    caseStudy: {
      before: "Original project details available on request",
      after: "Live production preview available now",
      seo: ["Live domain ready for review", "Case study details can be expanded", "SEO notes can be added per project"],
      codeSnippet: `export function preloadCriticalAssets() {
  document
    .querySelectorAll('img[data-priority="true"]')
    .forEach((image) => image.setAttribute("fetchpriority", "high"));
}`,
      deployment: ["Live production domain", "External preview link", "Portfolio case study entry"],
      testimonial: "Live preview available at dietanacodzien.pl.",
    },
  },
  {
    id: "hekomimoto",
    title: "Hekomimoto",
    domain: "hekomimoto.com",
    previewUrl: "https://hekomimoto.com",
    screenshotSrc: "/hekomimoto.png",
    group: "selected",
    description:
      "Strona warsztatu PDR w Poznaniu: oferta, wycena ze zdjęć i prosty kontakt.",
    tech: ["brand-site", "seo-friendly", "rwd"],
    performanceBadge: "Live preview",
    screenshotLabel: "Brand experience / Pages / Production domain",
    screenshotDetails: ["Warsztat", "strona lokalna"],
    caseStudy: {
      before: "Project background available on request",
      after: "Live site preview available now",
      seo: ["Live domain ready for review", "Case study notes can be extended", "Direct preview improves portfolio flow"],
      codeSnippet: `const previewLink = {
  label: "Live Preview",
  href: "https://hekomimoto.com",
};`,
      deployment: ["Live production domain", "External preview link", "Portfolio case study entry"],
      testimonial: "Live preview available at hekomimoto.com.",
    },
  },
  {
    id: "poznaj-trojmiasto",
    title: "Poznaj Trójmiasto",
    domain: "poznajtrojmiasto.pl",
    previewUrl: "https://poznajtrojmiasto.pl",
    screenshotSrc: "/poznajtrojmiasto.png",
    group: "tools",
    description:
      "Przewodnik i planer wycieczek po Trójmieście: miejsca, mapa i trasy w jednym serwisie.",
    tech: ["geolocation", "brand-site", "seo-friendly"],
    performanceBadge: "Live preview",
    screenshotLabel: "Guide / Map / Production domain",
    screenshotDetails: ["Trójmiasto", "planer"],
    caseStudy: {
      before: "Project background available on request",
      after: "Live site preview available now",
      seo: ["Live domain ready for review", "Case study notes can be extended", "Portfolio entry supports direct preview"],
      codeSnippet: `export const domains = [
  "hotelworker.app",
  "hekomimoto.com",
  "poznajtrojmiasto.pl",
  "dietanacodzien.pl",
  "magiccolouringbook.app",
  "instant-jobs.com",
];`,
      deployment: ["Live production domain", "External preview link", "Portfolio case study entry"],
      testimonial: "Live preview available at poznajtrojmiasto.pl.",
    },
  },
  {
    id: "hotel-worker",
    title: "Hotel Worker",
    domain: "hotelworker.app",
    previewUrl: "https://hotelworker.app",
    screenshotSrc: "/hotelworker.png",
    group: "tools",
    description:
      "Narzędzie dla zespołu hotelu: grafiki, urlopy i zadania. To nie jest strona dla gości.",
    tech: ["admin-panel", "team-management", "live-demo"],
    performanceBadge: "Live preview",
    screenshotLabel: "App flow / Interface / Production domain",
    screenshotDetails: ["Hotel", "narzędzie dla zespołu"],
    caseStudy: {
      before: "Project background available on request",
      after: "Live application preview available now",
      seo: ["Live domain ready for review", "Case study notes can be extended", "Portfolio entry supports direct preview"],
      codeSnippet: `export function openPreview(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}`,
      deployment: ["Live production domain", "External preview link", "Portfolio case study entry"],
      testimonial: "Live preview available at hotelworker.app.",
    },
  },
  {
    id: "instant-jobs",
    title: "Instant Jobs",
    domain: "instant-jobs.com",
    previewUrl: "https://instant-jobs.com",
    screenshotSrc: "/instantjobs.png",
    group: "tools",
    description:
      "Lokalna giełda zleceń: ogłoszenia i mapa łączą zleceniodawców z wykonawcami.",
    tech: ["marketplace", "job-listings", "geolocation"],
    performanceBadge: "Live preview",
    screenshotLabel: "Landing / Jobs / Conversion path",
    screenshotDetails: ["Zlecenia", "mapa"],
    caseStudy: {
      before: "Project background available on request",
      after: "Live site preview available now",
      seo: ["Live domain ready for review", "Case study notes can be extended", "Direct preview improves portfolio flow"],
      codeSnippet: `export const imageSizes = "(min-width: 1024px) 640px, 100vw";

export const imageStyle = {
  aspectRatio: "16 / 10",
  objectFit: "cover" as const,
};`,
      deployment: ["Live production domain", "External preview link", "Portfolio case study entry"],
      testimonial: "Live preview available at instant-jobs.com.",
    },
  },
  {
    id: "magic-colouring-book",
    title: "Magic Colouring Book",
    domain: "magiccolouringbook.app",
    previewUrl: "https://magiccolouringbook.app",
    screenshotSrc: "/magicbook.png",
    group: "tools",
    description:
      "Aplikacja do kolorowanek: szablon powstaje z tekstu lub głosu, a wynik można zapisać jako PDF.",
    tech: ["ai-integration", "html5-canvas", "pdf-generation"],
    performanceBadge: "Live preview",
    screenshotLabel: "App preview / Flow / Interface",
    screenshotDetails: ["Kolorowanki", "PDF"],
    caseStudy: {
      before: "Project background available on request",
      after: "Live application preview available now",
      seo: ["Live domain ready for review", "Project notes can be customized", "Portfolio entry supports direct preview"],
      codeSnippet: `const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
});`,
      deployment: ["Live production domain", "External preview link", "Portfolio case study entry"],
      testimonial: "Live preview available at magiccolouringbook.app.",
    },
  },
];

export const aboutSkills = [
  "Frontend (React, Next.js, Tailwind)",
  "Backend (Node.js, Express, Supabase)",
  "Performance optimization",
  "SEO & Core Web Vitals",
  "UI/UX prototyping",
];

export const techColumns = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "Tailwind", "TypeScript"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express", "Supabase", "PostgreSQL"],
  },
  {
    title: "Tools",
    items: ["Git", "Vercel", "Docker", "Figma"],
  },
  {
    title: "Specialties",
    items: ["Speed optimization", "Clean architecture", "Accessibility"],
  },
];

export const optimizationItems = [
  "Image compression",
  "Lazy loading",
  "Code splitting",
  "CDN delivery",
  "Lighthouse audits",
  "SEO structure",
];
