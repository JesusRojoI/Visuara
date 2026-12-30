"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Home, ShoppingBag, FileText } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface PagoInfo {
  id: string;
  status: string;
  amount: number;
  currency: string;
  created_at: string;
}

export default function PaginaExitosaPage() {
  const { t, lang } = useLanguage();

  const [pago, setPago] = useState<PagoInfo | null>(null);

  useEffect(() => {
    const savedPago = localStorage.getItem("ultimo_pago");
    if (savedPago) {
      try {
        setPago(JSON.parse(savedPago));
      } catch {
        // ignorar
      }
    }
  }, []);

  const formatearPrecio = (precio: number) => {
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(precio);
  };

  const tx = t.success || {};

  return (
    <main className="min-h-screen bg-[#fffefa]">
      <div className="mx-auto max-w-[1180px] px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          {/* Icono de éxito */}
          <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center text-[#327d6c]">
            <CheckCircle2 className="h-12 w-12" strokeWidth={1.4} />
          </div>

          {/* Título */}
          <h1 className="font-heading text-4xl font-extrabold text-slate-800 sm:text-5xl">
            {tx.title || "¡Compra exitosa!"}
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            {tx.message || "Tu pedido ha sido procesado correctamente. Pronto recibirás un correo electrónico con los detalles de tu compra."}
          </p>

          {/* Detalles del pago */}
          {pago && (
            <div className="mt-10 border-y border-[#c6d3cc] py-6 text-left">
              <h3 className="font-heading text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <FileText className="h-5 w-5 text-teal-600" />
                {tx.details_title || "Detalles del pago"}
              </h3>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">{tx.transaction_id || "ID de transacción"}</span>
                  <span className="font-mono font-semibold text-slate-700">{pago.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{tx.status || "Estado"}</span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-[#327d6c]">
                    <CheckCircle2 className="h-3 w-3" />
                    {tx.status_completed || "Completado"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{tx.amount || "Monto"}</span>
                  <span className="font-heading font-bold text-teal-600">
                    {formatearPrecio(pago.amount)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{tx.date || "Fecha"}</span>
                  <span className="text-slate-700">
                    {new Date(pago.created_at).toLocaleDateString(
  lang === "en" ? "en-US" : "es-MX",
  {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }
)}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Acciones */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-[#174d49] px-6 py-3.5 font-heading font-semibold text-white transition-colors hover:bg-[#327d6c]"
            >
              <Home className="h-5 w-5" />
              {tx.home_button || "Volver al inicio"}
            </Link>
            <Link
              href="/servicios"
              className="inline-flex items-center gap-2 border-b border-[#c6d3cc] px-2 py-3.5 font-heading font-semibold text-[#526663] transition-colors hover:border-[#e58f61] hover:text-[#174d49]"
            >
              <ShoppingBag className="h-5 w-5" />
              {tx.services_button || "Ver más servicios"}
            </Link>
          </div>

          {/* Ayuda */}
          <p className="mt-12 text-sm text-slate-400">
            {tx.help_text || "¿Tienes alguna pregunta?"}{" "}
            <Link
  href="/#contacto"
  className="font-medium text-teal-600 hover:underline"
>
  {tx.help_link || "Contáctanos"}
</Link>
          </p>
        </div>
      </div>
    </main>
  );
}