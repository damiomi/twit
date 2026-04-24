import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type React from "react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { FilterDrawer } from "./filter-drawer";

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

const defaultProps = {
  categories: [],
  categoryFilter: "All",
  dateFilter: "All Time",
  filteredCount: 0,
  isAdmin: false,
  isOpen: true,
  onCategoryFilterChange: vi.fn(),
  onClose: vi.fn(),
  onDateFilterChange: vi.fn(),
  onSearchQueryChange: vi.fn(),
  onSortOptionChange: vi.fn(),
  searchQuery: "",
  sortOption: "Newest",
  totalCount: 0,
};

const CATEGORY_HEADING_RE = /category/i;

function getCategorySection() {
  return screen.getByRole("heading", { name: CATEGORY_HEADING_RE })
    .parentElement;
}

describe("FilterDrawer - category filter", () => {
  it("renders the category heading when the drawer is open", () => {
    render(<FilterDrawer {...defaultProps} />);

    expect(
      screen.getByRole("heading", { name: CATEGORY_HEADING_RE })
    ).toBeInTheDocument();
  });

  it("always renders an 'All' button when there are no categories", () => {
    const section = (() => {
      render(<FilterDrawer {...defaultProps} categories={[]} />);
      return getCategorySection();
    })();

    expect(section).not.toBeNull();
    if (!section) {
      return;
    }

    const allButton = within(section).getByRole("button", { name: "All" });
    expect(allButton).toBeInTheDocument();
  });

  it("renders a button for each provided category", () => {
    render(
      <FilterDrawer {...defaultProps} categories={["Tech", "Sports", "News"]} />
    );

    const section = getCategorySection();
    expect(section).not.toBeNull();
    if (!section) {
      return;
    }

    expect(
      within(section).getByRole("button", { name: "All" })
    ).toBeInTheDocument();
    expect(
      within(section).getByRole("button", { name: "Tech" })
    ).toBeInTheDocument();
    expect(
      within(section).getByRole("button", { name: "Sports" })
    ).toBeInTheDocument();
    expect(
      within(section).getByRole("button", { name: "News" })
    ).toBeInTheDocument();
  });

  it("calls onCategoryFilterChange with the clicked category", async () => {
    const onCategoryFilterChange = vi.fn();
    const { user } = renderWithUser(
      <FilterDrawer
        {...defaultProps}
        categories={["Tech", "Sports"]}
        onCategoryFilterChange={onCategoryFilterChange}
      />
    );

    const section = getCategorySection();
    expect(section).not.toBeNull();
    if (!section) {
      return;
    }

    await user.click(within(section).getByRole("button", { name: "Sports" }));

    expect(onCategoryFilterChange).toHaveBeenCalledWith("Sports");
  });

  it("calls onCategoryFilterChange with 'All' when the All button is clicked", async () => {
    const onCategoryFilterChange = vi.fn();
    const { user } = renderWithUser(
      <FilterDrawer
        {...defaultProps}
        categories={["Tech"]}
        categoryFilter="Tech"
        onCategoryFilterChange={onCategoryFilterChange}
      />
    );

    const section = getCategorySection();
    expect(section).not.toBeNull();
    if (!section) {
      return;
    }

    await user.click(within(section).getByRole("button", { name: "All" }));

    expect(onCategoryFilterChange).toHaveBeenCalledWith("All");
  });

  it("marks the active category button as pressed", () => {
    render(
      <FilterDrawer
        {...defaultProps}
        categories={["Tech", "Sports"]}
        categoryFilter="Tech"
      />
    );

    const section = getCategorySection();
    expect(section).not.toBeNull();
    if (!section) {
      return;
    }

    expect(
      within(section).getByRole("button", { name: "Tech" })
    ).toHaveAttribute("aria-pressed", "true");
    expect(
      within(section).getByRole("button", { name: "All" })
    ).toHaveAttribute("aria-pressed", "false");
    expect(
      within(section).getByRole("button", { name: "Sports" })
    ).toHaveAttribute("aria-pressed", "false");
  });
});
