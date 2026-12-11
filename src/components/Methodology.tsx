"use client";

import { motion } from "framer-motion";
import { MessageSquareCheck, KeyRound, BadgeCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { LUXURY_EASE } from "@/lib/constants";

interface StepItem {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const STEPS: StepItem[] = [
  {
    number: "01",
    title: "Diagnóstico y cotización clara",
    description:
      "Nos escribes al 321 380 6861 con la marca o requerimiento y recibes tarifa transparente antes de iniciar.",
    icon: MessageSquareCheck,
  },
  {
    number: "02",
    title: "Programación o apertura precisa",
    description:
      "Atendemos en taller o a domicilio con escáner y herramienta especializada para trabajar sin daños ni forcejeos.",
    icon: KeyRound,
  },
  {
    number: "03",
    title: "Verificación y garantía total",
    description:
      "Probamos encendido, chip integrado, telemando o cerradura en tu presencia con respaldo completo.",
    icon: BadgeCheck,
  },
];

export function Methodology() {
  return (
    <section
      id="metodologia"
      className="relative max-w-full overflow-hidden border-y border-[rgba(212,175,55,0.16)] bg-[#101E30]/35 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-medium tracking-[0.2em] text-[#D4AF37] uppercase">
            Protocolo de Trabajo
          </span>
          <h2 className="mt-3 font-serif text-[clamp(1.75rem,5vw,3rem)] leading-[1.15] font-bold text-[#F5F2EB]">
            Tres pasos de total transparencia.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#9BA8B7] sm:text-lg">
            Cada intervención sigue un proceso ordenado para cuidar su vehículo,
            su motocicleta o su vivienda desde el primer contacto.
          </p>
        </motion.div>

        <div className="relative mt-16">
          {/* Línea conectora horizontal animada (solo desktop) */}
          <div
            aria-hidden="true"
            className="absolute top-12 right-[16%] left-[16%] hidden h-px overflow-hidden bg-[rgba(212,175,55,0.16)] lg:block"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.1, ease: LUXURY_EASE }}
              style={{ transformOrigin: "left" }}
              className="h-full w-full bg-gradient-to-r from-[#D4AF37]/30 via-[#F1D58B] to-[#D4AF37]/30"
            />
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.14,
                    ease: LUXURY_EASE,
                  }}
                  className="glass-card relative flex flex-col items-start rounded-2xl p-7 sm:p-8 lg:items-center lg:text-center"
                >
                  <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-[rgba(212,175,55,0.38)] bg-[#0B1522] shadow-[0_0_24px_rgba(27,59,75,0.7)]">
                    <Icon className="h-6 w-6 text-[#D4AF37]" strokeWidth={1.5} />
                  </div>

                  <span className="mt-5 text-xs font-semibold tracking-[0.22em] text-[#D4AF37] uppercase">
                    Paso {step.number}
                  </span>

                  <h3 className="mt-2 font-serif text-xl font-semibold text-[#F5F2EB]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#9BA8B7]">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
