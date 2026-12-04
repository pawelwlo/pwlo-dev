import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

const { submitLeadMock } = vi.hoisted(() => {
  const submitLead = vi.fn();

  return {
    submitLeadMock: submitLead,
  };
});

vi.mock("@/lib/leadsApi", () => ({
  submitLead: submitLeadMock,
}));

vi.mock("@vercel/analytics", () => ({
  track: vi.fn(),
}));

vi.mock("@vercel/analytics/react", () => ({
  Analytics: () => null,
}));

vi.mock("@/lib/sequenceLoader", () => {
  const frame = { naturalWidth: 1920, naturalHeight: 1080 } as HTMLImageElement;

  return {
    SEQUENCE_FRAME_COUNT: 40,
    loadSequenceFrames: vi.fn(async () => Array.from({ length: 40 }, () => frame)),
    getFrameIndexForProgress: (progress: number) =>
      Math.min(39, Math.floor(Math.min(1, Math.max(0, progress)) * 39)),
  };
});

import { MemoryRouter } from "react-router-dom";

import { projects } from "@/data/portfolioData";
import Home from "@/pages/Home";
import { getScrollVisualState } from "@/lib/scrollProgress";
import { useDesktopStore } from "@/store/desktopStore";

function renderHome() {
  return render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>,
  );
}

const storage = new Map<string, string>();
const privacyPreferencesStorageKey = "pwlo-privacy-prefs-v1";

function revealDesktopForTests() {
  const sticky = document.querySelector(".scroll-animation-sticky") as HTMLElement | null;

  if (!sticky) {
    return;
  }

  const visualState = getScrollVisualState(0.75, 29);

  sticky.style.setProperty("--scroll-progress", visualState.progress.toFixed(4));
  sticky.style.setProperty("--hero-opacity", visualState.heroOpacity.toFixed(4));
  sticky.style.setProperty("--hero-translate-y", `${visualState.heroTranslateY.toFixed(2)}px`);
  sticky.style.setProperty("--desktop-opacity", visualState.desktopOpacity.toFixed(4));
  sticky.style.setProperty("--desktop-blur", `${visualState.desktopBlur.toFixed(2)}px`);
  sticky.style.setProperty("--desktop-scale", visualState.desktopScale.toFixed(4));
  sticky.style.setProperty("--desktop-translate-y", `${visualState.desktopTranslateY.toFixed(2)}px`);
  sticky.style.setProperty("--hero-pointer-events", "none");
  sticky.style.setProperty("--desktop-pointer-events", "auto");
  sticky.dataset.sequenceFrame = String(visualState.frameIndex);
  sticky.dataset.desktopRevealed = "true";
}

async function renderDesktopHome() {
  window.localStorage.setItem(
    privacyPreferencesStorageKey,
    JSON.stringify({
      version: 1,
      decided: true,
      analyticsEnabled: false,
      decidedAt: new Date().toISOString(),
    }),
  );
  const view = renderHome();

  await waitFor(() => {
    expect(document.querySelector(".scroll-animation-sticky")).toBeInTheDocument();
  });

  revealDesktopForTests();

  return view;
}

beforeAll(() => {
  Element.prototype.scrollIntoView = vi.fn();

  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query: string) => {
      const maxWidthMatch = query.match(/max-width:\s*(\d+)px/);
      const minWidthMatch = query.match(/min-width:\s*(\d+)px/);
      let matches = false;

      if (maxWidthMatch) {
        matches = window.innerWidth <= Number(maxWidthMatch[1]);
      } else if (minWidthMatch) {
        matches = window.innerWidth >= Number(minWidthMatch[1]);
      }

      return {
        matches,
        media: query,
        onchange: null,
        addListener: () => undefined,
        removeListener: () => undefined,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
        dispatchEvent: () => false,
      };
    },
  });

  Object.defineProperty(window, "localStorage", {
    writable: true,
    value: {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => {
        storage.set(key, value);
      },
      removeItem: (key: string) => {
        storage.delete(key);
      },
      clear: () => {
        storage.clear();
      },
    },
  });
});

