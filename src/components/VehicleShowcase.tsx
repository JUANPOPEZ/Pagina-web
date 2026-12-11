"use client";

import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  CarFront,
  Bike,
  Eye,
  X,
  KeyRound,
  ShieldCheck,
  Cpu,
} from "lucide-react";
import { VehicleImage } from "@/components/VehicleImage";
import { GoldButton } from "@/components/GoldButton";
import { WhatsAppLogo } from "@/components/WhatsAppLogo";
import {
  DISPLAY_PHONE,
  getWhatsAppUrl,
  LUXURY_EASE,
  MICRO_EASE,
} from "@/lib/constants";

type FilterCategory = "Todos" | "Automóviles" | "Motocicletas";

export interface VehicleItem {
  id: string;
  name: string;
  category: "Automóvil" | "Motocicleta";
  filterGroup: Exclude<FilterCategory, "Todos">;
  yearBadge: string;
  keySystem: string;
  imageSrc: string;
  fileName: string;
  shortDesc: string;
  fullDesc: string;
  specs: string[];
}

const VEHICLES: VehicleItem[] = [
  {
    id: "mazda-ejecutivo",
    name: "Mazda Línea Actual",
    category: "Automóvil",
    filterGroup: "Automóviles",
    yearBadge: "2025 / 2026",
    keySystem: "Smart Key & Proximidad",
    imageSrc: "/images/vehiculos/Mazda.jpg",
    fileName: "Mazda.jpg",
    shortDesc:
      "Programación de controles inteligentes de proximidad y llaves con chip encriptado.",
    fullDesc:
      "Codificación completa para sedanes y SUVs Mazda de última generación, incluyendo recuperación por pérdida total, emparejamiento de botón Push-to-Start y duplicado certificado en sitio.",
    specs: ["Smart Key Push-Start", "Chip Transponder", "Corte láser de alta precisión"],
  },
  {
    id: "toyota-hilux-overland",
    name: "Toyota Hilux Overland",
    category: "Automóvil",
    filterGroup: "Automóviles",
    yearBadge: "2025 / 2026",
    keySystem: "Keyless & Inmovilizador",
    imageSrc: "/images/vehiculos/Toyota.jpg",
    fileName: "Toyota.jpg",
    shortDesc:
      "Llaves inteligentes, telemandos y chips de seguridad para camionetas 4x4 y SUVs.",
    fullDesc:
      "Programación de llaves con inmovilizador Toyota de alta seguridad, sincronización de mandos a distancia y servicio móvil a domicilio para vehículos de trabajo o gama ejecutiva.",
    specs: ["Sistema Inmovilizador Toyota", "Control Keyless", "Atención a domicilio"],
  },
  {
    id: "chevrolet-silverado",
    name: "Chevrolet Pickup & SUV",
    category: "Automóvil",
    filterGroup: "Automóviles",
    yearBadge: "2025 / 2026",
    keySystem: "Telemando & Chip Cifrado",
    imageSrc: "/images/vehiculos/chevrolet.jpg",
    fileName: "chevrolet.jpg",
    shortDesc:
      "Duplicado y programación electrónica de llaves plegables y controles de última línea.",
    fullDesc:
      "Diagnóstico avanzado y programación de llaves Chevrolet desde cero o por duplicado, garantizando compatibilidad total con módulos BCM y encendido remoto.",
    specs: ["Llave plegable / Smart", "Módulo BCM certificado", "Prueba inmediata"],
  },
  {
    id: "suzuki-gsxr-1000r",
    name: "Suzuki GSX-R 1000R",
    category: "Motocicleta",
    filterGroup: "Motocicletas",
    yearBadge: "Superbike",
    keySystem: "Inmovilizador Suzuki",
    imageSrc: "/images/vehiculos/Suzuki.jpg",
    fileName: "Suzuki.jpg",
    shortDesc:
      "Programación de llaves codificadas y lectura de ECU para motocicletas de alto cilindraje.",
    fullDesc:
      "Servicio especializado para superbikes y motos deportivas Suzuki con sistema inmovilizador de fábrica. Extraemos y programamos llaves con chip sin comprometer la electrónica original.",
    specs: ["Chip Inmovilizador Moto", "Lectura segura sin daños", "Llave de respaldo"],
  },
  {
    id: "honda-adv-scooter",
    name: "Honda ADV & Scooter",
    category: "Motocicleta",
    filterGroup: "Motocicletas",
    yearBadge: "2025 / 2026",
    keySystem: "Honda Smart Key",
    imageSrc: "/images/vehiculos/Honda.jpg",
    fileName: "Honda.jpg",
    shortDesc:
      "Configuración de mandos de proximidad y recuperación de códigos para motos Honda.",
    fullDesc:
      "Programación y duplicado de controles Honda Smart Key y llaves convencionales con chip HISS, tanto en pérdida total como en creación de segunda llave preventiva.",
    specs: ["Honda Smart Key / HISS", "Recuperación código ID", "Entrega garantizada"],
  },
  {
    id: "yamaha-aerox-155",
    name: "Yamaha Sport & Scooter",
    category: "Motocicleta",
    filterGroup: "Motocicletas",
    yearBadge: "2025 / 2026",
    keySystem: "Smart Key Yamaha",
    imageSrc: "/images/vehiculos/Yamaha.jpg",
    fileName: "Yamaha.jpg",
    shortDesc:
      "Emparejamiento de llaves inteligentes de perilla y llaves codificadas Yamaha.",
    fullDesc:
      "Resolvemos duplicados y reprogramación de sistemas Smart Key Yamaha y llaves con transponder para scooters urbanas, naked y touring con servicio rápido a domicilio.",
    specs: ["Smart Key de proximidad", "Corte preciso de emergencia", "Servicio móvil"],
  },
];

