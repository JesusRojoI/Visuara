"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export function GrowthSection() {
  const { t, lang } = useLanguage();
  const benefits = [t.growth.benefit_1, t.growth.benefit_2, t.growth.benefit_3];

  return (
    <section className="relative overflow-hidden bg-[#edf3ec] py-20 sm:py-28">
      <div className="pointer-events-none absolute -right-16 top-0 h-[25rem] w-[25rem] rounded-full border border-[#3b8d79]/10" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-2 top-14 h-[17rem] w-[17rem] rounded-full border border-[#3b8d79]/10" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-[1180px] items-center gap-10 px-6 lg:grid-cols-[1fr_1fr] lg:gap-14">
        <div className="max-w-xl">
          <p className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.22em] text-[#398574]">
            <span className="h-px w-8 bg-[#e58f61]" />
            {lang === "en" ? "Grow with intention" : "Crece con intención"}
          </p>
          <h2 className="font-heading text-3xl font-semibold leading-[1.15] tracking-[-.035em] text-[#173f3c] sm:text-4xl lg:text-[2.8rem]">
            {t.growth.title}{" "}
            <span className="text-[#327d6c]">{t.growth.title_highlight}</span>
          </h2>
          <ul className="mt-8 space-y-5">
            {benefits.map((benefit, index) => (
              <li key={benefit} className="flex gap-4 border-t border-[#173f3c]/15 pt-4">
                <span className="font-heading text-sm font-semibold text-[#dc8c5c]">0{index + 1}</span>
                <p className="max-w-lg text-[15px] leading-[1.8] text-[#526663]">{benefit}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[530px]">
          <Image
            src="/illustrations/growth-rhythm.svg"
            alt={lang === "en" ? "Original illustration of steady campaign growth" : "Ilustración original de crecimiento y optimización de campañas"}
            width={560}
            height={440}
            className="relative h-auto w-full"
          />
          <p className="absolute bottom-[6%] right-[7%] text-[10px] font-bold uppercase tracking-[.2em] text-[#55776e]">
            {lang === "en" ? "Observe · Learn · Refine" : "Observa · Aprende · Ajusta"}
          </p>
        </div>
      </div>
    </section>
  );
}
