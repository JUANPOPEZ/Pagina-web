"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PhoneCall, ShieldCheck, ArrowDownRight } from "lucide-react";
import { GoldButton } from "@/components/GoldButton";
import { WhatsAppLogo } from "@/components/WhatsAppLogo";
import {
  DISPLAY_PHONE,
  TEL_HREF,
  getWhatsAppUrl,
  LUXURY_EASE,
  MICRO_EASE,
} from "@/lib/constants";

const heroContainer = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.1,
      staggerChildren: 0.12,
    },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: LUXURY_EASE,
    },
  },
};

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative max-w-full overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-44 lg:pb-32"
    >
      {/* Fondo atmosférico sutil azul petróleo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[540px] w-full max-w-[960px] -translate-x-1/2 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(27, 59, 75, 0.75) 0%, rgba(11, 21, 34, 0) 72%)",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Columna Editorial Izquierda */}
        <motion.div
          variants={heroContainer}
          initial="hidden"
          animate="visible"
          className="min-w-0 lg:col-span-7"
        >
          {/* Badge de autoridad */}
          <motion.div variants={heroItem} className="mb-5 sm:mb-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(212,175,55,0.25)] bg-[#101E30]/75 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.18em] text-[#D4AF37] uppercase backdrop-blur-md sm:px-4 sm:text-xs sm:tracking-[0.2em]">
              <ShieldCheck
                className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]"
                strokeWidth={1.5}
              />
              <span>Cerrajería Automotriz &amp; Residencial</span>
            </span>
          </motion.div>

          {/* Título editorial con tipografía fluida clamp() */}
          <motion.h1
            variants={heroItem}
            className="font-serif text-[clamp(2.15rem,7vw,4.25rem)] leading-[1.1] font-bold text-[#F5F2EB]"
          >
            Precisión certificada en{" "}
            <span className="bg-gradient-to-r from-[#D4AF37] via-[#F1D58B] to-[#D4AF37] bg-clip-text text-transparent">
              llaves con chip
            </span>{" "}
            y cerrajería de confianza.
          </motion.h1>

          {/* Subtítulo orientado a resultados */}
          <motion.p
            variants={heroItem}
            className="mt-5 max-w-2xl text-base leading-relaxed text-[#9BA8B7] sm:mt-6 sm:text-lg"
          >
            En{" "}
            <strong className="font-semibold text-[#F5F2EB]">
              Cerrajería SuLLave.com
            </strong>{" "}
            programamos llaves de carros y motos, duplicamos llaves con chip
            integrado de todas las marcas y protegemos su hogar con servicio
            profesional a domicilio.
          </motion.p>

          {/* Botones CTA táctiles >= 48px */}
          <motion.div
            variants={heroItem}
            className="mt-8 flex flex-col gap-3.5 sm:mt-9 sm:flex-row sm:items-center sm:gap-4"
          >
            <GoldButton
              href={getWhatsAppUrl(
                "Hola Cerrajería SuLLave.com, necesito asistencia / cotización inmediata."
              )}
              target="_blank"
              rel="noopener noreferrer"
              ariaLabel={`Escribir por WhatsApp al ${DISPLAY_PHONE}`}
              className="min-h-[48px] w-full px-7 py-3.5 text-sm sm:w-auto sm:py-4 sm:text-base"
            >
              <WhatsAppLogo className="h-5 w-5" tone="dark" animateRing />
              <span>WhatsApp · {DISPLAY_PHONE}</span>
            </GoldButton>

            <motion.a
              href={TEL_HREF}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.25, ease: MICRO_EASE }}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full border border-[rgba(212,175,55,0.28)] bg-[#101E30]/65 px-7 py-3.5 text-sm font-medium text-[#F5F2EB] backdrop-blur-md transition-colors duration-300 hover:border-[#F1D58B] hover:text-[#F1D58B] sm:w-auto sm:py-4 sm:text-base"
            >
              <PhoneCall className="h-4 w-4 text-[#D4AF37]" strokeWidth={1.5} />
              <span>Llamar {DISPLAY_PHONE}</span>
            </motion.a>
          </motion.div>

          {/* Micro-indicadores */}
          <motion.div
            variants={heroItem}
            className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs tracking-wide text-[#9BA8B7] sm:mt-8 sm:gap-x-6"
          >
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
              Respuesta rápida a domicilio
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
              Todas las marcas de carros y motos
            </span>
            <a
              href="#vitrina"
              className="inline-flex min-h-[44px] items-center gap-1 font-medium text-[#D4AF37] transition-colors hover:text-[#F1D58B]"
            >
              <span>Ver vitrina de vehículos</span>
              <ArrowDownRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
          </motion.div>
        </motion.div>

        {/* Columna Derecha: Presentación protagonista del escudo */}
        <div className="relative flex items-center justify-center pb-5 lg:col-span-5 lg:pb-0">
          {/* Halo radial azul petróleo (#1B3B4B) con resplandor ambiental lento (6s) */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.35, 0.55, 0.35] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute h-[320px] w-[320px] max-w-full rounded-full blur-2xl sm:h-[420px] sm:w-[420px] lg:h-[460px] lg:w-[460px]"
            style={{
              background:
                "radial-gradient(circle, rgba(27, 59, 75, 0.92) 0%, rgba(212, 175, 55, 0.16) 45%, rgba(11, 21, 34, 0) 75%)",
            }}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: LUXURY_EASE }}
            className="relative flex max-w-full items-center justify-center rounded-full border border-[rgba(212,175,55,0.2)] bg-[#0B1522]/40 p-3.5 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.85)] backdrop-blur-sm sm:p-6"
          >
            <div className="relative h-60 w-60 overflow-hidden rounded-full border border-[rgba(212,175,55,0.18)] sm:h-80 sm:w-80 lg:h-[360px] lg:w-[360px]">
              <Image
                src="/Logotipo.webp"
                alt="Escudo oficial Cerrajería SuLLave.com"
                fill
                priority
                sizes="(max-width: 640px) 240px, (max-width: 1024px) 320px, 360px"
                className="object-cover"
                style={{
                  maskImage:
                    "radial-gradient(circle, rgba(0,0,0,1) 66%, rgba(0,0,0,0.25) 95%, transparent 100%)",
                  WebkitMaskImage:
                    "radial-gradient(circle, rgba(0,0,0,1) 66%, rgba(0,0,0,0.25) 95%, transparent 100%)",
                }}
              />
            </div>

            {/* Sello flotante táctil en el borde */}
            <motion.a
              href={getWhatsAppUrl(
                "Hola, deseo hablar con un cerrajero de SuLLave.com."
              )}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              transition={{ duration: 0.25, ease: MICRO_EASE }}
              className="glass-card absolute -bottom-4 flex min-h-[44px] items-center gap-2.5 rounded-full px-4 py-2 shadow-xl"
            >
              <WhatsAppLogo className="h-4 w-4" tone="gold" animateRing />
              <span className="text-xs font-medium tracking-wider text-[#F5F2EB]">
                Atención directa{" "}
                <strong className="text-[#F1D58B]">{DISPLAY_PHONE}</strong>
              </span>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
