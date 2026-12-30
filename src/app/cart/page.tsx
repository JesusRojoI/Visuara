"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Minus, Plus, ShoppingCart, Tag, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface CartItem {
  id: string;
  titulo: string;
  precio: number;
  cantidad: number;
  odc?: string;
}

export default function CartPage() {
  const { t } = useLanguage();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cupon, setCupon] = useState("");
  const [cuponAplicado, setCuponAplicado] = useState(false);
  const [descuento, setDescuento] = useState(0);

  useEffect(() => {
    const savedCart = localStorage.getItem("visuara_cart");
    if (savedCart) {
      try {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) {
          const withQuantity = parsed.map((item: CartItem) => ({
            ...item,
            cantidad: item.cantidad || 1,
          }));
          setCart(withQuantity);
        }
      } catch {
        setCart([]);
      }
    }

    const savedCupon = localStorage.getItem("visuara_cupon");
    const savedDescuento = localStorage.getItem("visuara_descuento");
    if (savedCupon === "aplicado" && savedDescuento) {
      setCuponAplicado(true);
      setDescuento(parseFloat(savedDescuento));
    }
  }, []);

  const services = t.services as Record<string, string | string[]>;
  const serviceMap: Record<string, string> = {
    "mini-gestion": (services.s1_title as string) || "Mini Gestión de Contactos",
    "inicio-listado": (services.s2_title as string) || "Inicio de Listado",
    "gestion-basica": (services.s3_title as string) || "Gestión Básica de Listas",
    "administracion-segmentacion": (services.s4_title as string) || "Administración y segmentación de listas",
    "automatizacion-marketing": (services.s5_title as string) || "Automatización de Marketing",
    "administracion-campanas": (services.s6_title as string) || "Administración de campañas de marketing",
    "analisis-reportes": (services.s7_title as string) || "Análisis y Reportes",
    "integracion-crm": (services.s8_title as string) || "Integración con CRM y Otras Herramientas",
    "ab-testing": (services.s9_title as string) || "A/B Testing",
    "pruebas-spam": (services.s10_title as string) || "Pruebas de spam",
    "analitica": (services.s11_title as string) || "Analítica",
    "optimizacion-conversiones": (services.s12_title as string) || "Optimización de Conversiones",
    "desarrollo-contenidos": (services.s13_title as string) || "Desarrollo de Estrategias de Contenidos",
    "auditoria-seo": (services.s14_title as string) || "Auditoría de SEO Completa",
    "redes-sociales": (services.s15_title as string) || "Gestión de Redes Sociales Premium",
    "consultoria-email": (services.s16_title as string) || "Consultoría en Estrategia de Email Marketing",
    "campanas-ppc": (services.s17_title as string) || "Desarrollo y Gestión de Campañas PPC",
    "landing-pages": (services.s18_title as string) || "Diseño y Desarrollo de Páginas de Aterrizaje",
    "implementacion-crm": (services.s19_title as string) || "Implementación de CRM y Automatización de Marketing",
    "influencer-marketing": (services.s20_title as string) || "Creación y Gestión de Estrategias de Influencer Marketing",
    "expansion-internacional": (services.s21_title as string) || "Estrategia de Expansión Internacional y Localización",
    "paquete-personalizado": (services.s22_title as string) || "Paquete Personalizado",
  };

  const translatedCart = cart.map((item) => {
    const baseId = item.id.startsWith("paquete-") ? "paquete-personalizado" : item.id;
    let translatedTitle = serviceMap[baseId] || "Servicio";
    if (item.id.startsWith("paquete-") && item.odc) {
      translatedTitle = `${translatedTitle} (ODC: ${item.odc})`;
    }
    return { ...item, titulo: translatedTitle };
  });

  const actualizarCantidad = (id: string, nuevaCantidad: number) => {
    if (nuevaCantidad < 1) return;
    setCart((prev) => {
      const nuevoCarrito = prev.map((item) =>
        item.id === id ? { ...item, cantidad: nuevaCantidad } : item
      );
      localStorage.setItem("visuara_cart", JSON.stringify(nuevoCarrito));
      setTimeout(() => window.dispatchEvent(new Event("cartUpdated")), 0);
      return nuevoCarrito;
    });
  };

  const eliminarItem = (id: string) => {
    setCart((prev) => {
      const nuevoCarrito = prev.filter((item) => item.id !== id);
      localStorage.setItem("visuara_cart", JSON.stringify(nuevoCarrito));
      setTimeout(() => window.dispatchEvent(new Event("cartUpdated")), 0);
      return nuevoCarrito;
    });
  };

  const aplicarCupon = () => {
    if (cupon.toLowerCase() === "visuara10" && !cuponAplicado) {
      const desc = subtotal * 0.1;
      setDescuento(desc);
      setCuponAplicado(true);
      localStorage.setItem("visuara_cupon", "aplicado");
      localStorage.setItem("visuara_descuento", desc.toString());
    }
  };

  const quitarCupon = () => {
    setDescuento(0);
    setCuponAplicado(false);
    setCupon("");
    localStorage.removeItem("visuara_cupon");
    localStorage.removeItem("visuara_descuento");
  };

  const subtotal = translatedCart.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  const iva = (subtotal - descuento) * 0.16;
  const total = subtotal - descuento + iva;

  const formatearPrecio = (precio: number) => {
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(precio);
  };

  return (
    <main className="min-h-screen bg-[#fffefa] text-[#173f3c]">
      <header className="border-b border-[#d9e1dc] bg-[#f8f7f1]">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-end justify-between gap-6 px-6 py-10 sm:py-14">
          <div>
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[.22em] text-[#398574]">Visuara / 01</p>
            <h1 className="font-heading text-3xl font-semibold tracking-[-.04em] sm:text-5xl">{t.cart?.title || "Tu pedido"}</h1>
            {translatedCart.length > 0 && (
              <p className="mt-3 text-sm text-[#677671]">
                <span className="font-semibold text-[#327d6c]">&ldquo;{translatedCart[translatedCart.length - 1]?.titulo}&rdquo;</span>{" "}
                {t.cart?.added || "se ha añadido a tu carrito."}
              </p>
            )}
          </div>
          <Link href="/servicios" className="group inline-flex items-center gap-2 border-b border-[#e58f61] pb-1 text-sm font-semibold text-[#174d49] hover:text-[#327d6c]">
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            {t.cart?.continue || "Seguir comprando"}
          </Link>
        </div>
      </header>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1180px] px-6">
          {translatedCart.length === 0 ? (
            <div className="grid min-h-[360px] place-content-center justify-items-center py-16 text-center">
              <ShoppingCart className="mb-7 h-12 w-12 text-[#3b8d79]" strokeWidth={1.2} />
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[.2em] text-[#dc8c5c]">Visuara / 02</p>
              <h2 className="font-heading text-2xl font-semibold text-[#173f3c] sm:text-3xl">{t.cart?.empty_title || "Tu carrito está vacío"}</h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#677671]">{t.cart?.empty_text || "Agrega algunos servicios para comenzar."}</p>
              <Link href="/servicios" className="mt-7 inline-flex items-center gap-2 bg-[#174d49] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#327d6c]">
                {t.cart?.view_services || "Ver servicios"}<ArrowLeft className="h-4 w-4 rotate-180" />
              </Link>
            </div>
          ) : (
            <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
              <div>
                <div className="hidden grid-cols-12 gap-4 border-b border-[#173f3c]/30 pb-3 text-[10px] font-bold uppercase tracking-[.15em] text-[#82908a] sm:grid">
                  <div className="col-span-6">{t.cart?.col_product || "Producto"}</div>
                  <div className="col-span-2 text-center">{t.cart?.col_price || "Precio"}</div>
                  <div className="col-span-2 text-center">{t.cart?.col_quantity || "Cantidad"}</div>
                  <div className="col-span-2 text-right">{t.cart?.col_subtotal || "Subtotal"}</div>
                </div>

                {translatedCart.map((item, index) => (
                  <article key={item.id} className="grid grid-cols-12 items-center gap-x-3 gap-y-4 border-b border-[#d9e1dc] py-5 sm:gap-4 sm:py-6">
                    <div className="col-span-9 flex items-start gap-3 sm:col-span-6 sm:items-center">
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#e58f61] sm:mt-0" aria-hidden="true" />
                      <div>
                        <p className="mb-1 text-[10px] font-semibold uppercase tracking-[.13em] text-[#82908a]">S / {String(index + 1).padStart(2, "0")}</p>
                        <h2 className="font-heading text-sm font-semibold leading-snug text-[#173f3c] sm:text-base">{item.titulo}</h2>
                      </div>
                    </div>
                    <div className="col-span-3 flex justify-end sm:col-span-2 sm:justify-center">
                      <button onClick={() => eliminarItem(item.id)} className="text-[#9b8277] transition-colors hover:text-[#a15d4c]" aria-label={t.cart?.remove || "Eliminar artículo"}>
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="col-span-4 sm:col-span-2 sm:text-center">
                      <span className="text-[10px] text-[#82908a] sm:hidden">{t.cart?.col_price || "Precio"}: </span>
                      <span className="text-sm text-[#526663]">{formatearPrecio(item.precio)}</span>
                    </div>
                    <div className="col-span-4 flex items-center gap-2 sm:col-span-2 sm:justify-center">
                      <button onClick={() => actualizarCantidad(item.id, item.cantidad - 1)} className="p-1 text-[#526663] hover:text-[#174d49]" aria-label={t.cart?.decrease || "Disminuir cantidad"}>
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-5 text-center text-sm font-semibold text-[#173f3c]">{item.cantidad}</span>
                      <button onClick={() => actualizarCantidad(item.id, item.cantidad + 1)} className="p-1 text-[#526663] hover:text-[#174d49]" aria-label={t.cart?.increase || "Aumentar cantidad"}>
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="col-span-4 text-right sm:col-span-2">
                      <span className="text-[10px] text-[#82908a] sm:hidden">{t.cart?.col_subtotal || "Subtotal"}: </span>
                      <span className="font-heading text-sm font-semibold text-[#174d49]">{formatearPrecio(item.precio * item.cantidad)}</span>
                    </div>
                  </article>
                ))}

                <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3 border-y border-[#d9e1dc] py-5">
                  <Tag className="h-4 w-4 text-[#398574]" strokeWidth={1.7} />
                  <input type="text" value={cupon} onChange={(e) => setCupon(e.target.value)} placeholder={t.cart?.coupon_placeholder || "Código de cupón"} disabled={cuponAplicado} className="min-w-[180px] border-0 border-b border-[#c6d3cc] bg-transparent px-0 py-2 text-sm text-[#173f3c] placeholder:text-[#82908a] outline-none focus:border-[#398574] disabled:opacity-60" />
                  {cuponAplicado ? (
                    <button onClick={quitarCupon} className="text-sm font-semibold text-[#a15d4c] underline underline-offset-4">{t.cart?.remove_coupon || "Quitar cupón"}</button>
                  ) : (
                    <button onClick={aplicarCupon} className="text-sm font-semibold text-[#174d49] underline decoration-[#e58f61] underline-offset-4 hover:text-[#327d6c]">{t.cart?.apply_coupon || "Aplicar cupón"}</button>
                  )}
                  {cuponAplicado && <p className="w-full pl-8 text-xs font-medium text-[#327d6c]">{t.cart?.coupon_applied || "¡Cupón aplicado! 10% de descuento"}</p>}
                </div>
              </div>

              <aside className="self-start border-t-2 border-[#173f3c] pt-5 lg:sticky lg:top-28">
                <p className="mb-6 text-[10px] font-bold uppercase tracking-[.2em] text-[#398574]">Visuara / 03</p>
                <h2 className="font-heading text-xl font-semibold text-[#173f3c]">{t.cart?.summary_title || "Total del carrito"}</h2>
                <div className="mt-7 space-y-4">
                  <div className="flex justify-between gap-4 text-sm text-[#677671]"><span>{t.cart?.subtotal || "Subtotal"}</span><span className="text-[#173f3c]">{formatearPrecio(subtotal)}</span></div>
                  {descuento > 0 && <div className="flex justify-between gap-4 text-sm text-[#327d6c]"><span>{t.cart?.discount || "Descuento (10%)"}</span><span>-{formatearPrecio(descuento)}</span></div>}
                  <div className="flex justify-between gap-4 text-sm text-[#677671]"><span>{t.cart?.tax || "IVA (16%)"}</span><span className="text-[#173f3c]">{formatearPrecio(iva)}</span></div>
                  <div className="flex items-end justify-between gap-4 border-t border-[#c6d3cc] pt-4">
                    <span className="font-heading text-base font-semibold text-[#173f3c]">{t.cart?.total || "Total"}</span>
                    <span className="font-heading text-2xl font-semibold tracking-tight text-[#327d6c]">{formatearPrecio(total)}</span>
                  </div>
                </div>
                <Link href="/checkout" className="mt-7 flex w-full items-center justify-between bg-[#174d49] px-5 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#327d6c]">
                  {t.cart?.checkout || "Finalizar compra"}<ArrowUpRight className="h-4 w-4" />
                </Link>
              </aside>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
