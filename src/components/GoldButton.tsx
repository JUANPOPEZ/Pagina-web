"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MICRO_EASE } from "@/lib/constants";

interface GoldButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  target?: string;
  rel?: string;
  className?: string;
  ariaLabel?: string;
}

export function GoldButton({
  children,
  href,
  onClick,
  type = "button",
  target,
  rel,
  className = "",
  ariaLabel,
}: GoldButtonProps) {
  const [shimmerKey, setShimmerKey] = useState(0);

  const sharedClasses = `btn-gold-metallic relative inline-flex min-h-[48px] items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold tracking-wide text-[#0B1522] transition-shadow duration-300 ${className}`;

  const content = (
    <>
      <motion.span
        key={shimmerKey}
        aria-hidden="true"
        initial={{ x: "-130%" }}
        animate={shimmerKey > 0 ? { x: "140%" } : { x: "-130%" }}
        transition={{ duration: 0.65, ease: MICRO_EASE }}
        className="pointer-events-none absolute inset-y-0 left-0 w-2/3 -skew-x-12"
        style={{
          background:
            "linear-gradient(120deg, transparent, rgba(255,255,255,0.45), transparent)",
        }}
      />
      <span className="relative z-10 inline-flex items-center gap-2.5">
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        suppressHydrationWarning
        onMouseEnter={() => setShimmerKey((k) => k + 1)}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.25, ease: MICRO_EASE }}
        className={sharedClasses}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      suppressHydrationWarning
      onMouseEnter={() => setShimmerKey((k) => k + 1)}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.25, ease: MICRO_EASE }}
      className={sharedClasses}
    >
      {content}
    </motion.button>
  );
}
