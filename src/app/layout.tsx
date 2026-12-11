import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B1522",
};

export const metadata: Metadata = {
  title:
    "Cerrajería SuLLave.com | Programación de Llaves de Carros, Motos y Cerrajería",
  description:
    "Especialistas en programación de llaves con chip para carros y motos, duplicado de todas las marcas, cerrajería residencial y servicio a domicilio. Atención inmediata al 321 380 6861.",
  icons: {
    icon: "/Logotipo.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${playfair.variable} ${jakarta.variable} overflow-x-hidden`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen max-w-full overflow-x-hidden bg-[#0B1522] text-[#F5F2EB] antialiased selection:bg-[#D4AF37]/30"
      >
        <MotionProvider>
          <div className="grain-overlay" aria-hidden="true" />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
