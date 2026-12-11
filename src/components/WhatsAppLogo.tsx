"use client";

import { motion } from "framer-motion";
import { DISPLAY_PHONE, getWhatsAppUrl, MICRO_EASE } from "@/lib/constants";

interface WhatsAppLogoProps {
  className?: string;
  tone?: "dark" | "gold";
  animateRing?: boolean;
}

export function WhatsAppLogo({
  className = "h-5 w-5",
  tone = "dark",
  animateRing = true,
}: WhatsAppLogoProps) {
  const strokeColor = tone === "dark" ? "#0B1522" : "#F1D58B";

  return (
    <span className={`relative inline-flex items-center justify-center ${className}`}>
      {animateRing && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 rounded-full border border-current opacity-40"
          style={{ color: strokeColor }}
          animate={{ scale: [0.95, 1.18, 0.95], opacity: [0.25, 0.55, 0.25] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
      <motion.svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-full w-full"
        whileHover={{ scale: 1.08 }}
        transition={{ duration: 0.3, ease: MICRO_EASE }}
      >
        <motion.path
          d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.45L3.5 20.5l1.4-4.25A8.5 8.5 0 1 1 20.5 11.7Z"
          stroke={strokeColor}
          strokeWidth={1.65}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0.9, opacity: 0.9 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: MICRO_EASE }}
        />
        <path
          d="M9.4 8.65c-.2-.45-.4-.46-.6-.47h-.5c-.18 0-.47.07-.72.34-.25.27-.95.93-.95 2.26 0 1.33.97 2.61 1.1 2.79.14.18 1.88 3 4.65 4.08 2.3.9 2.77.72 3.27.68.5-.05 1.6-.65 1.83-1.29.22-.63.22-1.18.15-1.29-.06-.11-.25-.18-.52-.32-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.15-.42-2.18-1.35-.81-.72-1.35-1.6-1.51-1.88-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.13-.16.18-.27.27-.45.09-.18.04-.34-.02-.48-.07-.14-.6-1.48-.84-2.02Z"
          fill={strokeColor}
        />
      </motion.svg>
    </span>
  );
}

export function FloatingWhatsAppButton() {
  return (
    <motion.a
      href={getWhatsAppUrl(
        "Hola Cerrajería SuLLave.com, requiero atención por WhatsApp."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Contactar por WhatsApp al ${DISPLAY_PHONE}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.7, ease: MICRO_EASE }}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.97 }}
      className="group fixed right-4 bottom-4 z-40 flex min-h-[48px] min-w-[48px] items-center gap-3 rounded-full border border-[#D4AF37]/45 bg-[#101E30]/90 p-2 text-[#F5F2EB] shadow-[0_14px_40px_-8px_rgba(0,0,0,0.65)] backdrop-blur-md transition-colors duration-300 hover:border-[#F1D58B] sm:right-5 sm:bottom-5 sm:px-4 sm:py-3"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.18),transparent_70%)] opacity-60 transition-opacity duration-300 group-hover:opacity-100"
      />
      <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#D4AF37] via-[#F1D58B] to-[#C59B27] shadow-[0_0_20px_rgba(212,175,55,0.35)]">
        <WhatsAppLogo className="h-5 w-5" tone="dark" animateRing />
      </span>
      <span className="relative hidden flex-col text-left sm:flex">
        <span className="text-[10px] font-medium tracking-[0.18em] text-[#D4AF37] uppercase">
          WhatsApp Directo
        </span>
        <span className="text-sm font-semibold tracking-tight text-[#F5F2EB]">
          {DISPLAY_PHONE}
        </span>
      </span>
    </motion.a>
  );
}
