"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export function TransformSection() {
  const { t, lang } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-[#fffefa] py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1180px] items-center gap-8 px-6 lg:grid-cols-[.9fr_1.1fr] lg:gap-14">
        <div className="max-w-[480px]">
          <p className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.22em] text-[#398574]">
            <span className="h-px w-8 bg-[#e58f61]" />
            {lang === "en" ? "Make it memorable" : "Haz que te recuerden"}
          </p>
          <h2 className="font-heading text-3xl font-semibold leading-[1.15] tracking-[-.035em] text-[#173f3c] sm:text-4xl lg:text-[2.8rem]">
            {t.transform.title}{" "}
            <span className="text-[#327d6c]">{t.transform.title_highlight}</span>
          </h2>
          <p className="mt-6 text-[15px] leading-[1.85] text-[#677671] sm:text-base">
            {t.transform.description}
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[620px]">
          <div className="pointer-events-none absolute -right-1 top-[12%] h-28 w-28 rounded-full bg-[#f1aa7e]/20" aria-hidden="true" />
          <Image
            src="/illustrations/returning-customer.svg"
            alt={lang === "en" ? "Original illustration of a customer returning to a store" : "Ilustración original de una clienta que vuelve a una tienda"}
            width={560}
            height={440}
            className="relative h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}
