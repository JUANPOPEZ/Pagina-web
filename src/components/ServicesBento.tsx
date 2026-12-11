"use client";

import { useState, MouseEvent } from "react";
import { motion } from "framer-motion";
import { CarFront, Cpu, Home, MapPin, ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { getWhatsAppUrl, LUXURY_EASE, MICRO_EASE } from "@/lib/constants";

interface ServiceItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  spanClass: string;
  icon: LucideIcon;
  whatsappText: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: "programacion",
    badge: "Especialidad Automotriz",
    title: "Programación de llaves de carros y motos",
    description:
      "Codificación de llaves inteligentes, controles y transponders con equipos digitales certificados para vehículos y motocicletas.",
    spanClass: "lg:col-span-7",
    icon: CarFront,
    whatsappText:
      "Hola Cerrajería SuLLave.com, necesito cotizar programación de llave para mi carro o moto.",
  },
  {
    id: "duplicado-chip",
    badge: "Multimarca Certificado",
    title: "Duplicado de llaves con chip integrado de todas las marcas",
    description:
      "Copias exactas y clonación de chips de seguridad con corte de alta precisión para todas las líneas nacionales e importadas.",
    spanClass: "lg:col-span-5",
    icon: Cpu,
    whatsappText:
      "Hola Cerrajería SuLLave.com, quiero cotizar un duplicado de llave con chip integrado.",
  },
  {
    id: "cerrajeria-casas",
    badge: "Seguridad Residencial",
    title: "Cerrajería convencional de casas",
    description:
      "Apertura limpia sin daños, cambio de guardas e instalación de cerraduras residenciales para proteger su hogar.",
    spanClass: "lg:col-span-5",
    icon: Home,
    whatsappText:
      "Hola Cerrajería SuLLave.com, necesito un servicio de cerrajería residencial para mi casa.",
  },
  {
    id: "domicilios",
    badge: "Cobertura Móvil Inmediata",
    title: "Domicilios",
    description:
      "Unidad móvil equipada directo hasta su ubicación para resolver pérdidas totales, aperturas y programación en sitio.",
    spanClass: "lg:col-span-7",
    icon: MapPin,
    whatsappText:
      "Hola Cerrajería SuLLave.com, solicito un servicio a domicilio de urgencia.",
  },
];

function SpotlightCard({
  service,
  index,
}: {
  service: ServiceItem;
  index: number;
}) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const Icon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.7,
        delay: index * 0.08,
        ease: LUXURY_EASE,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`glass-card group relative flex flex-col justify-between overflow-hidden rounded-2xl p-7 transition-colors duration-300 hover:border-[rgba(241,213,139,0.45)] sm:p-8 ${service.spanClass}`}
    >
      {/* Efecto Spotlight siguiendo el cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(350px circle at ${coords.x}px ${coords.y}px, rgba(212, 175, 55, 0.12), transparent 80%)`,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[rgba(212,175,55,0.28)] bg-[#1B3B4B]/45 text-[#D4AF37] transition-colors duration-300 group-hover:border-[#F1D58B]/60 group-hover:text-[#F1D58B]">
            <Icon className="h-6 w-6" strokeWidth={1.5} />
          </div>
          <span className="text-[11px] font-medium tracking-[0.2em] text-[#D4AF37] uppercase">
            {service.badge}
          </span>
        </div>

        <h3 className="mt-6 font-serif text-xl font-semibold text-[#F5F2EB] sm:text-2xl">
          {service.title}
        </h3>

        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#9BA8B7] sm:text-[15px]">
          {service.description}
        </p>
      </div>

      <div className="relative z-10 mt-6 flex items-center justify-between border-t border-[rgba(212,175,55,0.14)] pt-4">
        <span className="text-xs tracking-wider text-[#9BA8B7]">
          Garantía SuLLave.com
        </span>
        <motion.a
          href={getWhatsAppUrl(service.whatsappText)}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ x: 2 }}
          transition={{ duration: 0.2, ease: MICRO_EASE }}
          className="inline-flex min-h-[48px] items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#D4AF37] uppercase transition-colors hover:text-[#F1D58B]"
        >
          <span>Solicitar ahora</span>
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
        </motion.a>
      </div>
    </motion.div>
  );
}

export function ServicesBento() {
  return (
    <section id="servicios" className="relative max-w-full overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
          className="max-w-2xl"
        >
          <span className="text-xs font-medium tracking-[0.2em] text-[#D4AF37] uppercase">
            Portafolio Especializado
          </span>
          <h2 className="mt-3 font-serif text-[clamp(1.75rem,5vw,3rem)] leading-[1.15] font-bold text-[#F5F2EB]">
            Soluciones diseñadas para responder con exactitud.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#9BA8B7] sm:text-lg">
            Tecnología electrónica de última generación combinada con cerrajería
            tradicional impecable, siempre respaldada por garantía escrita.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {SERVICES.map((service, index) => (
            <SpotlightCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
