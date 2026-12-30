"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, Globe, Menu, ShoppingCart, X } from "lucide-react";
import { VisuaraLogo } from "@/components/visuara-logo";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";

export function SiteHeader() {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [navLinks, setNavLinks] = useState([
    { label: "Inicio", href: "/" },
    { label: "Sobre Nosotros", href: "/nosotros" },
    { label: "Servicios", href: "/servicios" },
    { label: "Contáctanos", href: "/#contacto" },
  ]);

  // Actualizar NAV_LINKS cuando cambia el idioma
  useEffect(() => {
    setNavLinks([
      { label: t.header.home, href: "/" },
      { label: t.header.nosotros, href: "/nosotros" },
      { label: t.header.servicios, href: "/servicios" },
      { label: t.header.contacto, href: "/#contacto" },
    ]);
  }, [t]);

  // Leer carrito
  useEffect(() => {
  const updateCartCount = () => {
    const savedCart = localStorage.getItem("visuara_cart");
    if (savedCart) {
      try {
        const cart = JSON.parse(savedCart);
        if (Array.isArray(cart)) {
          setCartCount(cart.length);
        } else {
          setCartCount(0);
        }
      } catch {
        setCartCount(0);
      }
    } else {
      setCartCount(0);
    }
  };
  updateCartCount();
  window.addEventListener("cartUpdated", updateCartCount);
  return () => window.removeEventListener("cartUpdated", updateCartCount);
}, []);

  const toggleLang = () => setLang(lang === "es" ? "en" : "es");

  return (
    <header className="sticky top-0 z-50 border-b border-[#e7e3d8] bg-[#fbfaf6]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[74px] max-w-[1180px] items-center justify-between px-5 lg:px-6">
        <Link href="/" className="shrink-0" aria-label="Visuara">
          <VisuaraLogo width={168} />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="relative font-heading text-[14px] font-medium text-[#526663] transition-colors hover:text-[#174d49] after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-[#e58f61] after:transition-all hover:after:w-full"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <button onClick={toggleLang} className="flex items-center gap-1.5 border-b border-transparent px-1 py-1.5 text-sm text-[#526663] transition-colors hover:border-[#e58f61] hover:text-[#174d49]">
            <Globe className="h-4 w-4" strokeWidth={1.8} />
            <span className="text-xs font-medium">{lang === "es" ? "ES" : "EN"}</span>
            <ChevronDown className="h-3.5 w-3.5" strokeWidth={1.8} />
          </button>

          <Link href="/cart" className="relative p-2 text-[#526663] transition-colors hover:text-[#174d49]" aria-label={t.header.carrito}>
            <ShoppingCart className="h-5 w-5" strokeWidth={2} />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-linear-to-r from-teal-600 to-emerald-600 text-[10px] font-bold text-white shadow-md">{cartCount}</span>
            )}
          </Link>
        </div>

        <button className="md:hidden rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100" aria-label="Abrir menú" onClick={() => setMobileOpen((v) => !v)}>
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <div className={cn("overflow-hidden border-t border-slate-200 bg-white md:hidden transition-[max-height] duration-300", mobileOpen ? "max-h-96" : "max-h-0")}>
        <nav className="flex flex-col gap-1 px-5 py-4">
          {navLinks.map((link) => (
            <Link key={link.label} href={link.href} onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2.5 font-heading text-[15px] font-medium text-slate-600 transition-colors hover:bg-teal-50 hover:text-teal-600">
              {link.label}
            </Link>
          ))}
          <div className="my-2 border-t border-slate-100" />
          <Link href="/cart" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 rounded-lg px-3 py-2.5 font-heading text-[15px] font-medium text-slate-600 transition-colors hover:bg-teal-50 hover:text-teal-600">
            <ShoppingCart className="h-4 w-4" /> {t.header.carrito}
            {cartCount > 0 && <span className="ml-auto rounded-full bg-linear-to-r from-teal-600 to-emerald-600 px-2 py-0.5 text-xs font-bold text-white">{cartCount}</span>}
          </Link>
          <button onClick={() => { toggleLang(); setMobileOpen(false); }} className="flex items-center gap-2 rounded-lg px-3 py-2.5 font-heading text-[15px] font-medium text-slate-600 transition-colors hover:bg-teal-50 hover:text-teal-600">
            <Globe className="h-4 w-4" /> {lang === "es" ? "English" : "Español"}
          </button>
        </nav>
      </div>
    </header>
  );
}