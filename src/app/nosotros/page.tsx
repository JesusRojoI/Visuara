"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Lightbulb, TrendingUp, Zap, PiggyBank } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { ContactSection } from "@/components/contact-section";

export default function NosotrosPage() {
  const { t, lang } = useLanguage();

  return (
    <main className="overflow-hidden">
      {/* ========== HERO SECTION ========== */}
      <section className="relative overflow-hidden bg-[#f8f7f1] py-20 lg:py-28">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[32rem] w-[32rem] rounded-full border border-[#3b8d79]/10" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[29rem] w-[29rem] rounded-full border border-[#e58f61]/15" aria-hidden="true" />

        <div className="relative mx-auto max-w-[1180px] px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Texto */}
            <div className="space-y-6">
              <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.22em] text-[#398574]">
                <span className="h-px w-8 bg-[#e58f61]" />
                {t.nosotros?.badge || "Sobre nosotros"}
              </p>

              <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight text-slate-800 sm:text-5xl lg:text-6xl">
                {t.nosotros?.title || "Somos"}{" "}
                <span className="text-[#327d6c]">Visuara</span>
              </h1>

              <p className="text-xl font-semibold text-slate-700 sm:text-2xl">
                {t.nosotros?.subtitle || "Expertos en email marketing con más de 10 años impulsando negocios como el tuyo."}
              </p>

              <p className="text-base text-slate-600 leading-relaxed sm:text-lg">
                {t.nosotros?.description || "En Visuara nos apasiona ayudar a las empresas a crecer a través de estrategias de email marketing efectivas. Nuestro equipo de especialistas combina creatividad, tecnología y análisis de datos para crear campañas que generan resultados reales."}
              </p>
            </div>

            {/* Imagen */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-lg">
                <Image
                  src="/illustrations/hero-campaign.svg"
                  alt={lang === "en" ? "Original Visuara email campaign illustration" : "Ilustración original de una campaña de email de Visuara"}
                  width={720}
                  height={590}
                  className="h-auto w-full"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== MARCANDO LA DIFERENCIA ========== */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-[1180px] px-6">
          <div className="mb-16">
            <h2 className="font-heading text-3xl font-bold text-slate-800 sm:text-4xl">
              {t.nosotros?.difference_title || "Marcando la diferencia en"}{" "}
              <span className="bg-linear-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
                {t.nosotros?.difference_highlight || "cada campaña"}
              </span>
            </h2>
          </div>

          <div className="grid gap-12 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <p className="text-base text-slate-600 leading-relaxed sm:text-lg">
                {t.nosotros?.difference_text || "Confía en nuestra experiencia para servicios de excepcional calidad. Nuestro equipo especializado ha perfeccionado soluciones efectivas que garantizan resultados precisos y atentos para cada cliente."}
              </p>
            </div>

            <div className="lg:col-span-3 grid gap-6 sm:grid-cols-2">
              <div className="border-t border-[#c6d3cc] py-6">
                <div className="mb-4 flex h-10 w-10 items-center justify-start text-[#e58f61]">
                  <Award className="h-7 w-7" />
                </div>
                <h3 className="font-heading text-xl font-bold text-slate-800">
                  {t.nosotros?.card_1_title || "Compañía galardonada"}
                </h3>
                <p className="mt-3 text-slate-600 leading-relaxed">
                  {t.nosotros?.card_1_desc || "Reconocidos en la industria por nuestra excelencia y compromiso, asegurando siempre los más altos estándares de calidad."}
                </p>
              </div>

              <div className="border-t border-[#c6d3cc] py-6">
                <div className="mb-4 flex h-10 w-10 items-center justify-start text-[#398574]">
                  <Lightbulb className="h-7 w-7" />
                </div>
                <h3 className="font-heading text-xl font-bold text-slate-800">
                  {t.nosotros?.card_2_title || "La mejor solución de marketing"}
                </h3>
                <p className="mt-3 text-slate-600 leading-relaxed">
                  {t.nosotros?.card_2_desc || "Ofrecemos estrategias innovadoras y efectivas, diseñadas para maximizar el rendimiento y el alcance de tus campañas de marketing."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== DESBLOQUEA EL POTENCIAL ========== */}
      <section className="bg-[#173f3c] py-24">
        <div className="mx-auto max-w-[1180px] px-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-4">
              <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
                {t.nosotros?.unlock_title || "Desbloquea el potencial completo de"}{" "}
                <span className="bg-linear-to-r from-teal-300 to-amber-300 bg-clip-text text-transparent">
                  {t.nosotros?.unlock_highlight || "tu audiencia"}
                </span>
              </h2>
              <p className="text-base text-white/70 leading-relaxed sm:text-lg">
                {t.nosotros?.unlock_description || "Aprovecha al máximo las oportunidades de negocio aprovechando cada interacción. Con nuestro enfoque innovador en marketing por correo electrónico, convertimos cada mensaje en una posibilidad de conversión."}
              </p>
            </div>

            <Link
              href="/servicios"
              className="group inline-flex shrink-0 items-center gap-2 border border-white/30 px-6 py-3.5 font-heading font-semibold text-white transition-colors hover:border-[#b9f0d3] hover:text-[#b9f0d3]"
            >
              {t.nosotros?.cta_button || "Conoce más"}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="my-14 h-px bg-linear-to-r from-transparent via-white/20 to-transparent" />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-4">
              <div className="flex h-12 w-12 items-center justify-start text-[#b9f0d3]">
                <TrendingUp className="h-6 w-6 text-white/80" strokeWidth={1.5} />
              </div>
              <h3 className="font-heading text-lg font-bold text-white">
                {t.nosotros?.feature_1_title || "Impulsa tus ganancias"}
              </h3>
              <p className="text-sm text-white/60 leading-relaxed">
                {t.nosotros?.feature_1_desc || "Optimiza el rendimiento financiero de cada campaña con estrategias efectivas y orientadas a resultados."}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex h-12 w-12 items-center justify-start text-[#b9f0d3]">
                <Zap className="h-6 w-6 text-white/80" strokeWidth={1.5} />
              </div>
              <h3 className="font-heading text-lg font-bold text-white">
                {t.nosotros?.feature_2_title || "Descubre el poder del email marketing"}
              </h3>
              <p className="text-sm text-white/60 leading-relaxed">
                {t.nosotros?.feature_2_desc || "Utiliza nuestra experiencia para captar la atención de tu público y mantener su interés."}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex h-12 w-12 items-center justify-start text-[#b9f0d3]">
                <PiggyBank className="h-6 w-6 text-white/80" strokeWidth={1.5} />
              </div>
              <h3 className="font-heading text-lg font-bold text-white">
                {t.nosotros?.feature_3_title || "Obtén más por menos"}
              </h3>
              <p className="text-sm text-white/60 leading-relaxed">
                {t.nosotros?.feature_3_desc || "Maximiza el retorno de inversión con campañas que destacan por su eficiencia y coste efectivo."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== HERRAMIENTA ESENCIAL ========== */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-[1180px] px-6">
          <div className="grid items-center gap-12 lg:grid-cols-5">
            <div className="lg:col-span-2 flex justify-center lg:justify-start">
              <div className="relative w-full max-w-md">
                <Image
                  src="/illustrations/campaign-insights.svg"
                  alt={lang === "en" ? "Original Visuara campaign insights illustration" : "Ilustración original de análisis de campañas de Visuara"}
                  width={560}
                  height={440}
                  className="h-auto w-full"
                />
              </div>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <h2 className="font-heading text-3xl font-bold text-slate-800 sm:text-4xl">
                {t.nosotros?.tool_title || "La herramienta esencial para el"}{" "}
                <span className="bg-linear-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
                  {t.nosotros?.tool_highlight || "éxito de tu negocio"}
                </span>
              </h2>
              <p className="text-base text-slate-600 leading-relaxed sm:text-lg">
                {t.nosotros?.tool_description || "Te proporcionaremos informes detallados sobre el rendimiento de tus campañas de correo electrónico. Puedes ver cuántos correos electrónicos se abren, se hacen clic y se convierten. Esta información nos ayuda a medir el éxito de tus campañas y a realizar los cambios necesarios para mejorar los resultados."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== FORMULARIO DE CONTACTO ========== */}
      <ContactSection />
    </main>
  );
}