"use client";

import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { adminFetch } from "@/lib/adminFetch";
import { adminBtnOutline } from "@/lib/adminUi";

function IconLogOut({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );
}

export default function AdminLogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      disabled={loading}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      className={`${adminBtnOutline} h-10 px-4 py-2`}
      aria-label="Log out of admin panel"
      onClick={async () => {
        setLoading(true);
        try {
          const res = await adminFetch("/api/admin/logout", { method: "POST" });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(data?.error ?? "Logout failed");

          toast.success("Logged out successfully");
          router.push("/admin/login");
          router.refresh();
        } catch (e) {
          toast.error(e instanceof Error ? e.message : "Logout failed");
        } finally {
          setLoading(false);
        }
      }}
    >
      <IconLogOut className="h-4 w-4 text-slate-500" />
      <span>{loading ? "Logging out…" : "Log out"}</span>
    </motion.button>
  );
}
