"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export function SiteFooter() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#103b3a] text-white">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-emerald-200">
            {t.footer.address_title}
          </h4>
          <address className="mt-3 max-w-[17rem] text-[15px] not-italic leading-relaxed text-white/75">
            Avenida Revolución 1267, Piso 19, Colonia Los Alpes, Álvaro Obregón, Ciudad de México, Código Postal 01010
          </address>
          <p className="mt-3 max-w-[17rem] text-sm leading-relaxed text-white/55">
            Visuara · Estrategia y tecnología para conectar marcas con las personas.
          </p>
        </div>

        <div className="space-y-5">
          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-emerald-200">
              {t.footer.email_title}
            </h4>
            <a
              href="mailto:support@visuara.com.mx"
              className="mt-2 block text-[15px] text-white/75 transition-colors hover:text-white hover:underline"
            >
              support@visuara.com.mx
            </a>
          </div>
          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-emerald-200">
              Sitio web
            </h4>
            <a
              href="https://visuara.com.mx"
              className="mt-2 block text-[15px] text-white/75 transition-colors hover:text-white hover:underline"
            >
              visuara.com.mx
            </a>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-emerald-200">
            {t.footer.legal_title}
          </h4>
          <Link href="/politica-de-privacidad" className="block text-[15px] text-white/75 transition-colors hover:text-white hover:underline">
            {t.footer.privacy}
          </Link>
          <Link href="/terminos-y-condiciones" className="block text-[15px] text-white/75 transition-colors hover:text-white hover:underline">
            {t.footer.terms}
          </Link>
          <Link href="/politica-de-devoluciones" className="block text-[15px] text-white/75 transition-colors hover:text-white hover:underline">
            {t.footer.refund}
          </Link>
          <div className="flex items-center gap-3 pt-2">
            <Image src="/visa.svg" alt="Visa" width={40} height={26} className="h-7 w-auto rounded bg-white px-2 py-1" />
            <Image src="/mastercard.svg" alt="Mastercard" width={40} height={26} className="h-7 w-auto rounded bg-white px-2 py-1" />
          </div>
        </div>

        <div className="flex flex-col items-start gap-4 lg:items-end">
          <Image
            src="/visuara-logo-light.svg"
            alt="Visuara"
            width={168}
            height={38}
            className="h-auto w-[168px]"
          />
          <p className="text-xs text-white/50">
            &copy; {new Date().getFullYear()} Visuara. {t.footer.rights}
          </p>
          <p className="text-xs text-white/50">Pagos protegidos por Octano.</p>
        </div>
      </div>
    </footer>
  );
}
