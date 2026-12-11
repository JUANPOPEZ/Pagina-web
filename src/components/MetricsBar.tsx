"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { LUXURY_EASE } from "@/lib/constants";

interface MetricItem {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
  sublabel: string;
}

const METRICS: MetricItem[] = [
  {
    value: 4500,
    prefix: "+",
    label: "Llaves programadas",
    sublabel: "Carros, motos y llaves con chip",
  },
  {
    value: 99.8,
    suffix: "%",
    decimals: 1,
    label: "Precisión sin daños",
    sublabel: "Equipos de diagnóstico certificados",
  },
  {
    value: 12,
    prefix: "+",
    suffix: " años",
    label: "Experiencia comprobada",
    sublabel: "Respaldo automotriz y residencial",
  },
  {
    value: 24,
    suffix: "/7",
    label: "Servicio a domicilio",
    sublabel: "Atención directa al 321 380 6861",
  },
];

function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(
    decimals > 0 ? (0).toFixed(decimals) : "0"
  );

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(0, value, {
      duration: 1.6,
      ease: LUXURY_EASE,
      onUpdate(latest) {
        if (decimals > 0) {
          setDisplay(latest.toFixed(decimals));
        } else {
          setDisplay(Math.round(latest).toLocaleString("es-CO"));
        }
      },
    });

    return () => controls.stop();
  }, [isInView, value, decimals]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

export function MetricsBar() {
  return (
    <section
      aria-label="Métricas de respaldo"
      className="relative border-y border-[rgba(212,175,55,0.22)] bg-[#101E30]/55 backdrop-blur-md"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
          className="grid grid-cols-1 divide-y divide-[rgba(212,175,55,0.16)] sm:grid-cols-2 sm:gap-8 sm:divide-y-0 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[rgba(212,175,55,0.22)]"
        >
          {METRICS.map((metric) => (
            <div
              key={metric.label}
              className="flex flex-col items-start py-5 first:pt-0 last:pb-0 sm:py-0 lg:px-8 first:lg:pl-0 last:lg:pr-0"
            >
              <div className="font-serif text-3xl font-bold tracking-tight text-[#F1D58B] sm:text-4xl">
                <AnimatedCounter
                  value={metric.value}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                  decimals={metric.decimals}
                />
              </div>
              <p className="mt-2 text-sm font-semibold text-[#F5F2EB]">
                {metric.label}
              </p>
              <p className="mt-0.5 text-xs text-[#9BA8B7]">{metric.sublabel}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
