"use client";

import { AnimatePresence, motion } from "motion/react";
import { type SubmitEvent, useEffect, useState } from "react";
import { XIcon } from "./icons";

interface EditCategoryDialogProps {
  error?: string | null;
  existingCategories?: readonly string[];
  initialCategory?: string | null;
  isOpen: boolean;
  isSubmitting?: boolean;
  onClose: () => void;
  onSubmit: (category: string | null) => Promise<void> | void;
}

function dedupeCategories(categories: readonly string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const raw of categories) {
    const trimmed = raw.trim();
    if (!trimmed) {
      continue;
    }
    const key = trimmed.toLowerCase();
    if (seen.has(key)) {
      continue;
    }
    seen.add(key);
    result.push(trimmed);
  }
  return result;
}

export function EditCategoryDialog({
  error,
  existingCategories,
  isOpen,
  initialCategory,
  isSubmitting,
  onClose,
  onSubmit,
}: EditCategoryDialogProps) {
  const [categoryInput, setCategoryInput] = useState("");

  useEffect(() => {
    if (isOpen) {
      setCategoryInput(initialCategory || "");
    } else {
      setCategoryInput("");
    }
  }, [isOpen, initialCategory]);

  const handleClose = () => {
    if (isSubmitting) {
      return;
    }
    onClose();
  };

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }
    await onSubmit(categoryInput.trim() || null);
  };

  const chips = dedupeCategories(existingCategories ?? []);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[60] bg-zinc-950/20 backdrop-blur-sm dark:bg-zinc-950/60"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            onClick={handleClose}
          />
          <motion.div
            animate={{ y: 0, opacity: 1 }}
            aria-labelledby="edit-category-title"
            aria-modal={true}
            className="fixed inset-x-4 top-[14%] z-[70] mx-auto max-w-md overflow-hidden rounded-[2rem] border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900"
            exit={{ y: 20, opacity: 0 }}
            initial={{ y: 20, opacity: 0 }}
            role="dialog"
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-between border-zinc-100 border-b px-6 py-4 dark:border-zinc-800">
              <div>
                <h2
                  className="font-display font-semibold text-lg dark:text-zinc-50"
                  id="edit-category-title"
                >
                  Edit Category
                </h2>
              </div>
              <button
                aria-label="Close edit category dialog"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 transition-colors hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700"
                onClick={handleClose}
                type="button"
              >
                <XIcon aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>

            <form className="flex flex-col gap-4 p-6" onSubmit={handleSubmit}>
              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-800 text-sm dark:border-red-900/50 dark:bg-red-900/20 dark:text-red-200">
                  {error}
                </div>
              )}

              <div className="flex flex-col gap-2">
                <label
                  className="font-medium text-sm text-zinc-700 dark:text-zinc-300"
                  htmlFor="edit-category-input"
                >
                  Category
                </label>
                <input
                  autoFocus
                  className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm transition-all focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                  disabled={isSubmitting}
                  id="edit-category-input"
                  maxLength={100}
                  onChange={(event) => setCategoryInput(event.target.value)}
                  placeholder="Enter category (optional)"
                  type="text"
                  value={categoryInput}
                />
                {chips.length > 0 && (
                  <fieldset className="-mx-1 flex flex-wrap gap-1.5 border-0 px-1 pt-1">
                    <legend className="sr-only">Existing categories</legend>
                    {chips.map((chip) => {
                      const isSelected =
                        chip.toLowerCase() ===
                        categoryInput.trim().toLowerCase();
                      return (
                        <button
                          aria-pressed={isSelected}
                          className={
                            isSelected
                              ? "rounded-full bg-zinc-900 px-3.5 py-2 font-medium text-white text-xs shadow-sm transition-[background-color,color,scale] duration-150 active:scale-[0.96] dark:bg-zinc-100 dark:text-zinc-900"
                              : "rounded-full border border-zinc-200 bg-white px-3.5 py-2 font-medium text-xs text-zinc-700 transition-[background-color,color,scale] duration-150 hover:bg-zinc-50 active:scale-[0.96] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                          }
                          disabled={isSubmitting}
                          key={chip}
                          onClick={() => setCategoryInput(chip)}
                          type="button"
                        >
                          {chip}
                        </button>
                      );
                    })}
                  </fieldset>
                )}
              </div>

              <div className="mt-2 flex gap-3">
                <button
                  className="flex-1 rounded-full border border-zinc-200 bg-white px-6 py-3 font-medium text-sm text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                  disabled={isSubmitting}
                  onClick={handleClose}
                  type="button"
                >
                  Cancel
                </button>
                <button
                  className="flex-1 rounded-full bg-zinc-950 px-6 py-3 font-medium text-sm text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-400 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
                  disabled={isSubmitting}
                  type="submit"
                >
                  {isSubmitting ? "Saving..." : "Save"}
                </button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
