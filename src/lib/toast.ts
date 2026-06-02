"use client";

import { toast as sonnerToast } from "sonner";

export const toast = {
  success: (msg: string, description?: string) =>
    sonnerToast.success(msg, {
      description,
      style: {
        background: "#111",
        border: "1px solid rgba(34,197,94,0.2)",
        color: "#fff",
      },
    }),

  error: (msg: string, description?: string) =>
    sonnerToast.error(msg, {
      description,
      style: {
        background: "#111",
        border: "1px solid rgba(239,68,68,0.2)",
        color: "#fff",
      },
    }),

  info: (msg: string, description?: string) =>
    sonnerToast(msg, {
      description,
      style: {
        background: "#111",
        border: "1px solid rgba(249,115,22,0.2)",
        color: "#fff",
      },
    }),

  loading: (msg: string) =>
    sonnerToast.loading(msg, {
      style: {
        background: "#111",
        border: "1px solid rgba(255,255,255,0.08)",
        color: "#fff",
      },
    }),

  promise: <T,>(
    promise: Promise<T>,
    opts: { loading: string; success: string; error: string }
  ) => sonnerToast.promise(promise, opts),
};
