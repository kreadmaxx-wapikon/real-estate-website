"use client";

import { Toaster } from "react-hot-toast";

export default function ToasterProvider() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: "#0b1220",
          color: "#fff",
          border: "1px solid rgba(255,255,255,0.12)",
          boxShadow: "0 12px 40px rgba(0,0,0,0.25)",
        },
        duration: 3500,
        className: "font-sans text-sm",
        success: {
          iconTheme: { primary: "#34d399", secondary: "#0b1220" },
          style: {
            border: "1px solid rgba(52,211,153,0.35)",
          },
        },
        error: {
          iconTheme: { primary: "#f87171", secondary: "#0b1220" },
          style: {
            border: "1px solid rgba(248,113,113,0.4)",
          },
        },
      }}
    />
  );
}

