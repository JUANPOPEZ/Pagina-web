"use client";

import { useState, FormEvent } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { PhoneCall, ShieldCheck, CheckCircle2, Clock } from "lucide-react";
import { GoldButton } from "@/components/GoldButton";
import { WhatsAppLogo } from "@/components/WhatsAppLogo";
import {
  DISPLAY_PHONE,
  TEL_HREF,
  getWhatsAppUrl,
  LUXURY_EASE,
  MICRO_EASE,
} from "@/lib/constants";

const SERVICE_OPTIONS = [
  "Programación de llaves de carros y motos",
  "Duplicado de llaves con chip integrado",
  "Cerrajería convencional de casas",
  "Servicio a domicilio de urgencia",
];

export function ContactFooter() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [details, setDetails] = useState("");
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const message = [
      "Hola Cerrajería SuLLave.com, solicito atención:",
      `• Nombre: ${name.trim() || "Cliente"}`,
      `• Teléfono: ${phone.trim() || "No especificado"}`,
      `• Servicio: ${service}`,
      details.trim() ? `• Detalles: ${details.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const url = getWhatsAppUrl(message);
    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <section
        id="contacto"
        className="relative max-w-full overflow-hidden border-t border-[rgba(212,175,55,0.18)] py-20 sm:py-28"
      >
        {/* Resplandor sutil azul petróleo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-96 opacity-35 blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse at bottom, rgba(27, 59, 75, 0.85) 0%, rgba(11, 21, 34, 0) 70%)",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Columna izquierda: CTA directo */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: LUXURY_EASE }}
              className="lg:col-span-5"
            >
              <span className="text-xs font-medium tracking-[0.2em] text-[#D4AF37] uppercase">
                Atención Inmediata
              </span>
              <h2 className="mt-3 font-serif text-[clamp(1.75rem,5vw,3rem)] leading-[1.15] font-bold text-[#F5F2EB]">
                ¿Necesita una llave o apertura hoy mismo?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#9BA8B7] sm:text-lg">
                Escríbanos directamente por WhatsApp o complete el formulario y
                reciba respuesta inmediata de un especialista de{" "}
                <strong className="font-semibold text-[#F5F2EB]">
                  Cerrajería SuLLave.com
                </strong>
                .
              </p>

              {/* Tarjeta destacada WhatsApp */}
              <div className="glass-card mt-8 rounded-2xl p-6 sm:p-7">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D4AF37] via-[#F1D58B] to-[#C59B27] shadow-[0_10px_28px_-6px_rgba(212,175,55,0.45)]">
                    <WhatsAppLogo className="h-7 w-7" tone="dark" animateRing />
                  </div>
                  <div>
                    <span className="text-[11px] font-medium tracking-[0.2em] text-[#D4AF37] uppercase">
                      Línea Oficial WhatsApp
                    </span>
                    <p className="mt-0.5 font-serif text-2xl font-bold text-[#F5F2EB]">
                      {DISPLAY_PHONE}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <GoldButton
                    href={getWhatsAppUrl(
                      "Hola Cerrajería SuLLave.com, quiero solicitar un servicio."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full justify-center"
                  >
                    <WhatsAppLogo
                      className="h-4 w-4"
                      tone="dark"
                      animateRing={false}
                    />
                    <span>Abrir WhatsApp</span>
                  </GoldButton>

                  <motion.a
                    href={TEL_HREF}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.25, ease: MICRO_EASE }}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[rgba(212,175,55,0.28)] bg-[#0B1522]/70 px-5 py-3 text-sm font-medium text-[#F5F2EB] transition-colors hover:border-[#F1D58B] hover:text-[#F1D58B]"
                  >
                    <PhoneCall
                      className="h-4 w-4 text-[#D4AF37]"
                      strokeWidth={1.5}
                    />
                    <span>Llamar ahora</span>
                  </motion.a>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-[rgba(212,175,55,0.16)] pt-4 text-xs text-[#9BA8B7]">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#D4AF37]" strokeWidth={1.5} />
                    Disponibilidad 24/7 a domicilio
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck
                      className="h-3.5 w-3.5 text-[#D4AF37]"
                      strokeWidth={1.5}
                    />
                    Garantía en cada trabajo
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Columna derecha: Formulario limpio */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.1, ease: LUXURY_EASE }}
              className="lg:col-span-7"
            >
              <form
                onSubmit={handleSubmit}
                suppressHydrationWarning
                className="glass-card rounded-2xl p-7 sm:p-9"
              >
                <div className="mb-6">
                  <h3 className="font-serif text-2xl font-semibold text-[#F5F2EB]">
                    Solicitar cotización rápida
                  </h3>
                  <p className="mt-1 text-sm text-[#9BA8B7]">
                    Al enviar, su solicitud se preparará directamente hacia
                    nuestro WhatsApp <strong className="text-[#F1D58B]">{DISPLAY_PHONE}</strong>.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-xs font-medium tracking-[0.14em] text-[#D4AF37] uppercase"
                    >
                      Nombre completo
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      autoComplete="name"
                      required
                      suppressHydrationWarning
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ej. Juan Pérez"
                      className="min-h-[48px] w-full rounded-xl border border-[rgba(212,175,55,0.22)] bg-[#0B1522]/75 px-4 py-3 text-base text-[#F5F2EB] placeholder-[#9BA8B7]/50 transition-colors focus:border-[#F1D58B] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-2 block text-xs font-medium tracking-[0.14em] text-[#D4AF37] uppercase"
                    >
                      Celular / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      name="tel"
                      autoComplete="tel"
                      required
                      suppressHydrationWarning
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Ej. 321 380 6861"
                      className="min-h-[48px] w-full rounded-xl border border-[rgba(212,175,55,0.22)] bg-[#0B1522]/75 px-4 py-3 text-base text-[#F5F2EB] placeholder-[#9BA8B7]/50 transition-colors focus:border-[#F1D58B] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-service"
                    className="mb-2 block text-xs font-medium tracking-[0.14em] text-[#D4AF37] uppercase"
                  >
                    Tipo de servicio
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    suppressHydrationWarning
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="min-h-[48px] w-full rounded-xl border border-[rgba(212,175,55,0.22)] bg-[#0B1522]/85 px-4 py-3 text-base text-[#F5F2EB] transition-colors focus:border-[#F1D58B] focus:outline-none"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#0B1522]">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-details"
                    className="mb-2 block text-xs font-medium tracking-[0.14em] text-[#D4AF37] uppercase"
                  >
                    Marca, modelo o ubicación (opcional)
                  </label>
                  <textarea
                    id="contact-details"
                    name="details"
                    rows={3}
                    suppressHydrationWarning
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Ej. Mazda 3 2020, llave con chip perdido, estoy en..."
                    className="min-h-[96px] w-full resize-none rounded-xl border border-[rgba(212,175,55,0.22)] bg-[#0B1522]/75 px-4 py-3 text-base text-[#F5F2EB] placeholder-[#9BA8B7]/50 transition-colors focus:border-[#F1D58B] focus:outline-none"
                  />
                </div>

                <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <GoldButton type="submit" className="w-full sm:w-auto">
                    <WhatsAppLogo
                      className="h-4 w-4"
                      tone="dark"
                      animateRing={false}
                    />
                    <span>Enviar por WhatsApp</span>
                  </GoldButton>

                  {submittedUrl && (
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-medium text-[#F1D58B] hover:underline"
                    >
                      <CheckCircle2 className="h-4 w-4" strokeWidth={1.5} />
                      <span>Abrir chat preparado</span>
                    </a>
                  )}
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer Ejecutivo Minimalista */}
      <footer className="max-w-full overflow-hidden border-t border-[rgba(212,175,55,0.18)] bg-[#08101A]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row lg:px-8">
          <div className="flex items-center gap-3">
            <div className="relative h-9 w-9 overflow-hidden rounded-full border border-[rgba(212,175,55,0.3)]">
              <Image
                src="/Logotipo.webp"
                alt="Cerrajería SuLLave.com"
                fill
                sizes="36px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-serif text-sm font-semibold text-[#F5F2EB]">
                Cerrajería <span className="text-[#D4AF37]">SuLLave.com</span>
              </p>
              <p className="text-[11px] text-[#9BA8B7]">
                Programación de llaves automotrices &amp; cerrajería residencial
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#9BA8B7]">
            <a href="#servicios" className="py-2 transition-colors hover:text-[#F1D58B]">
              Servicios
            </a>
            <a href="#vitrina" className="py-2 transition-colors hover:text-[#F1D58B]">
              Vitrina
            </a>
            <a href="#metodologia" className="py-2 transition-colors hover:text-[#F1D58B]">
              Metodología
            </a>
            <a href="#testimonios" className="py-2 transition-colors hover:text-[#F1D58B]">
              Testimonios
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 font-semibold text-[#D4AF37] transition-colors hover:text-[#F1D58B]"
            >
              WhatsApp {DISPLAY_PHONE}
            </a>
          </div>

          <p className="text-xs text-[#9BA8B7]/75">
            © 2026 Cerrajería SuLLave.com. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </>
  );
}
