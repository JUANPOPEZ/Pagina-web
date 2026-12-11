---
name: identidad-visual-lujo
description: Sistema de diseño editorial de alto prestigio basado en el logotipo oficial (azul medianoche profundo, dorado antiguo cepillado y azul petróleo). Usar siempre al crear o rediseñar secciones, componentes, tarjetas, botones o layouts de esta página web.
---

# Sistema de Identidad Visual y Diseño UI de Alto Prestigio

Este skill garantiza que cada componente generado transmita **autoridad, seguridad, exclusividad y confianza empresarial**, alineado al 100% con el emblema oficial de la marca (escudo heráldico, llave/candado y laureles dorados).

## 1. Paleta de Colores Oficial (Extraída del Logotipo)
Usa estas variables CSS exactas en `globals.css` o `tailwind.config`:

- **Fondo Principal (Midnight Navy):** `#0B1522`
- **Fondo Secundario / Superficies Elevadas:** `#101E30`
- **Acento Interno del Escudo (Petrol Slate):** `#1B3B4B`
- **Dorado Antiguo Principal (Antique Gold):** `#D4AF37`
- **Dorado Champán (Brillos, bordes activos y hover):** `#F1D58B`
- **Texto Principal (Marfil Cálido):** `#F5F2EB`
- **Texto Secundario (Gris Azulado Plata):** `#9BA8B7`
- **Bordes Sutiles:** `rgba(212, 175, 55, 0.22)`

## 2. Tipografía Editorial + Moderna
- **Títulos (H1, H2, H3):** Fuente serif elegante de alto contraste (`Playfair Display` o `Cormorant Garamond`, peso 600–700, `letter-spacing: -0.02em`).
- **Cuerpo de texto y UI:** Fuente sans-serif geométrica ultra limpia (`Plus Jakarta Sans` o `Inter`, peso 400–500, `line-height: 1.65`).
- **Etiquetas / Badges superiores:** Mayúsculas con espaciado amplio (`uppercase tracking-[0.2em] text-xs text-[#D4AF37]`).

## 3. Texturas y Acabados de Superficie
- **Textura de Papel Fino (Grain Overlay):** Aplicar una capa SVG/CSS de ruido muy sutil (`opacity: 0.03`) sobre el fondo oscuro para replicar el acabado táctil del logotipo.
- **Tarjetas Glassmorphism Ejecutivo:** Fondo `rgba(16, 30, 48, 0.72)`, `backdrop-filter: blur(14px)`, borde de `1px solid rgba(212, 175, 55, 0.2)`, esquinas `rounded-2xl`.
- **Botón Principal (CTA):** Fondo degradado dorado metálico (`linear-gradient(135deg, #D4AF37 0%, #F1D58B 50%, #C59B27 100%)`), texto oscuro `#0B1522` en negrita (`font-semibold`), sombra difusa dorada al hacer hover.

## 4. Arquitectura de Página que Genera Confianza Inmediata
Toda landing page debe seguir esta estructura narrativa:
1. **Navbar Flotante:** Logo a la izquierda, 4 enlaces limpios al centro, botón CTA dorado a la derecha. Al hacer scroll se vuelve translúcido con borde inferior dorado sutil.
2. **Hero Section de Impacto:** Badge de autoridad arriba, título editorial potente, subtítulo claro orientado a resultados, dos botones (Primario dorado + Secundario con borde sutil) y presentación protagonista del escudo/marca con halo radial azul petróleo (`#1B3B4B`).
3. **Barra de Respaldo y Métricas:** 3 o 4 indicadores clave separados por líneas verticales doradas finas.
4. **Servicios en Bento Grid Asimétrico:** Tarjetas con iconografía lineal dorada (`Lucide React` con `strokeWidth={1.5}`), títulos claros y micro-descripciones sin saturar de texto.
5. **Metodología / Garantía de Confianza (3 Pasos):** Línea conectora animada que explica cómo trabaja el negocio con total transparencia.
6. **Testimonios / Casos de Éxito:** Tarjetas sobrias con citas reales, cargo y empresa.
7. **Sección Final de Cierre (CTA) + Footer Ejecutivo:** Formulario limpio o botón directo de contacto y pie de página minimalista.

## 5. Prohibiciones Estrictas
- **NUNCA** usar colores neón, fondos blanco puro `#FFFFFF` brillantes ni degradados arcoíris genéricos.
- **NUNCA** saturar las tarjetas con párrafos largos; máximo 2–3 líneas por tarjeta.
- **NUNCA** usar iconos infantiles o de relleno grueso; usar únicamente iconos finos (`strokeWidth={1.5}`).
