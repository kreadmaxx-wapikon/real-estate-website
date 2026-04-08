/** Shared easing / timing for Framer Motion — premium, smooth curves */

export const EASE_PREMIUM = [0.16, 1, 0.3, 1] as const;

export const EASE_OUT_SOFT = [0.22, 1, 0.36, 1] as const;

export const springSnappy = { type: "spring" as const, stiffness: 420, damping: 28 };

export const springSoft = { type: "spring" as const, stiffness: 300, damping: 24 };

/** Primary gradient CTA — scale + indigo glow */
export const primaryCtaHover = {
  scale: 1.035,
  y: -2,
  boxShadow:
    "0 18px 44px -10px rgba(79, 70, 229, 0.6), 0 0 36px -8px rgba(129, 140, 248, 0.45), 0 0 0 1px rgba(224, 231, 255, 0.5)",
};

/** Frost / glass CTA on dark hero */
export const glassCtaHover = {
  scale: 1.03,
  y: -2,
  boxShadow:
    "0 14px 40px -10px rgba(0, 0, 0, 0.45), 0 0 28px -6px rgba(255, 255, 255, 0.12), 0 0 0 1px rgba(255, 255, 255, 0.28)",
};

/** Outline / glass panel buttons */
export const outlineCtaHover = {
  scale: 1.03,
  y: -1,
  boxShadow:
    "0 14px 34px -10px rgba(15, 23, 42, 0.14), 0 0 24px -8px rgba(99, 102, 241, 0.12), 0 0 0 1px rgba(199, 210, 254, 0.6)",
};

/** Soft primary tint buttons */
export const softCtaHover = {
  scale: 1.03,
  y: -1,
  boxShadow:
    "0 12px 28px -8px rgba(79, 70, 229, 0.22), 0 0 0 1px rgba(79, 70, 229, 0.15)",
};

export const DURATION = {
  page: 0.44,
  section: 0.5,
  micro: 0.22,
} as const;
