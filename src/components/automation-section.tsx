"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export function AutomationSection() {
  const { t, lang } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-[#f4eee2] py-20 sm:py-28">
      <div className="pointer-events-none absolute -left-20 top-[-8rem] h-[30rem] w-[30rem] rounded-full border border-[#dc8c5c]/15" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-[1180px] items-center gap-8 px-6 lg:grid-cols-[1.05fr_.95fr] lg:gap-14">
        <div className="relative mx-auto w-full max-w-[540px] lg:order-1">
          <Image
            src="/illustrations/automation-flow.svg"
            alt={lang === "en" ? "Original illustration of an automated customer journey" : "Ilustración original de un recorrido automatizado para clientes"}
            width={560}
            height={440}
            className="relative h-auto w-full"
          />
          <span className="absolute left-[8%] top-[7%] text-[10px] font-bold uppercase tracking-[.2em] text-[#9b694c]">
            {lang === "en" ? "Small signals, thoughtful timing" : "Señales pequeñas, el momento justo"}
          </span>
        </div>

        <div className="max-w-xl lg:order-2">
          <p className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.22em] text-[#8a644e]">
            <span className="h-px w-8 bg-[#e58f61]" />
            {lang === "en" ? "A flow that feels natural" : "Flujos que se sienten naturales"}
          </p>
          <h2 className="font-heading text-3xl font-semibold leading-[1.15] tracking-[-.035em] text-[#173f3c] sm:text-4xl lg:text-[2.8rem]">
            {t.automation.title}{" "}
            <span className="text-[#327d6c]">{t.automation.title_highlight}</span>
          </h2>
          <p className="mt-6 max-w-lg text-[15px] leading-[1.85] text-[#596a63] sm:text-base">
            {t.automation.description}
          </p>
          <p className="mt-8 border-l-2 border-[#e58f61] pl-4 font-heading text-sm font-medium italic text-[#527168]">
            {lang === "en" ? "Useful, considered, and never just another send." : "Útil, oportuno y nunca un envío más."}
          </p>
        </div>
      </div>
    </section>
  );
}
