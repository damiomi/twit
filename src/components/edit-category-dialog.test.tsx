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

describe("EditCategoryDialog", () => {
  it("renders the dialog when isOpen is true", () => {
    render(
      <EditCategoryDialog isOpen={true} onClose={vi.fn()} onSubmit={vi.fn()} />
    );

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByLabelText("Category")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument();
  });

  it("does not render the dialog when isOpen is false", () => {
    render(
      <EditCategoryDialog isOpen={false} onClose={vi.fn()} onSubmit={vi.fn()} />
    );

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("pre-fills the input with the initial category value", () => {
    render(
      <EditCategoryDialog
        initialCategory="Tech"
        isOpen={true}
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />
    );

    expect(screen.getByLabelText("Category")).toHaveValue("Tech");
  });

  it("leaves the input empty when there is no initial category", () => {
    render(
      <EditCategoryDialog
        initialCategory={null}
        isOpen={true}
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />
    );

    expect(screen.getByLabelText("Category")).toHaveValue("");
  });

  it("submits the trimmed category value", async () => {
    const onSubmit = vi.fn();
    const { user } = renderWithUser(
      <EditCategoryDialog isOpen={true} onClose={vi.fn()} onSubmit={onSubmit} />
    );

    await user.type(screen.getByLabelText("Category"), "  Tech  ");
    await user.click(screen.getByRole("button", { name: "Save" }));

    expect(onSubmit).toHaveBeenCalledWith("Tech");
  });

  it("submits null when the input is empty", async () => {
    const onSubmit = vi.fn();
    const { user } = renderWithUser(
      <EditCategoryDialog
        initialCategory="Tech"
        isOpen={true}
        onClose={vi.fn()}
        onSubmit={onSubmit}
      />
    );

    await user.clear(screen.getByLabelText("Category"));
    await user.click(screen.getByRole("button", { name: "Save" }));

    expect(onSubmit).toHaveBeenCalledWith(null);
  });

  it("submits null when the input only contains whitespace", async () => {
    const onSubmit = vi.fn();
    const { user } = renderWithUser(
      <EditCategoryDialog isOpen={true} onClose={vi.fn()} onSubmit={onSubmit} />
    );

    await user.type(screen.getByLabelText("Category"), "   ");
    await user.click(screen.getByRole("button", { name: "Save" }));

    expect(onSubmit).toHaveBeenCalledWith(null);
  });

  it("invokes onClose when the cancel button is clicked", async () => {
    const onClose = vi.fn();
    const { user } = renderWithUser(
      <EditCategoryDialog isOpen={true} onClose={onClose} onSubmit={vi.fn()} />
    );

    await user.click(screen.getByRole("button", { name: "Cancel" }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("shows an error message when provided", () => {
    render(
      <EditCategoryDialog
        error="Failed to update category"
        isOpen={true}
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />
    );

    expect(screen.getByText("Failed to update category")).toBeInTheDocument();
  });

  it("disables the save button while submitting", () => {
    render(
      <EditCategoryDialog
        isOpen={true}
        isSubmitting={true}
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />
    );

    expect(screen.getByRole("button", { name: "Saving..." })).toBeDisabled();
  });

  it("does not call onClose while submitting", async () => {
    const onClose = vi.fn();
    const { user } = renderWithUser(
      <EditCategoryDialog
        isOpen={true}
        isSubmitting={true}
        onClose={onClose}
        onSubmit={vi.fn()}
      />
    );

    await user.click(screen.getByRole("button", { name: "Cancel" }));

    expect(onClose).not.toHaveBeenCalled();
  });
});