beforeEach(() => {
  cleanup();
  Object.defineProperty(window, "innerWidth", {
    writable: true,
    configurable: true,
    value: 1440,
  });
  Object.defineProperty(window, "innerHeight", {
    writable: true,
    configurable: true,
    value: 900,
  });
  window.localStorage.clear();
  submitLeadMock.mockClear();
  submitLeadMock.mockResolvedValue({ ok: true });
  useDesktopStore.setState({
    locale: "en",
    theme: "dark",
    openWindows: ["projects"],
    activeWindow: "projects",
    selectedProjectId: projects[0].id,
  });
});

describe("Home", () => {
  it("renders the mobile and tablet OS layout below the desktop breakpoint", async () => {
    Object.defineProperty(window, "innerWidth", {
      writable: true,
      configurable: true,
      value: 430,
    });

    renderHome();

    await waitFor(() => {
      expect(document.querySelector(".os-shell")).toBeInTheDocument();
    });

    expect(document.querySelector(".scroll-animation")).not.toBeInTheDocument();
    expect(document.querySelector(".portfolio-shell")).not.toBeInTheDocument();
  });

  it("renders the core hero and desktop navigation", async () => {
    await renderDesktopHome();

    expect(screen.getAllByText(/Welcome to pwloOS/i).length).toBeGreaterThan(0);
    const brand = document.querySelector(".system-status-brand");
    expect(brand?.getAttribute("aria-label")).toBe("pwlo.dev");
    expect(brand?.tagName).toBe("A");
    expect(brand?.getAttribute("href")).toMatch(/^\/$|^\/(pl|de)\/?$/);
    expect(document.querySelector(".system-menu-bar")).toBeInTheDocument();
    expect(document.querySelector(".system-status-control")).toBeInTheDocument();
    expect(screen.getAllByLabelText(/Language/i).length).toBeGreaterThan(0);
    expect(document.querySelector(".portfolio-app-overlay")).toBeInTheDocument();
    expect(document.querySelector(".os-app-nav")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Back/i })).toBeInTheDocument();
  });

  it("opens the contact window from the desktop icon", async () => {
    await renderDesktopHome();

    const contactButtons = await screen.findAllByRole("button", {
      name: /Contact: Start a project/i,
    });
    fireEvent.click(contactButtons[0]);

    expect(await screen.findByText("contact@pwlo.dev")).toBeInTheDocument();
    expect(await screen.findByRole("heading", { name: /build something fast/i })).toBeInTheDocument();
    expect(document.querySelector(".os-app-nav-title")?.textContent).toMatch(/Contact/i);
  });

  it("renders the tablet-style app shell chrome on desktop", async () => {
    await renderDesktopHome();

    expect(document.querySelector(".os-app-shell")).toBeInTheDocument();
    expect(document.querySelector(".os-app-body")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Back/i })).toBeInTheDocument();
  });

  it("switches the interface to Polish", async () => {
    useDesktopStore.setState({ locale: "pl" });
    await renderDesktopHome();

    expect(screen.getAllByText(/Witaj w pwloOS/i).length).toBeGreaterThan(0);
    expect(screen.getByLabelText(/Język/i)).toBeInTheDocument();
  });

  it("closes an app with Back and reopens it from the desktop icon", async () => {
    await renderDesktopHome();

    expect(document.querySelector(".portfolio-app-overlay")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Back/i }));

    await waitFor(() => {
      expect(document.querySelector(".portfolio-app-overlay")).not.toBeInTheDocument();
    });

    fireEvent.click(screen.getAllByRole("button", { name: /Projects: Case studies/i })[0]);

    await waitFor(() => {
      expect(document.querySelector(".portfolio-app-overlay")).toBeInTheDocument();
    });
  });

  it("switches the active case study when a project is selected", async () => {
    await renderDesktopHome();

    const projectButtons = await screen.findAllByRole("button", { name: /Magic Colouring Book/i });
    fireEvent.click(projectButtons[0]);

    expect(useDesktopStore.getState().selectedProjectId).toBe("magic-colouring-book");
    expect(await screen.findByText("magiccolouringbook.app")).toBeInTheDocument();
  });

  it("submits the contact form to Supabase", async () => {
    const { container } = await renderDesktopHome();

    fireEvent.click(screen.getAllByRole("button", { name: /Contact: Start a project/i })[0]);

    const form = container.querySelector(".contact-form") as HTMLFormElement;
    const nameInput = form.querySelector('input[name="name"]') as HTMLInputElement;
    const emailInput = form.querySelector('input[name="email"]') as HTMLInputElement;
    const projectTypeInput = form.querySelector('input[name="projectType"]') as HTMLInputElement;
    const messageInput = form.querySelector("textarea") as HTMLTextAreaElement;

    fireEvent.change(nameInput, {
      target: { value: "Pawel" },
    });
    fireEvent.change(emailInput, {
      target: { value: "pawel@example.com" },
    });
    fireEvent.change(projectTypeInput, {
      target: { value: "Portfolio" },
    });
    fireEvent.change(messageInput, {
      target: { value: "Need a fast landing page." },
    });

    fireEvent.submit(form);

    await waitFor(() => {
      expect(submitLeadMock).toHaveBeenCalledWith(
        expect.objectContaining({
          name: "Pawel",
          email: "pawel@example.com",
          projectType: "Portfolio",
          message: "Need a fast landing page.",
          locale: "en",
          pageOrigin: expect.any(String),
          website: "",
          submissionDurationMs: expect.any(Number),
        }),
      );
    });

    expect(await screen.findByText(/Inquiry sent successfully./i)).toBeInTheDocument();
  });

  it("opens offers window with package pricing", async () => {
    await renderDesktopHome();

    fireEvent.click(screen.getAllByRole("button", { name: /Offers: Packages/i })[0]);

    expect(
      await screen.findByText(/Focus on clients\. I'll handle the technology\./i),
    ).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /For specialists/i })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /For local business/i })).toBeInTheDocument();
    expect(screen.getByText("My profile site")).toBeInTheDocument();
    expect(screen.getByText("My online practice")).toBeInTheDocument();
    expect(screen.getByText(/450 – 600 EUR/i)).toBeInTheDocument();
    expect(screen.getByText(/2\.250 – 3\.250 EUR/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /For local business/i }));
    expect(await screen.findByText(/More clients\. Less daily admin\./i)).toBeInTheDocument();
    expect(screen.getAllByText("Online bookings").length).toBeGreaterThan(0);
    expect(screen.getAllByText(/450 – 600 EUR/i).length).toBeGreaterThan(0);
  });

  it("returns to offers when going Back from an offer enquiry contact screen", async () => {
    await renderDesktopHome();

    fireEvent.click(screen.getAllByRole("button", { name: /Offers: Packages/i })[0]);
    expect(await screen.findByText("My profile site")).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole("button", { name: /Choose this package/i })[0]);
    fireEvent.click(await screen.findByRole("button", { name: /Continue to enquiry/i }));

    expect(document.querySelector(".os-app-nav-title")?.textContent).toMatch(/Contact/i);

    fireEvent.click(screen.getByRole("button", { name: /Back/i }));

    await waitFor(() => {
      expect(document.querySelector(".os-app-nav-title")?.textContent).toMatch(/Offers/i);
    });
    expect(document.querySelector(".portfolio-app-overlay")).toBeInTheDocument();
    expect(document.querySelector(".offer-experience")).toBeInTheDocument();
  });

  it("opens a standard contact form from the home icon after an offer enquiry", async () => {
    await renderDesktopHome();

    fireEvent.click(screen.getAllByRole("button", { name: /Offers: Packages/i })[0]);
    fireEvent.click(screen.getAllByRole("button", { name: /Choose this package/i })[0]);
    fireEvent.click(await screen.findByRole("button", { name: /Continue to enquiry/i }));

    expect(document.querySelector(".os-app-nav-title")?.textContent).toMatch(/Contact/i);
    expect(document.querySelector(".project-enquiry, .project-enquiry-form")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: /Back/i }));
    await waitFor(() => {
      expect(document.querySelector(".offer-experience")).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: /Back/i }));
    await waitFor(() => {
      expect(document.querySelector(".portfolio-app-overlay")).not.toBeInTheDocument();
    });

    fireEvent.click(screen.getAllByRole("button", { name: /Contact: Start a project/i })[0]);

    expect(document.querySelector(".os-app-nav-title")?.textContent).toMatch(/Contact/i);
    expect(document.querySelector(".contact-form")).toBeInTheDocument();
    expect(document.querySelector(".project-enquiry, .project-enquiry-form")).toBeFalsy();
  });
});
