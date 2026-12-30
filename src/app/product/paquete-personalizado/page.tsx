"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ShoppingCart } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface CartItem {
  id: string;
  titulo: string;
  precio: number;
  cantidad: number;
  odc?: string;
}

export default function PaquetePersonalizadoPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const [claveODC, setClaveODC] = useState("");
  const [monto, setMonto] = useState("");
  const [error, setError] = useState("");
  const [agregado, setAgregado] = useState(false);

  const tx = t.custom_package || {};

  const validar = (): boolean => {
    if (!claveODC.trim()) {
      setError(tx.err_odc || "La clave de ODC es requerida");
      return false;
    }
    if (!monto.trim()) {
      setError(tx.err_amount || "El monto es requerido");
      return false;
    }
    const montoNum = parseFloat(monto);
    if (isNaN(montoNum) || montoNum <= 0) {
      setError(tx.err_amount_invalid || "El monto debe ser mayor a 0.00");
      return false;
    }
    if (!/^\d+(\.\d{2})$/.test(monto)) {
      setError(tx.err_amount_format || "El monto debe tener dos decimales (ej: 999.00)");
      return false;
    }
    return true;
  };

  const agregarAlCarrito = () => {
    setError("");
    if (!validar()) return;

    const savedCart = localStorage.getItem("visuara_cart");
    let currentCart: CartItem[] = [];
    if (savedCart) {
      try {
        currentCart = JSON.parse(savedCart);
      } catch { currentCart = []; }
    }

    const nuevoItem: CartItem = {
      id: `paquete-${claveODC}-${Date.now()}`,
      titulo: (tx.item_title as string) || "Paquete Personalizado",
      precio: parseFloat(monto),
      cantidad: 1,
      odc: claveODC,
    };

    const nuevoCarrito = [...currentCart, nuevoItem];
    localStorage.setItem("visuara_cart", JSON.stringify(nuevoCarrito));
    window.dispatchEvent(new Event("cartUpdated"));

    setAgregado(true);
    setTimeout(() => {
      setAgregado(false);
      router.push("/cart");
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-[#fffefa] text-[#173f3c]">
      <header className="border-b border-[#d9e1dc] bg-[#f8f7f1]">
        <div className="mx-auto max-w-[1180px] px-6 py-6">
          <Link href="/servicios" className="group inline-flex items-center gap-2 text-sm font-medium text-[#526663] transition-colors hover:text-[#174d49]">
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            {tx.back || "Volver a servicios"}
          </Link>
        </div>
      </header>

      <section className="py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1080px] gap-12 px-6 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
          <div className="max-w-md">
            <p className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.22em] text-[#398574]">
              <span className="h-px w-8 bg-[#e58f61]" />
              Visuara / A tu medida
            </p>
            <h1 className="font-heading text-3xl font-semibold leading-tight tracking-[-.035em] text-[#173f3c] sm:text-4xl">
              {tx.title || "Paquete Personalizado"}
            </h1>
            <p className="mt-5 text-[15px] leading-[1.85] text-[#677671]">
              {tx.description || "Ingresa la clave de la orden de compra y el monto acordado en tu cotización."}
            </p>
          </div>

          <div className="border-t-2 border-[#173f3c] pt-6">
            <div className="space-y-7">
              <div>
                <label className="mb-2 block text-[10px] font-bold uppercase tracking-[.16em] text-[#526663]">
                  {tx.odc_label || "Clave de ODC"}
                </label>
                <input type="text" value={claveODC} onChange={(e) => setClaveODC(e.target.value)} placeholder={tx.odc_placeholder || "Ej: ODC-2026-001"} className="w-full border-0 border-b border-[#c6d3cc] bg-transparent px-0 py-3 text-sm text-[#173f3c] placeholder:text-[#99a49f] outline-none focus:border-[#398574]" />
              </div>
              <div>
                <label className="mb-2 block text-[10px] font-bold uppercase tracking-[.16em] text-[#526663]">
                  {tx.amount_label || "Total a Pagar ($)"}
                </label>
                <input type="text" value={monto} onChange={(e) => setMonto(e.target.value)} placeholder={tx.amount_placeholder || "999.00"} className="w-full border-0 border-b border-[#c6d3cc] bg-transparent px-0 py-3 text-sm text-[#173f3c] placeholder:text-[#99a49f] outline-none focus:border-[#398574]" />
              </div>

              {error && <p role="alert" className="border-l-2 border-[#a15d4c] bg-[#fbf1ec] px-4 py-3 text-sm text-[#8a4e3d]">{error}</p>}
              {agregado && (
                <p role="status" className="flex items-center gap-2 border-l-2 border-[#398574] bg-[#edf3ec] px-4 py-3 text-sm font-medium text-[#327d6c]">
                  <CheckCircle2 className="h-4 w-4" />{tx.added || "Producto agregado al carrito correctamente"}
                </p>
              )}

              <button onClick={agregarAlCarrito} className="inline-flex items-center gap-3 bg-[#174d49] px-6 py-3.5 font-heading text-sm font-semibold text-white transition-colors hover:bg-[#327d6c]">
                <ShoppingCart className="h-4 w-4" />
                {tx.add_to_cart || "Agregar al Carrito"}
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
