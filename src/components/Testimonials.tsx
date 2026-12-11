"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { LUXURY_EASE } from "@/lib/constants";

interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Perdí la única llave con chip de mi camioneta y llegaron a domicilio en menos de 25 minutos. Programaron el reemplazo en el sitio sin dañar nada.",
    author: "Carlos Andrés Mejía",
    role: "Propietario Mazda CX-5 · Servicio Automotriz",
  },
  {
    quote:
      "Duplicaron la llave codificada de mi motocicleta de alto cilindraje con total precisión. Excelente trato, puntualidad y precio justo desde el inicio.",
    author: "Julián Darío Restrepo",
    role: "Motociclista · Programación Llave con Chip",
  },
  {
    quote:
      "Nos ayudaron con cambio de guardas y apertura residencial en el edificio. Trabajan con limpieza absoluta y entregan garantía real.",
    author: "Marta Lucía Gómez",
    role: "Administradora · Cerrajería Residencial",
  },
];

export function Testimonials() {
  return (
    <section id="testimonios" className="relative max-w-full overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="text-xs font-medium tracking-[0.2em] text-[#D4AF37] uppercase">
              Casos de Confianza
            </span>
            <h2 className="mt-3 font-serif text-[clamp(1.75rem,5vw,3rem)] leading-[1.15] font-bold text-[#F5F2EB]">
              Respaldados por clientes que exigen seguridad real.
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-[#9BA8B7]">
            Cada servicio en carro, moto o vivienda refuerza nuestra reputación
            basada en puntualidad y precisión técnica.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((item, index) => (
            <motion.article
              key={item.author}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
                ease: LUXURY_EASE,
              }}
              className="glass-card flex flex-col justify-between rounded-2xl p-7 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Quote className="h-6 w-6 text-[#D4AF37]/75" strokeWidth={1.5} />
                  <div className="flex items-center gap-1 text-[#D4AF37]">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="h-3.5 w-3.5 fill-[#D4AF37]/80"
                        strokeWidth={1.5}
                      />
                    ))}
                  </div>
                </div>

                <p className="mt-6 text-sm leading-relaxed text-[#F5F2EB]/90 sm:text-[15px]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-7 border-t border-[rgba(212,175,55,0.16)] pt-4">
                <p className="font-serif text-base font-semibold text-[#F5F2EB]">
                  {item.author}
                </p>
                <p className="mt-0.5 text-xs text-[#9BA8B7]">{item.role}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
