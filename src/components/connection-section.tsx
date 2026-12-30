"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export function ConnectionSection() {
  const { t, lang } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-[#fffefa] py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1180px] items-center gap-10 px-6 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
        <div className="order-2 lg:order-1">
          <div className="relative mx-auto max-w-[500px]">
            <div className="pointer-events-none absolute inset-[9%] rounded-full bg-[#e7f1e9]" aria-hidden="true" />
            <Image
              src="/illustrations/customer-connection.svg"
              alt={lang === "en" ? "Original illustration of customers connected by email" : "Ilustración original de clientes conectados por correo electrónico"}
              width={560}
              height={440}
              className="relative h-auto w-full"
            />
            <span className="absolute bottom-[8%] left-[4%] text-[10px] font-bold uppercase tracking-[.2em] text-[#3b8d79]">
              {lang === "en" ? "Closer, one message at a time" : "Más cerca, mensaje a mensaje"}
            </span>
          </div>
        </div>

        <div className="order-1 max-w-xl lg:order-2">
          <p className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.22em] text-[#398574]">
            <span className="h-px w-8 bg-[#e58f61]" />
            {lang === "en" ? "Direct connection" : "Conexión directa"}
          </p>
          <h2 className="font-heading text-3xl font-semibold leading-[1.15] tracking-[-.035em] text-[#173f3c] sm:text-4xl lg:text-[2.8rem]">
            {t.connection.title}{" "}
            <span className="text-[#327d6c]">{t.connection.title_highlight}</span>
          </h2>
          <p className="mt-6 text-lg font-medium leading-relaxed text-[#344f4b] sm:text-xl">
            {t.connection.text_large}
          </p>
          <p className="mt-4 max-w-lg text-[15px] leading-[1.85] text-[#677671] sm:text-base">
            {t.connection.text_small}
          </p>
          <div className="mt-8 h-px w-20 bg-[#e58f61]" />
        </div>
      </div>
    </section>
  );
}
