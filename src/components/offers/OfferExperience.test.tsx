import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { OfferExperience } from "@/components/offers/OfferExperience";
import { getOfferCopy } from "@/i18n/offersCopy";

afterEach(() => {
  cleanup();
  sessionStorage.clear();
});

function selectPackageByName(name: string) {
  const heading = screen.getByRole("heading", { name });
  const card = heading.closest("article");
  expect(card).toBeTruthy();
  fireEvent.click(
    within(card as HTMLElement).getByRole("button", { name: "Wybieram ten pakiet" }),
  );
}

function toggleModuleByLabel(label: string) {
  const card = screen.getByText(label).closest(".offer-experience-module");
  expect(card).toBeTruthy();
  fireEvent.click(within(card as HTMLElement).getByRole("checkbox"));
}

describe("OfferExperience price layout", () => {
  it("keeps Marka price as one nowrap string including zł", () => {
    render(<OfferExperience locale="pl" onEnquire={() => undefined} />);

    const priceNodes = Array.from(
      document.querySelectorAll<HTMLElement>(".offer-experience-price"),
    );
    const markaPrice = priceNodes.find((node) => node.textContent === "7 400 – 10 300 zł");
    expect(markaPrice).toBeTruthy();
    expect(markaPrice!.textContent).toBe("7 400 – 10 300 zł");
    expect(getComputedStyle(markaPrice!).whiteSpace).toBe("nowrap");
  });
});

describe("OfferExperience sticky quote totals", () => {
  it("shows Gabinet + newsletter + statystyki as 11 700 – 17 200 zł and 2 dodatki", () => {
    render(<OfferExperience locale="pl" onEnquire={() => undefined} />);
    selectPackageByName("Mój gabinet online");
    toggleModuleByLabel("Newsletter");
    toggleModuleByLabel("Statystyki i raporty");

    const sticky = document.querySelector(".offer-sticky-bar");
    expect(sticky).toBeTruthy();
    expect(sticky!.textContent).toContain("Razem z dodatkami");
    expect(sticky!.textContent).toContain("11 700 – 17 200 zł");
    expect(sticky!.textContent).toContain("2 dodatki");
  });

  it("Sklep alone locks Zamówienia and counts 1 dodatek", () => {
    render(<OfferExperience locale="pl" onEnquire={() => undefined} />);
    selectPackageByName("Moja wizytówka");
    toggleModuleByLabel("Sklep internetowy");

    const orders = screen.getByText("Zamówienia i zaliczki").closest(".offer-experience-module");
    expect(orders).toBeTruthy();
    expect(within(orders as HTMLElement).getByRole("checkbox")).toBeDisabled();
    expect(within(orders as HTMLElement).getByText("W zestawie ze sklepem")).toBeInTheDocument();

    const sticky = document.querySelector(".offer-sticky-bar");
    expect(sticky!.textContent).toContain("1 dodatek");
    expect(sticky!.textContent).toContain("5 500 – 7 500 zł");
  });

  it("Biznes + Sklep sticky total is 15 500 – 22 800 zł with shop note", () => {
    render(<OfferExperience locale="pl" onEnquire={() => undefined} />);
    fireEvent.click(screen.getByRole("tab", { name: "Dla lokalnego biznesu" }));
    selectPackageByName("Biznes online");

    const shop = screen.getByText("Sklep internetowy").closest(".offer-experience-module");
    expect(shop).toBeTruthy();
    expect(within(shop as HTMLElement).getByText("1 500 – 1 800 zł")).toBeInTheDocument();
    expect(
      within(shop as HTMLElement).getByText("Część zamówień i zaliczek jest już w projekcie."),
    ).toBeInTheDocument();

    toggleModuleByLabel("Sklep internetowy");
    const sticky = document.querySelector(".offer-sticky-bar");
    expect(sticky!.textContent).toContain("15 500 – 22 800 zł");
    expect(sticky!.textContent).toContain("1 dodatek");
  });

  it("Marka sticky stays 7 400 – 10 300 zł without charging shop or orders", () => {
    render(<OfferExperience locale="pl" onEnquire={() => undefined} />);
    selectPackageByName(getOfferCopy("pl").packages["moja-marka"].name);

    const sticky = document.querySelector(".offer-sticky-bar");
    expect(sticky!.textContent).toContain("7 400 – 10 300 zł");
    expect(sticky!.textContent).not.toContain("dodatek");
  });
});
