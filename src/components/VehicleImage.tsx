"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CarFront, Bike } from "lucide-react";
import { LUXURY_EASE } from "@/lib/constants";

interface VehicleImageProps {
  src: string;
  alt: string;
  category: "Automóvil" | "Motocicleta";
  fallbackFileName: string;
  className?: string;
  imageClassName?: string;
  animateReveal?: boolean;
  priority?: boolean;
}

export function VehicleImage({
  src,
  alt,
  category,
  fallbackFileName,
  className = "",
  imageClassName = "",
  animateReveal = true,
  priority = false,
}: VehicleImageProps) {
  const [hasError, setHasError] = useState(false);

  const Icon = category === "Automóvil" ? CarFront : Bike;

  if (hasError) {
    return (
      <div
        className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden border border-[#D4AF37]/30 bg-gradient-to-br from-[#101E30] via-[#15293D] to-[#1B3B4B] p-6 text-center ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.12),transparent_70%)]"
        />
        <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4AF37]/35 bg-[#0B1522]/75 text-[#D4AF37]">
          <Icon className="h-7 w-7" strokeWidth={1.5} />
        </div>
        <span className="relative z-10 mt-3 text-[11px] font-medium tracking-[0.2em] text-[#D4AF37] uppercase">
          {category}
        </span>
        <p className="relative z-10 mt-1 text-xs text-[#9BA8B7]">
          Imagen pendiente: <code className="text-[#F1D58B]">{fallbackFileName}</code>
        </p>
      </div>
    );
  }

  if (!animateReveal) {
    return (
      <div className={`relative h-full w-full overflow-hidden ${className}`}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 768px"
          onError={() => setHasError(true)}
          className={`object-cover object-center ${imageClassName}`}
        />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ clipPath: "inset(12% 0% 12% 0%)", opacity: 0 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.95, ease: LUXURY_EASE }}
      className={`relative h-full w-full overflow-hidden ${className}`}
    >
      <motion.div
        initial={{ scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.25, ease: LUXURY_EASE }}
        className="relative h-full w-full"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          onError={() => setHasError(true)}
          className={`object-cover object-center ${imageClassName}`}
        />
      </motion.div>
    </motion.div>
  );
}
