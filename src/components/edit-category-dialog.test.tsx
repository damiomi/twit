import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type React from "react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { EditCategoryDialog } from "./edit-category-dialog";

beforeAll(() => {
  cleanup();
});

afterEach(() => {
  cleanup();
});

const renderWithUser = (ui: React.ReactElement) => ({
  user: userEvent.setup(),
  ...render(ui),
});

describe("EditCategoryDialog category suggestions", () => {
  it("renders a button for each existing category when the suggestions list is provided", () => {
    render(
      <EditCategoryDialog
        existingCategories={["AI", "Crypto"]}
        isOpen={true}
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />
    );

    expect(
      screen.getByRole("button", { name: "Use category AI" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Use category Crypto" })
    ).toBeInTheDocument();
  });

  it("fills the category input when a suggestion chip is clicked", async () => {
    const { user } = renderWithUser(
      <EditCategoryDialog
        existingCategories={["AI", "Crypto"]}
        isOpen={true}
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />
    );

    await user.click(
      screen.getByRole("button", { name: "Use category Crypto" })
    );

    expect(screen.getByLabelText("Category")).toHaveValue("Crypto");
  });

  it("does not render a chip for an empty category string", () => {
    render(
      <EditCategoryDialog
        existingCategories={["AI", "", "Crypto"]}
        isOpen={true}
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />
    );

    const suggestionButtons = screen
      .getAllByRole("button")
      .filter((button) =>
        (button.getAttribute("aria-label") ?? "").startsWith("Use category ")
      );
    expect(suggestionButtons).toHaveLength(2);
    expect(suggestionButtons[0]).toHaveAttribute(
      "aria-label",
      "Use category AI"
    );
    expect(suggestionButtons[1]).toHaveAttribute(
      "aria-label",
      "Use category Crypto"
    );
  });

  it("marks the chip matching the current input value as pressed", async () => {
    const { user } = renderWithUser(
      <EditCategoryDialog
        existingCategories={["AI", "Crypto"]}
        initialCategory="AI"
        isOpen={true}
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />
    );

    expect(
      screen.getByRole("button", { name: "Use category AI" })
    ).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByRole("button", { name: "Use category Crypto" })
    ).toHaveAttribute("aria-pressed", "false");

    await user.click(
      screen.getByRole("button", { name: "Use category Crypto" })
    );

    expect(
      screen.getByRole("button", { name: "Use category AI" })
    ).toHaveAttribute("aria-pressed", "false");
    expect(
      screen.getByRole("button", { name: "Use category Crypto" })
    ).toHaveAttribute("aria-pressed", "true");
  });
});
