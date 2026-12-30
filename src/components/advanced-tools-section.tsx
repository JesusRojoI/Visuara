"use client";

import { Mail, Target, Users, Zap } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function AdvancedToolsSection() {
  const { t } = useLanguage();
  const tools = [
    { icon: Users, title: t.tools.card_1_title, description: t.tools.card_1_desc },
    { icon: Zap, title: t.tools.card_2_title, description: t.tools.card_2_desc },
    { icon: Mail, title: t.tools.card_3_title, description: t.tools.card_3_desc },
    { icon: Target, title: t.tools.card_4_title, description: t.tools.card_4_desc },
  ];

  return (
    <section className="relative overflow-hidden bg-[#fffefa] py-20 sm:py-28">
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
          <div>
            <p className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.22em] text-[#398574]">
              <span className="h-px w-8 bg-[#e58f61]" />
              Visuara / {t.services.badge}
            </p>
            <h2 className="max-w-2xl font-heading text-3xl font-semibold leading-[1.15] tracking-[-.035em] text-[#173f3c] sm:text-4xl lg:text-[2.8rem]">
              {t.tools.title}{" "}
              <span className="text-[#327d6c]">{t.tools.title_highlight}</span>
            </h2>
          </div>
          <p className="max-w-lg pb-1 text-[15px] leading-[1.85] text-[#677671] sm:text-base">
            {t.tools.description}
          </p>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((tool, index) => (
            <article key={tool.title} className="group border-t border-[#173f3c]/20 pt-5 transition-colors hover:border-[#e58f61]">
              <div className="flex items-center justify-between">
                <span className="font-heading text-xs font-semibold tracking-[.15em] text-[#dc8c5c]">0{index + 1}</span>
                <tool.icon className="h-5 w-5 text-[#327d6c] transition-transform group-hover:-rotate-6" strokeWidth={1.6} />
              </div>
              <h3 className="mt-8 font-heading text-lg font-semibold leading-snug text-[#173f3c]">
                {tool.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.8] text-[#677671]">
                {tool.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
