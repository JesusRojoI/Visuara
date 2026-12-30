"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function HeroSection() {
  const { t, lang } = useLanguage();

  return (
    <section className="visuara-hero relative isolate overflow-hidden bg-[#f8f7f1] text-[#173f3c]">
      <div className="hero-grain pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-28 -top-28 h-[34rem] w-[34rem] rounded-full border border-[#3b8d79]/10" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-12 -top-12 h-[25rem] w-[25rem] rounded-full border border-[#3b8d79]/10" aria-hidden="true" />

      <div className="relative mx-auto grid min-h-[625px] max-w-[1240px] items-center gap-5 px-6 pb-16 pt-14 lg:grid-cols-[.96fr_1.04fr] lg:gap-2 lg:pb-20 lg:pt-16">
        <div className="relative z-10 max-w-[590px] py-8 lg:py-14">
          <p className="mb-7 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.23em] text-[#398574]">
            <span className="h-px w-8 bg-[#e58f61]" />
            {t.hero.badge}
          </p>

          <h1 className="max-w-[620px] font-heading text-[2.65rem] font-semibold leading-[1.08] tracking-[-.045em] text-[#173f3c] sm:text-6xl lg:text-[4.35rem]">
            {t.hero.title}{" "}
            <span className="relative inline-block text-[#327d6c]">
              {t.hero.title_highlight}
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 280 13" aria-hidden="true">
                <path d="M3 9C66 3 168 3 277 8" stroke="#E9A273" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>{" "}
            {t.hero.title_end}
          </h1>
          <p className="mt-7 max-w-[480px] text-[17px] leading-[1.8] text-[#526663] sm:text-lg">
            {t.hero.subtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link
              href="/servicios"
              className="group inline-flex items-center gap-3 bg-[#174d49] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#287664]"
            >
              {t.hero.cta_services}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/#contacto"
              className="group inline-flex items-center gap-2 border-b border-[#174d49]/35 pb-1 text-sm font-semibold text-[#174d49] transition-colors hover:border-[#e58f61] hover:text-[#327d6c]"
            >
              {t.hero.cta_contact}
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#173f3c]/15 pt-5 text-[11px] font-semibold uppercase tracking-[.15em] text-[#6b7d78]">
            <span>{lang === "en" ? "Email strategy" : "Estrategia de email"}</span>
            <span>{lang === "en" ? "Customer loyalty" : "Fidelización"}</span>
            <span>{lang === "en" ? "E-commerce" : "Comercio digital"}</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[650px] lg:-mr-8">
          <div className="pointer-events-none absolute left-[14%] top-[7%] h-28 w-28 rounded-full bg-[#f1aa7e]/20 blur-2xl" aria-hidden="true" />
          <Image
            src="/illustrations/hero-campaign.svg"
            alt={lang === "en" ? "Original Visuara illustration: an email carrying a campaign" : "Ilustración original de Visuara: un correo que lleva una campaña"}
            width={720}
            height={590}
            priority
            className="relative h-auto w-full"
          />
          <p className="absolute bottom-[6%] right-[7%] max-w-40 text-right text-[10px] font-semibold uppercase leading-relaxed tracking-[.2em] text-[#6b7d78] sm:text-xs">
            {lang === "en" ? "A better conversation starts here" : "Una conversación mejor empieza aquí"}
          </p>
          <span className="absolute left-[11%] top-[17%] hidden text-[10px] font-bold uppercase tracking-[.2em] text-[#3b8d79] sm:block">
            VIS · 01
          </span>
        </div>
      </div>
    </section>
  );
}
