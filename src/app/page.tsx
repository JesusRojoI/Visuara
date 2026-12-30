import { HeroSection } from "@/components/hero-section";
import { ConnectionSection } from "@/components/connection-section";
import { GrowthSection } from "@/components/growth-section";
import { TransformSection } from "@/components/transform-section";
import { AutomationSection } from "@/components/automation-section";
import { AdvancedToolsSection } from "@/components/advanced-tools-section";
import { ContactSection } from "@/components/contact-section";

export default function Home() {
  return (
    <main className="overflow-hidden">
      {/* ========== HERO SECTION ========== */}
      <HeroSection />

      {/* ========== CONEXIÓN DIRECTA SECTION ========== */}
      <ConnectionSection />

      {/* ========== POTENCIA EL CRECIMIENTO SECTION ========== */}
      <GrowthSection />

      {/* ========== TRANSFORMA TU TIENDA SECTION ========== */}
      <TransformSection />

      {/* ========== AUTOMATIZACIÓN SECTION ========== */}
      <AutomationSection />

      {/* ========== HERRAMIENTAS AVANZADAS SECTION ========== */}
      <AdvancedToolsSection />

      {/* ========== CONTACTO SECTION ========== */}
      <ContactSection />
    </main>
  );
}