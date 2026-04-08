"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Slim gradient bar on route change — feels like SaaS app shell loading.
 */
export default function RouteProgressBar() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState(0);
  const skipFirst = useRef(true);

  useEffect(() => {
    if (skipFirst.current) {
      skipFirst.current = false;
      return;
    }
    setPhase((p) => p + 1);
  }, [pathname]);

  if (reduceMotion || pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[9998] h-[3px] overflow-hidden bg-transparent"
      aria-hidden
    >
      <motion.div
        key={phase}
        className="h-full origin-left bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 shadow-[0_0_14px_rgba(99,102,241,0.35)]"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{
          duration: 0.42,
          ease: [0.22, 1, 0.36, 1],
        }}
      />
    </div>
  );
}
