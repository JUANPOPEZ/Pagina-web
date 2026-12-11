---
name: diseno-responsive-movil
description: Arquitectura Mobile-First estricta y optimización táctil para celulares (360px a 430px) y tablets. Usar siempre en cada sección, barra de navegación, cuadrícula de imágenes, tipografía y animación para garantizar adaptación perfecta en dispositivos móviles.
---

# Estándar de Adaptación Perfecta a Celular (Mobile-First)

Este skill asegura que la experiencia en teléfono móvil sea tan impecable, rápida y prestigiosa como en una pantalla de escritorio de 27 pulgadas.

## 1. Reglas Estructurales Anti-Rotura en Celular
- **Cero Scroll Horizontal:** Aplicar `overflow-x-hidden` en `html` y `body`, y usar `max-w-full` en contenedores de imágenes y secciones.
- **Contenedor Base Estándar:** `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`.
- **Tipografía Fluida (`clamp`):**
  - **H1 Hero:** `text-[clamp(2.15rem,7vw,4.25rem)] leading-[1.1]`
  - **H2 Secciones:** `text-[clamp(1.75rem,5vw,3rem)] leading-[1.15]`
  - **Subtítulos:** `text-base sm:text-lg leading-relaxed`

## 2. Navegación Móvil Ejecutiva
- **Desktop (`md:flex`):** Enlaces horizontales limpios + botón CTA dorado.
- **Celular (`< 768px`):**
  - Mostrar logotipo compacto a la izquierda y botón de menú táctil (`min-w-[44px] min-h-[44px]`) a la derecha.
  - Al abrir, desplegar un panel animado (`AnimatePresence`) con fondo `bg-[#0B1522]/98 backdrop-blur-2xl`, enlaces espaciados verticalmente (`py-3.5 text-lg border-b border-[#D4AF37]/15`) y botón CTA dorado de ancho completo (`w-full py-4`) al final.

## 3. Adaptación de Imágenes de Carros y Motos en Celular
- **Cuadrículas Adaptables:**
  - En celular (`< 640px`): `grid-cols-1 gap-5` (cada carro o moto luce grande, nítido y protagonista sin verse apretado).
  - En tablet (`sm:grid-cols-2 gap-6`).
  - En escritorio (`lg:grid-cols-3 gap-8`).
- **Regla Táctil (Sin Dependencia de Hover):**
  - En dispositivos móviles no existe el puntero del mouse. Toda información esencial de una tarjeta de carro o moto (modelo/categoría, descripción breve y botón/enlace "Ver detalles") **debe estar visible por defecto** en móvil, reservando los efectos extra para `md:group-hover:...`.
- **Relación de Aspecto en Móvil:** Usar `aspect-[16/10]` para evitar que las fotos de carros y motos ocupen toda la altura de la pantalla del teléfono y obliguen a hacer demasiado scroll.

## 4. Optimización de Animaciones en Celular
- **Desactivar Parallax Pesado en Móvil:** En `< 768px`, mantener `y: 0` en contenedores parallax para evitar tirones de scroll táctil en Safari iOS y Chrome Android.
- **Zonas Táctiles (Thumb Zone):** Todo botón, filtro (`Todos / Carros / Motos`) o input de formulario debe tener una altura mínima de `44px–48px` (`min-h-[48px]`) y `text-base` (`16px`) en inputs para evitar el zoom automático molesto de iOS Safari al escribir.
