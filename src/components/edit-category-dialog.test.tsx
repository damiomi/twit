import { cleanup, render, screen, within } from "@testing-library/react";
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

const EXISTING_CATEGORIES_LABEL = /existing categories/i;

describe("EditCategoryDialog quick-pick chips", () => {
  it("marks the chip matching the current input as pressed (case-insensitive)", async () => {
    const { user } = renderWithUser(
      <EditCategoryDialog
        existingCategories={["AI", "Design"]}
        initialCategory="ai"
        isOpen={true}
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />
    );

    expect(screen.getByRole("button", { name: "AI" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    expect(screen.getByRole("button", { name: "Design" })).toHaveAttribute(
      "aria-pressed",
      "false"
    );

    await user.click(screen.getByRole("button", { name: "Design" }));

    expect(screen.getByRole("button", { name: "AI" })).toHaveAttribute(
      "aria-pressed",
      "false"
    );
    expect(screen.getByRole("button", { name: "Design" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
  });

  it("submits the picked chip's category when a chip is clicked then save", async () => {
    const onSubmit = vi.fn();
    const { user } = renderWithUser(
      <EditCategoryDialog
        existingCategories={["AI", "Design"]}
        initialCategory={null}
        isOpen={true}
        onClose={vi.fn()}
        onSubmit={onSubmit}
      />
    );

    await user.click(screen.getByRole("button", { name: "Design" }));
    await user.click(screen.getByRole("button", { name: "Save" }));

    expect(onSubmit).toHaveBeenCalledWith("Design");
  });

  it("renders one chip per unique existing category", () => {
    render(
      <EditCategoryDialog
        existingCategories={["AI", "Design", "AI", "  Design  "]}
        isOpen={true}
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />
    );

    const group = screen.getByRole("group", {
      name: EXISTING_CATEGORIES_LABEL,
    });
    const chips = within(group).getAllByRole("button");

    expect(chips).toHaveLength(2);
    expect(chips.map((c) => c.textContent)).toEqual(["AI", "Design"]);
  });
});
