import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { MetricsBar } from "@/components/MetricsBar";
import { ServicesBento } from "@/components/ServicesBento";
import { VehicleShowcase } from "@/components/VehicleShowcase";
import { Methodology } from "@/components/Methodology";
import { Testimonials } from "@/components/Testimonials";
import { ContactFooter } from "@/components/ContactFooter";
import { FloatingWhatsAppButton } from "@/components/WhatsAppLogo";

export default function HomePage() {
  return (
    <div className="relative min-h-screen max-w-full overflow-x-hidden bg-[#0B1522] text-[#F5F2EB]">
      <Navbar />
      <main className="max-w-full overflow-x-hidden">
        <Hero />
        <MetricsBar />
        <ServicesBento />
        <VehicleShowcase />
        <Methodology />
        <Testimonials />
      </main>
      <ContactFooter />
      <FloatingWhatsAppButton />
    </div>
  );
}
