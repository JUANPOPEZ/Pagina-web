---
name: galeria-automotriz-motion
description: Dirección de arte fotográfico, integración visual y animaciones cinematográficas especializadas para imágenes de carros y motocicletas actuales. Usar siempre que se agreguen, muestren, filtren o animen fotografías de vehículos en el Hero, catálogos, vitrinas o banners.
---

# Dirección de Arte y Animaciones para Imágenes de Carros y Motos Actuales

Este skill regula cómo deben presentarse, integrarse y animarse las fotografías de **automóviles y motocicletas modernos** (sedanes ejecutivos, SUVs de gama alta, deportivos actuales, motos naked, touring y superbikes) para que luzcan como una campaña oficial de marca premium.

## 1. Integración Visual con la Identidad de Marca (`#0B1522` + `#D4AF37`)
- **Fusión Atmosférica (Seamless Blending):** Ninguna fotografía de carro o moto debe verse como un recuadro pegado sin integración. Aplicar siempre:
  - Degradado inferior de fusión hacia el fondo de la página: `bg-gradient-to-t from-[#0B1522] via-[#0B1522]/40 to-transparent`.
  - Viñeta radial sutil y un halo ambiental azul petróleo (`#1B3B4B`) detrás del vehículo en el Hero.
  - Borde fino dorado en contenedores de tarjeta: `border border-[#D4AF37]/20 hover:border-[#D4AF37]/55 transition-colors duration-500`.
- **Tratamiento Fotográfico Consistente:**
  - Usar fotografías de estudio oscuro, atardecer urbano o carretera nocturna con luces LED nítidas y reflejos metálicos limpios.
  - Proporciones estandarizadas para evitar saltos de diseño (CLS = 0):
    - **Carros (Hero / Destacados):** `aspect-[16/10]` o `aspect-[16/9]` con `object-cover object-center`.
    - **Motos (Tarjetas / Vitrina):** `aspect-[4/3]` o `aspect-[16/10]` con `object-cover object-center`.

## 2. Catálogo de Animaciones Cinematográficas para Vehículos

### A. Revelado Cinematográfico con Cortina (`Clip-Path Curtain Reveal`)
Toda imagen principal de carro o moto al entrar en pantalla debe revelarse con apertura de cortina suave y desaceleración óptica:
```tsx
<motion.div
  initial={{ clipPath: "inset(12% 0% 12% 0%)", opacity: 0 }}
  whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
  viewport={{ once: true, amount: 0.25 }}
  transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
  className="relative overflow-hidden rounded-2xl"
>
  <motion.img
    initial={{ scale: 1.12 }}
    whileInView={{ scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
    className="w-full h-full object-cover"
  />
</motion.div>
```

### B. Efecto Óptico de Showroom en Tarjetas (`Ken Burns Hover + Ficha Técnica`)
En las tarjetas de galería de carros y motos:
- **En escritorio (`hover`):** La foto hace un zoom óptico lento (`group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]`) y se ilumina suavemente el borde dorado.
- **Brillo de Faros / Cromado:** Un reflejo diagonal sutil (`bg-gradient-to-r from-transparent via-[#F1D58B]/15 to-transparent`) cruza la tarjeta al pasar el cursor.
- **Superposición de Especificaciones:** Badge superior dorado (`2025 / 2026`, categoría `Automóvil` o `Motocicleta`) y título editorial limpio abajo con micro-datos clave.

### C. Selector Fluido Carros vs. Motos (`layoutId` Tabs)
Cuando exista una vitrina o galería con categorías (`Todos`, `Automóviles`, `Motocicletas`):
- Usar pestañas con indicador deslizante compartido de Framer Motion (`layoutId="activeVehicleFilter"`).
- Al cambiar de filtro, animar las tarjetas con `<AnimatePresence mode="popLayout">` y transiciones suaves (`opacity` + `scale: 0.96 -> 1`) en `0.45s`.

### D. Parallax Panorámico de Carretera (`useScroll` + `useTransform`)
Para banners horizontales de vehículos (ej. sección de respaldo, seguridad o cobertura):
- Usar `useScroll` y `useTransform(scrollYProgress, [0, 1], ["-6%", "6%"])` en escritorio (`md:`) para dar sensación de avance y profundidad sin marear al usuario.

### E. Vista Detallada (Lightbox Modal)
Al hacer clic en cualquier carro o moto, abrir un modal elegante (`backdrop-blur-xl bg-[#0B1522]/90 border border-[#D4AF37]/30`) con la imagen en alta resolución, descripción comercial y botón directo de consulta.

## 3. Gestión de Recursos de Imagen (Next.js)
- Guardar imágenes locales en `public/images/vehiculos/` (ej. `carro-ejecutivo.webp`, `suv-lujo.webp`, `moto-sport.webp`, `moto-touring.webp`).
- Si aún no existen archivos locales en `public/images/vehiculos/`, crear un componente `<VehicleImage />` con respaldo inteligente (fallback elegante en degradado `#101E30` -> `#1B3B4B` con silueta/icono dorado y etiqueta descriptiva) y dejar documentado exactamente qué nombre de archivo reemplazar en `public/images/vehiculos/` sin romper la compilación.