const FILTERS: FilterCategory[] = ["Todos", "Automóviles", "Motocicletas"];

export function VehicleShowcase() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("Todos");
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleItem | null>(
    null
  );

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Parallax sutil solo en escritorio (md:); en móvil se mantiene estático (y: 0)
  const desktopParallaxX = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  const filteredVehicles =
    activeFilter === "Todos"
      ? VEHICLES
      : VEHICLES.filter((item) => item.filterGroup === activeFilter);

  useEffect(() => {
    if (!selectedVehicle) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedVehicle(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedVehicle]);

  return (
    <section
      id="vitrina"
      ref={sectionRef}
      className="relative max-w-full overflow-hidden py-20 sm:py-28"
    >
      {/* Fondo panorámico sutil con parallax en escritorio */}
      <motion.div
        aria-hidden="true"
        style={{ x: desktopParallaxX }}
        className="pointer-events-none absolute top-24 left-1/2 hidden h-[420px] w-[900px] -translate-x-1/2 rounded-full opacity-30 blur-3xl md:block"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(27, 59, 75, 0.85) 0%, rgba(212, 175, 55, 0.12) 45%, rgba(11, 21, 34, 0) 75%)",
          }}
        />
      </motion.div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Encabezado editorial y selector de pestañas */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
          className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="text-xs font-medium tracking-[0.2em] text-[#D4AF37] uppercase">
              Vitrina Automotriz &amp; Dos Ruedas
            </span>
            <h2 className="mt-3 font-serif text-[clamp(1.75rem,5vw,3rem)] leading-[1.15] font-bold text-[#F5F2EB]">
              Carros y motos actuales que programamos a diario.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#9BA8B7] sm:text-lg">
              Desde sistemas Smart Key de última generación hasta llaves con chip
              para motocicletas de alto desempeño.
            </p>
          </div>

          {/* Selector fluido layoutId (mínimo 48px táctil en móvil) */}
          <div
            role="tablist"
            aria-label="Filtrar vehículos por categoría"
            className="inline-flex w-full flex-wrap items-center gap-1.5 rounded-2xl border border-[rgba(212,175,55,0.22)] bg-[#101E30]/80 p-1.5 backdrop-blur-md sm:w-auto sm:flex-nowrap sm:rounded-full"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative min-h-[48px] flex-1 cursor-pointer rounded-xl px-4 py-2.5 text-sm font-medium transition-colors duration-300 sm:flex-initial sm:rounded-full sm:px-6 ${
                    isActive
                      ? "text-[#0B1522]"
                      : "text-[#9BA8B7] hover:text-[#F5F2EB]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeVehicleFilter"
                      transition={{ duration: 0.42, ease: LUXURY_EASE }}
                      className="btn-gold-metallic absolute inset-0 rounded-xl sm:rounded-full"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center justify-center gap-2">
                    {filter === "Automóviles" && (
                      <CarFront className="h-4 w-4" strokeWidth={1.5} />
                    )}
                    {filter === "Motocicletas" && (
                      <Bike className="h-4 w-4" strokeWidth={1.5} />
                    )}
                    <span>{filter}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Cuadrícula adaptable: 1 col móvil, 2 tablet, 3 escritorio */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredVehicles.map((vehicle) => (
              <motion.article
                key={vehicle.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: LUXURY_EASE }}
                className="glass-card group relative flex flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/20 transition-colors duration-500 md:hover:border-[#D4AF37]/55"
              >
                {/* Contenedor fotográfico aspect-[16/10] con fusión atmosférica */}
                <button
                  type="button"
                  onClick={() => setSelectedVehicle(vehicle)}
                  aria-label={`Ver detalles de ${vehicle.name}`}
                  className="relative block aspect-[16/10] w-full cursor-pointer overflow-hidden text-left focus:outline-none"
                >
                  <VehicleImage
                    src={vehicle.imageSrc}
                    alt={`${vehicle.name} - ${vehicle.keySystem}`}
                    category={vehicle.category}
                    fallbackFileName={vehicle.fileName}
                    imageClassName="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:group-hover:scale-105"
                  />

                  {/* Degradado inferior de fusión hacia #0B1522 */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1522] via-[#0B1522]/40 to-transparent"
                  />

                  {/* Viñeta radial sutil */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_48%,rgba(11,21,34,0.6)_100%)]"
                  />

                  {/* Reflejo diagonal cromado en hover (escritorio) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-full w-2/3 -skew-x-12 bg-gradient-to-r from-transparent via-[#F1D58B]/15 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:group-hover:translate-x-[300%]"
                  />

                  {/* Badges superiores de especificación */}
                  <div className="absolute inset-x-3.5 top-3.5 z-10 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-[#0B1522]/80 px-3 py-1 text-[11px] font-medium tracking-[0.14em] text-[#F1D58B] uppercase backdrop-blur-md">
                      {vehicle.category}
                    </span>
                    <span className="rounded-full border border-[rgba(212,175,55,0.22)] bg-[#101E30]/80 px-2.5 py-1 text-[11px] font-medium text-[#9BA8B7] backdrop-blur-md">
                      {vehicle.yearBadge}
                    </span>
                  </div>
                </button>

                {/* Información siempre visible (cero dependencia de hover en móvil) */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium tracking-[0.12em] text-[#D4AF37] uppercase">
                      <KeyRound className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>{vehicle.keySystem}</span>
                    </div>

                    <h3 className="mt-2 font-serif text-xl font-semibold text-[#F5F2EB]">
                      {vehicle.name}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#9BA8B7]">
                      {vehicle.shortDesc}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[rgba(212,175,55,0.16)] pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedVehicle(vehicle)}
                      className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-[rgba(212,175,55,0.28)] bg-[#0B1522]/70 px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#F1D58B] uppercase transition-colors hover:border-[#F1D58B] hover:bg-[#1B3B4B]/45"
                    >
                      <Eye className="h-4 w-4" strokeWidth={1.5} />
                      <span>Ver detalles</span>
                    </button>

                    <a
                      href={getWhatsAppUrl(
                        `Hola Cerrajería SuLLave.com, quiero cotizar llave para ${vehicle.name} (${vehicle.keySystem}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold tracking-wider text-[#D4AF37] uppercase transition-colors hover:text-[#F1D58B]"
                    >
                      <WhatsAppLogo
                        className="h-4 w-4"
                        tone="gold"
                        animateRing={false}
                      />
                      <span>Cotizar</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal Lightbox Ejecutivo */}
      <AnimatePresence>
        {selectedVehicle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: MICRO_EASE }}
            onClick={() => setSelectedVehicle(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050B12]/80 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-vehicle-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#D4AF37]/30 bg-[#0B1522]/95 shadow-[0_32px_90px_-15px_rgba(0,0,0,0.9)] backdrop-blur-xl"
            >
              {/* Botón cerrar táctil >= 48px */}
              <button
                type="button"
                onClick={() => setSelectedVehicle(null)}
                aria-label="Cerrar vista detallada"
                className="absolute top-3.5 right-3.5 z-20 inline-flex min-h-[48px] min-w-[48px] cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#0B1522]/85 text-[#F5F2EB] backdrop-blur-md transition-colors hover:border-[#F1D58B] hover:text-[#F1D58B]"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>

              {/* Imagen Lightbox */}
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <VehicleImage
                  src={selectedVehicle.imageSrc}
                  alt={selectedVehicle.name}
                  category={selectedVehicle.category}
                  fallbackFileName={selectedVehicle.fileName}
                  animateReveal={false}
                  priority
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1522] via-[#0B1522]/25 to-transparent"
                />
                <div className="absolute bottom-4 left-5 z-10 flex flex-wrap items-center gap-2 sm:left-8">
                  <span className="rounded-full border border-[#D4AF37]/40 bg-[#0B1522]/85 px-3 py-1 text-xs font-medium tracking-[0.16em] text-[#F1D58B] uppercase backdrop-blur-md">
                    {selectedVehicle.category}
                  </span>
                  <span className="rounded-full border border-[rgba(212,175,55,0.25)] bg-[#101E30]/85 px-3 py-1 text-xs text-[#9BA8B7] backdrop-blur-md">
                    {selectedVehicle.yearBadge}
                  </span>
                </div>
              </div>

              {/* Contenido del modal */}
              <div className="p-5 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-medium tracking-[0.18em] text-[#D4AF37] uppercase">
                  <Cpu className="h-4 w-4" strokeWidth={1.5} />
                  <span>{selectedVehicle.keySystem}</span>
                </div>

                <h3
                  id="lightbox-vehicle-title"
                  className="mt-2 font-serif text-2xl font-bold text-[#F5F2EB] sm:text-3xl"
                >
                  {selectedVehicle.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#9BA8B7] sm:text-base">
                  {selectedVehicle.fullDesc}
                </p>

                {/* Especificaciones técnicas */}
                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {selectedVehicle.specs.map((spec) => (
                    <div
                      key={spec}
                      className="flex items-center gap-2 rounded-xl border border-[rgba(212,175,55,0.18)] bg-[#101E30]/70 px-3.5 py-2.5 text-xs text-[#F5F2EB]"
                    >
                      <ShieldCheck
                        className="h-4 w-4 shrink-0 text-[#D4AF37]"
                        strokeWidth={1.5}
                      />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-col gap-3 border-t border-[rgba(212,175,55,0.18)] pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <GoldButton
                    href={getWhatsAppUrl(
                      `Hola Cerrajería SuLLave.com, me interesa programar o duplicar llave para ${selectedVehicle.name} (${selectedVehicle.keySystem}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] w-full justify-center sm:w-auto"
                  >
                    <WhatsAppLogo
                      className="h-5 w-5"
                      tone="dark"
                      animateRing={false}
                    />
                    <span>Consultar por WhatsApp · {DISPLAY_PHONE}</span>
                  </GoldButton>

                  <button
                    type="button"
                    onClick={() => setSelectedVehicle(null)}
                    className="min-h-[48px] w-full cursor-pointer rounded-full border border-[rgba(212,175,55,0.28)] px-6 py-3 text-sm font-medium text-[#9BA8B7] transition-colors hover:border-[#F1D58B] hover:text-[#F5F2EB] sm:w-auto"
                  >
                    Volver a la vitrina
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
