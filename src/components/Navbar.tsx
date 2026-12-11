"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { GoldButton } from "@/components/GoldButton";
import { WhatsAppLogo } from "@/components/WhatsAppLogo";
import { DISPLAY_PHONE, getWhatsAppUrl, LUXURY_EASE } from "@/lib/constants";

const DESKTOP_LINKS = [
  { label: "Servicios", href: "#servicios" },
  { label: "Vitrina", href: "#vitrina" },
  { label: "Metodología", href: "#metodologia" },
  { label: "Contacto", href: "#contacto" },
];

const MOBILE_LINKS = [
  { label: "Servicios", href: "#servicios" },
  { label: "Vitrina de Vehículos", href: "#vitrina" },
  { label: "Metodología", href: "#metodologia" },
  { label: "Testimonios", href: "#testimonios" },
  { label: "Contacto", href: "#contacto" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 max-w-full transition-all duration-500 ${
        scrolled
          ? "border-b border-[rgba(212,175,55,0.22)] bg-[#0B1522]/85 py-3 shadow-[0_12px_36px_-12px_rgba(0,0,0,0.65)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent py-4 sm:py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo compacto a la izquierda */}
        <a
          href="#inicio"
          onClick={() => setMobileOpen(false)}
          className="group flex min-h-[48px] items-center gap-2.5 focus:outline-none sm:gap-3"
        >
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[rgba(212,175,55,0.3)] bg-[#0B1522] p-0.5 transition-colors duration-300 group-hover:border-[#F1D58B] sm:h-11 sm:w-11">
            <Image
              src="/Logotipo.webp"
              alt="Logotipo oficial Cerrajería SuLLave.com"
              fill
              sizes="44px"
              className="rounded-full object-cover"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-[15px] font-semibold tracking-tight text-[#F5F2EB] sm:text-lg">
              Cerrajería <span className="text-[#D4AF37]">SuLLave.com</span>
            </span>
            <span className="text-[9px] tracking-[0.18em] text-[#9BA8B7] uppercase sm:text-[10px]">
              Automotriz &amp; Residencial
            </span>
          </div>
        </a>

        {/* 4 enlaces limpios al centro (Desktop) */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {DESKTOP_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-2 text-sm font-medium text-[#9BA8B7] transition-colors duration-300 hover:text-[#F1D58B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Botón CTA dorado a la derecha (Desktop) */}
        <div className="hidden items-center gap-3 md:flex">
          <GoldButton
            href={getWhatsAppUrl(
              "Hola Cerrajería SuLLave.com, quiero cotizar un servicio de cerrajería."
            )}
            target="_blank"
            rel="noopener noreferrer"
            ariaLabel={`Escribir por WhatsApp al ${DISPLAY_PHONE}`}
            className="min-h-[44px] px-5 py-2 text-xs sm:text-sm"
          >
            <WhatsAppLogo className="h-4 w-4" tone="dark" animateRing={false} />
            <span>{DISPLAY_PHONE}</span>
          </GoldButton>
        </div>

        {/* Botón menú táctil en móvil (mínimo 48px) */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          className="inline-flex min-h-[48px] min-w-[48px] cursor-pointer items-center justify-center rounded-xl border border-[rgba(212,175,55,0.28)] bg-[#101E30]/80 text-[#F5F2EB] transition-colors hover:border-[#F1D58B] md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5 text-[#D4AF37]" strokeWidth={1.5} />
          ) : (
            <Menu className="h-5 w-5 text-[#D4AF37]" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {/* Panel animado móvil ejecutivo */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            className="mx-4 mt-3 rounded-2xl border border-[rgba(212,175,55,0.24)] bg-[#0B1522]/98 p-5 shadow-2xl backdrop-blur-2xl md:hidden"
          >
            <nav className="flex flex-col" aria-label="Menú móvil">
              {MOBILE_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-[#D4AF37]/15 py-3.5 text-lg font-medium text-[#F5F2EB] transition-colors hover:text-[#F1D58B]"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-5">
                <GoldButton
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] w-full justify-center py-4 text-base"
                >
                  <WhatsAppLogo
                    className="h-5 w-5"
                    tone="dark"
                    animateRing={false}
                  />
                  <span>WhatsApp · {DISPLAY_PHONE}</span>
                </GoldButton>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
