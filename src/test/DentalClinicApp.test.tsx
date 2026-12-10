import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { DentalClinicApp } from "@/components/DentalClinicApp";

describe("DentalClinicApp", () => {
  it("renders all three semantic sections and headings", () => {
    render(<DentalClinicApp />);

    expect(
      screen.getByRole("heading", { level: 1, name: /calm, precision dental care/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: /thoughtful care tailored/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: /book your visit/i })
    ).toBeInTheDocument();

    expect(document.getElementById("hero")).toBeInTheDocument();
    expect(document.getElementById("treatments")).toBeInTheDocument();
    expect(document.getElementById("booking")).toBeInTheDocument();
  });

  it("toggles mobile navigation drawer and closes with Escape", async () => {
    const user = userEvent.setup({ delay: null });
    render(<DentalClinicApp />);

    const toggleButton = screen.getByRole("button", {
      name: /open navigation menu/i,
    });
    expect(toggleButton).toHaveAttribute("aria-expanded", "false");

    await user.click(toggleButton);
    expect(toggleButton).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByRole("navigation", { name: /mobile navigation/i })
    ).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(toggleButton).toHaveAttribute("aria-expanded", "false");
  });

  it("filters treatments by category and syncs selected treatment to booking dropdown", async () => {
    const user = userEvent.setup({ delay: null });
    render(<DentalClinicApp />);

    await user.click(screen.getByRole("button", { name: "Cosmetic" }));
    expect(
      screen.getByRole("heading", { level: 3, name: /enamel-safe studio whitening/i })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { level: 3, name: /3d-guided single dental implant/i })
    ).not.toBeInTheDocument();

    const whiteningCard = screen
      .getByRole("heading", { level: 3, name: /enamel-safe studio whitening/i })
      .closest("article");
    expect(whiteningCard).not.toBeNull();

    await user.click(
      within(whiteningCard!).getByRole("button", { name: /select & book/i })
    );

    const selectEl = screen.getByLabelText(/preferred treatment/i) as HTMLSelectElement;
    expect(selectEl.value).toBe("enamel-whitening");
  });

  it("shows accessible validation errors on invalid submit and confirms valid synthetic submission", async () => {
    const user = userEvent.setup({ delay: null });
    render(<DentalClinicApp />);

    await user.click(screen.getByRole("button", { name: /request appointment/i }));

    const alertBanner = await screen.findByRole("alert");
    expect(alertBanner).toHaveTextContent(/please fix/i);
    expect(screen.getByLabelText(/full name/i)).toHaveAttribute(
      "aria-invalid",
      "true"
    );

    await user.type(screen.getByLabelText(/full name/i), "Jordan Alvarez");
    await user.type(
      screen.getByLabelText(/email address/i),
      "jordan@example.com"
    );
    await user.type(screen.getByLabelText(/phone number/i), "555-019-2834");

    // Pick a future Saturday so it is never Sunday or in the past
    const now = new Date();
    const daysUntilSaturday = (6 - now.getDay() + 7) % 7 || 7;
    const futureSat = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + daysUntilSaturday
    );
    const isoDate = `${futureSat.getFullYear()}-${String(
      futureSat.getMonth() + 1
    ).padStart(2, "0")}-${String(futureSat.getDate()).padStart(2, "0")}`;

    await user.type(screen.getByLabelText(/preferred date/i), isoDate);
    await user.click(screen.getByRole("radio", { name: /morning/i }));
    await user.click(
      screen.getByRole("checkbox", { name: /fictional dental clinic prototype/i })
    );

    await user.click(screen.getByRole("button", { name: /request appointment/i }));

    const status = await screen.findByRole("status");
    expect(status).toHaveTextContent(/thank you, jordan alvarez/i);
    expect(status).toHaveTextContent(/ADS-2026-/);
  });
});
