"use client";

import { AnimatePresence, motion } from "motion/react";
import { type SubmitEvent, useEffect, useState } from "react";
import { XIcon } from "./icons";

interface EditCategoryDialogProps {
  error?: string | null;
  initialCategory?: string | null;
  isOpen: boolean;
  isSubmitting?: boolean;
  onClose: () => void;
  onSubmit: (category: string | null) => Promise<void> | void;
}

export function EditCategoryDialog({
  error,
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
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            aria-labelledby="edit-category-title"
            aria-modal={true}
            className="fixed inset-x-4 top-[14%] z-[70] mx-auto max-w-md overflow-hidden rounded-[2rem] border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900"
            exit={{ y: -12, opacity: 0, filter: "blur(4px)" }}
            initial={{ y: 12, opacity: 0, filter: "blur(4px)" }}
            role="dialog"
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-between border-zinc-100 border-b px-6 py-4 dark:border-zinc-800">
              <div>
                <h2
                  className="text-balance font-display font-semibold text-lg dark:text-zinc-50"
                  id="edit-category-title"
                >
                  Edit Category
                </h2>
              </div>
              <button
                aria-label="Close edit category dialog"
                className="relative flex h-9 w-9 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 transition-[background-color,scale] duration-150 ease-out after:absolute after:inset-0 after:-m-[2px] after:content-[''] hover:bg-zinc-200 active:not-disabled:scale-[0.96] dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700"
                onClick={handleClose}
                type="button"
              >
                <XIcon aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>

            <form className="flex flex-col gap-4 p-6" onSubmit={handleSubmit}>
              {error && (
                <div className="text-pretty rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-800 text-sm dark:border-red-900/50 dark:bg-red-900/20 dark:text-red-200">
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
                  className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm transition-[border-color,box-shadow] duration-150 ease-out focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                  disabled={isSubmitting}
                  id="edit-category-input"
                  maxLength={100}
                  onChange={(event) => setCategoryInput(event.target.value)}
                  placeholder="Enter category (optional)"
                  type="text"
                  value={categoryInput}
                />
              </div>

              <div className="mt-2 flex gap-3">
                <button
                  className="flex-1 rounded-full border border-zinc-200 bg-white px-6 py-3 font-medium text-sm text-zinc-700 transition-[background-color,scale] duration-150 ease-out hover:bg-zinc-50 active:not-disabled:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                  disabled={isSubmitting}
                  onClick={handleClose}
                  type="button"
                >
                  Cancel
                </button>
                <button
                  className="flex-1 rounded-full bg-zinc-950 px-6 py-3 font-medium text-sm text-white transition-[background-color,scale] duration-150 ease-out hover:bg-zinc-800 active:not-disabled:scale-[0.96] disabled:cursor-not-allowed disabled:bg-zinc-400 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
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
