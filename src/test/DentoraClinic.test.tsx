import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DentoraClinic } from "@/components/DentoraClinic";

describe("DentoraClinic", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });
  it("renders exactly three main content sections with semantic headings", () => {
    render(<DentoraClinic />);

    const main = document.querySelector("main");
    expect(main).not.toBeNull();
    const topSections = main!.querySelectorAll(":scope > section");
    expect(topSections.length).toBe(3);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /your smile deserves the best care\./i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /complete dental care, all under one roof\./i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /let's make your smile brighter\./i,
      })
    ).toBeInTheDocument();
  });

  it("opens mobile menu, closes on section click and Escape", async () => {
    const user = userEvent.setup({ delay: null });
    render(<DentoraClinic />);

    const toggleBtn = screen.getByRole("button", {
      name: /open navigation menu/i,
    });
    expect(toggleBtn).toHaveAttribute("aria-expanded", "false");

    await user.click(toggleBtn);
    expect(toggleBtn).toHaveAttribute("aria-expanded", "true");

    const mobileMenu = screen.getByRole("navigation", {
      name: /mobile navigation/i,
    });
    await user.click(within(mobileMenu).getByRole("link", { name: "Treatments" }));
    expect(toggleBtn).toHaveAttribute("aria-expanded", "false");

    await user.click(toggleBtn);
    expect(toggleBtn).toHaveAttribute("aria-expanded", "true");
    await user.keyboard("{Escape}");
    expect(toggleBtn).toHaveAttribute("aria-expanded", "false");
  });

  it("pre-selects treatment in appointment dropdown when clicking Book This Treatment", async () => {
    const user = userEvent.setup({ delay: null });
    render(<DentoraClinic />);

    const card = screen
      .getByRole("heading", { level: 3, name: "Dental Implants" })
      .closest("article");
    expect(card).not.toBeNull();

    await user.click(
      within(card!).getByRole("button", { name: /book this treatment/i })
    );

    const dropdown = screen.getByLabelText(
      /select treatment/i
    ) as HTMLSelectElement;
    expect(dropdown.value).toBe("dental-implants");
  });

  it("validates Indian mobile and empty fields, then displays exact demo confirmation", async () => {
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(
        new Response(JSON.stringify({ ok: true }), { status: 200 })
      );
    const user = userEvent.setup({ delay: null });
    render(<DentoraClinic />);

    await user.click(
      screen.getByRole("button", { name: /submit appointment request/i })
    );
    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent(/please correct/i);
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(screen.getByLabelText(/full name/i)).toHaveAttribute(
      "aria-invalid",
      "true"
    );

    await user.type(screen.getByLabelText(/full name/i), "Priya Verma");
    await user.type(
      screen.getByLabelText(/email address/i),
      "priya.verma@example.com"
    );
    await user.type(screen.getByLabelText(/phone number/i), "+91 98765 43210");
    await user.selectOptions(
      screen.getByLabelText(/select treatment/i),
      "teeth-whitening"
    );

    // Pick next Saturday so it is never Sunday or in the past
    const now = new Date();
    const daysUntilSat = (6 - now.getDay() + 7) % 7 || 7;
    const sat = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + daysUntilSat
    );
    const isoSat = `${sat.getFullYear()}-${String(sat.getMonth() + 1).padStart(
      2,
      "0"
    )}-${String(sat.getDate()).padStart(2, "0")}`;

    await user.type(screen.getByLabelText(/preferred appointment date/i), isoSat);
    await user.selectOptions(
      screen.getByLabelText(/preferred time/i),
      "11:00 AM"
    );

    await user.click(
      screen.getByRole("button", { name: /submit appointment request/i })
    );

    const status = await screen.findByRole("status");
    expect(status).toHaveTextContent(
      /Thank you for choosing Dentora! Your appointment request has been recorded in this demo\. Our team would get in touch with you shortly\./i
    );
    expect(fetchSpy).toHaveBeenCalledWith(
      "https://formspree.io/f/mbgygagl",
      expect.objectContaining({ method: "POST" })
    );

    // Clicking "Book This Treatment" after a prior submission reopens and pre-selects the form
    const implantCard = screen
      .getByRole("heading", { level: 3, name: "Dental Implants" })
      .closest("article");
    await user.click(
      within(implantCard!).getByRole("button", { name: /book this treatment/i })
    );
    const updatedSelect = screen.getByLabelText(
      /select treatment/i
    ) as HTMLSelectElement;
    expect(updatedSelect.value).toBe("dental-implants");
  });
});
