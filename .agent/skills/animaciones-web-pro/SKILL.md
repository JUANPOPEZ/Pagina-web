---
name: animaciones-web-pro
description: Ingeniería de animaciones web fluidas a 60fps estilo Apple, Stripe y Linear usando Framer Motion y CSS moderno. Usar siempre que se construyan transiciones, entradas al hacer scroll, efectos hover, barras de navegación o micro-interacciones.
---

# Estándar de Animaciones Web Profesionales (Motion Design)

Este skill define la coreografía de movimiento del sitio web para que se sienta **fluido, preciso, caro y agradable**, evitando por completo efectos baratos o mareantes.

## 1. Stack Técnico de Animación
- Usar **Framer Motion** (`framer-motion`) para componentes React/Next.js.
- Usar **Lenis** (`lenis`) si el proyecto requiere scroll inercial ultra suave.
- Animar **únicamente** propiedades aceleradas por GPU (`transform`, `opacity`, `clip-path`). Nunca animar `width`, `height`, `top` o `margin`.

## 2. Curvas de Aceleración (Easing) Obligatorias
- **Curva Principal (Entrada de lujo / desaceleración sedosa):** `ease: [0.16, 1, 0.3, 1]`
- **Curva Micro-interacción (Botones / tarjetas):** `ease: [0.22, 1, 0.36, 1]`
- **PROHIBIDO:** Usar `type: "spring"` con rebote exagerado (`bounce > 0.1`), `animate-bounce`, `animate-pulse` genérico o rotaciones infinitas rápidas.

## 3. Catálogo de Animaciones Requeridas

### A. Entrada Escalada en el Hero (Staggered Reveal)
Los elementos del Hero deben aparecer en cascada elegante al cargar la página (`delayChildren: 0.1`, `staggerChildren: 0.12`):
- Cada bloque sube `24px` (`y: 24 -> 0`) mientras pasa de `opacity: 0 -> 1` en `0.75s` con `ease: [0.16, 1, 0.3, 1]`.
- El escudo/logotipo entra con un ligero cambio de escala (`scale: 0.94 -> 1`) y un resplandor ambiental muy lento y sutil (`opacity` entre `0.35` y `0.55` en un ciclo de `6s`).

### B. Aparición al Hacer Scroll (Viewport Reveal)
Todas las secciones inferiores usan `whileInView`:
```tsx
initial={{ opacity: 0, y: 28 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true, amount: 0.2 }}
transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
```
*(Nota: `once: true` es obligatorio para que los elementos no desaparezcan y reaparezcan molestamente al subir y bajar).*

### C. Tarjetas Bento con Efecto Spotlight (Seguimiento de Cursor)
Las tarjetas de servicios deben rastrear la posición `(x, y)` del cursor con `onMouseMove` para proyectar un halo radial dorado tenue (`radial-gradient(350px circle at ${x}px ${y}px, rgba(212, 175, 55, 0.12), transparent 80%)`) sobre el borde y el fondo de la tarjeta.

### D. Botón Dorado con Destello Metálico (Shimmer Hover)
Al pasar el cursor sobre el botón principal:
- Elevación sutil: `whileHover={{ y: -2 }}` y `whileTap={{ scale: 0.98 }}`.
- Un haz de luz diagonal (`linear-gradient(120deg, transparent, rgba(255,255,255,0.45), transparent)`) cruza el botón de izquierda a derecha en `0.65s`.

### E. Contadores Numéricos Animados
En la barra de métricas/confianza, los números (ej. `+500`, `99.9%`, `15 años`) deben animarse progresivamente desde `0` hasta su valor final cuando entran en pantalla (`useInView`).

### F. Accesibilidad (`prefers-reduced-motion`)
Envolver la aplicación en `<MotionConfig reducedMotion="user">` de Framer Motion para respetar automáticamente la configuración de accesibilidad del sistema operativo del visitante.
