"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ContactSection } from "@/components/contact-section";
import {
  ArrowUpRight,
  Mail,
  Megaphone,
  ShoppingCart,
  Users,
  Zap,
  BarChart3,
  Target,
  Shield,
  TrendingUp,
  Search,
  Share2,
  Globe,
  FileText,
  Palette,
  Settings,
  Star,
  Package,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

// ========== TIPOS ==========

interface Servicio {
  id: string;
  icono: React.ElementType;
  titulo: string;
  precio: number;
  caracteristicas: string[];
}

interface CartItem {
  id: string;
  titulo: string;
  precio: number;
  cantidad: number;
}

// ========== COMPONENTE PRINCIPAL ==========

export default function ServiciosPage() {
  const { t, lang } = useLanguage();
  const [cart, setCart] = useState<CartItem[]>([]);

  // ========== DATOS TRADUCIDOS ==========

  const servicios: Servicio[] = [
    {
      id: "mini-gestion",
      icono: Users,
      titulo: t.services?.s1_title || "Mini Gestión de Contactos",
      precio: 186,
      caracteristicas: t.services?.s1_features || [
        "Carga manual de hasta 30 contactos.",
        "Verificación visual de formato de correo.",
        "Organización en una sola lista sin segmentación.",
      ],
    },
    {
      id: "inicio-listado",
      icono: FileText,
      titulo: t.services?.s2_title || "Inicio de Listado",
      precio: 484,
      caracteristicas: t.services?.s2_features || [
        "Carga y organización inicial de hasta 100 contactos en una lista.",
        "Clasificación simple por un criterio.",
        "Revisión básica de duplicados y correos inválidos.",
      ],
    },
    {
      id: "gestion-basica",
      icono: Settings,
      titulo: t.services?.s3_title || "Gestión Básica de Listas",
      precio: 1230,
      caracteristicas: t.services?.s3_features || [
        "Configuración y administración de 1 lista de contactos.",
        "Creación de hasta 2 segmentos manuales.",
        "Revisión mensual para actualizar la segmentación.",
      ],
    },
    {
      id: "administracion-segmentacion",
      icono: BarChart3,
      titulo: t.services?.s4_title || "Administración y segmentación de listas",
      precio: 3560,
      caracteristicas: t.services?.s4_features || [
        "Desarrollo y gestión de 2 listas de contactos.",
        "Creación de segmentos dinámicos automáticos.",
      ],
    },
    {
      id: "automatizacion-marketing",
      icono: Zap,
      titulo: t.services?.s5_title || "Automatización de Marketing",
      precio: 6320,
      caracteristicas: t.services?.s5_features || [
        "Configuración de una campaña automatizada.",
        "Envío automatizado de correos, SMS o notificaciones push.",
      ],
    },
    {
      id: "administracion-campanas",
      icono: Megaphone,
      titulo: t.services?.s6_title || "Administración de campañas de marketing",
      precio: 5190,
      caracteristicas: t.services?.s6_features || [
        "Definición de Objetivos medibles.",
        "Segmentación de Audiencia.",
        "Desarrollo del Calendario de Campaña.",
      ],
    },
    {
      id: "analisis-reportes",
      icono: TrendingUp,
      titulo: t.services?.s7_title || "Análisis y Reportes",
      precio: 8299,
      caracteristicas: t.services?.s7_features || [
        "Monitoreo y análisis del rendimiento.",
        "Hasta 2 reportes detallados.",
      ],
    },
    {
      id: "integracion-crm",
      icono: Share2,
      titulo: t.services?.s8_title || "Integración con CRM y Otras Herramientas",
      precio: 6535,
      caracteristicas: t.services?.s8_features || [
        "Sincronización de datos con CRM.",
      ],
    },
    {
      id: "ab-testing",
      icono: Target,
      titulo: t.services?.s9_title || "A/B Testing",
      precio: 4810,
      caracteristicas: t.services?.s9_features || [
        "Definición de Objetivos",
        "Creación de versiones A y B.",
        "Informe detallado con recomendaciones.",
      ],
    },
    {
      id: "pruebas-spam",
      icono: Shield,
      titulo: t.services?.s10_title || "Pruebas de spam",
      precio: 7725,
      caracteristicas: t.services?.s10_features || [
        "Revisión de contenido y filtros de spam.",
        "Pruebas de Entregabilidad.",
        "Informe detallado con recomendaciones.",
      ],
    },
    {
      id: "analitica",
      icono: Search,
      titulo: t.services?.s11_title || "Analítica",
      precio: 9340,
      caracteristicas: t.services?.s11_features || [
        "Instalación de herramientas de análisis web.",
        "Dashboard interactivo.",
        "Recomendaciones basadas en datos.",
      ],
    },
    {
      id: "optimizacion-conversiones",
      icono: TrendingUp,
      titulo: t.services?.s12_title || "Optimización de Conversiones",
      precio: 15490,
      caracteristicas: t.services?.s12_features || [
        "Análisis de embudos de conversión.",
        "Pruebas A/B y optimización de CTA.",
      ],
    },
    {
      id: "desarrollo-contenidos",
      icono: Palette,
      titulo: t.services?.s13_title || "Desarrollo de Estrategias de Contenidos",
      precio: 24750,
      caracteristicas: t.services?.s13_features || [
        "Investigación de palabras clave.",
        "Planificación de contenido y calendario editorial.",
      ],
    },
    {
      id: "auditoria-seo",
      icono: Search,
      titulo: t.services?.s14_title || "Auditoría de SEO Completa",
      precio: 32420,
      caracteristicas: t.services?.s14_features || [
        "Análisis técnico SEO.",
        "Auditoría de enlaces y recomendaciones.",
      ],
    },
    {
      id: "redes-sociales",
      icono: Share2,
      titulo: t.services?.s15_title || "Gestión de Redes Sociales Premium",
      precio: 45000,
      caracteristicas: t.services?.s15_features || [
        "Creación y programación de contenido.",
        "Gestión de campañas publicitarias.",
        "Análisis de métricas.",
      ],
    },
    {
      id: "consultoria-email",
      icono: Mail,
      titulo: t.services?.s16_title || "Consultoría en Estrategia de Email Marketing",
      precio: 62170,
      caracteristicas: t.services?.s16_features || [
        "Segmentación de listas.",
        "Diseño de campañas.",
        "Pruebas A/B y optimización.",
      ],
    },
    {
      id: "campanas-ppc",
      icono: Megaphone,
      titulo: t.services?.s17_title || "Desarrollo y Gestión de Campañas PPC",
      precio: 75470,
      caracteristicas: t.services?.s17_features || [
        "Creación de anuncios.",
        "Investigación de palabras clave.",
        "Análisis de rendimiento.",
      ],
    },
    {
      id: "landing-pages",
      icono: Globe,
      titulo: t.services?.s18_title || "Diseño y Desarrollo de Páginas de Aterrizaje",
      precio: 80425,
      caracteristicas: t.services?.s18_features || [
        "Diseño personalizado.",
        "Optimización para conversiones.",
        "Integración de formularios.",
      ],
    },
    {
      id: "implementacion-crm",
      icono: Settings,
      titulo: t.services?.s19_title || "Implementación de CRM y Automatización de Marketing",
      precio: 97100,
      caracteristicas: t.services?.s19_features || [
        "Configuración de CRM.",
        "Automatización de flujos de trabajo.",
      ],
    },
    {
      id: "influencer-marketing",
      icono: Star,
      titulo: t.services?.s20_title || "Creación y Gestión de Estrategias de Influencer Marketing",
      precio: 115400,
      caracteristicas: t.services?.s20_features || [
        "Identificación de influencers.",
        "Gestión de campañas.",
        "Análisis de resultados.",
      ],
    },
    {
      id: "expansion-internacional",
      icono: Globe,
      titulo: t.services?.s21_title || "Estrategia de Expansión Internacional y Localización",
      precio: 145792,
      caracteristicas: t.services?.s21_features || [
        "Investigación de mercado.",
        "Adaptación de contenido.",
        "Análisis de competencia.",
      ],
    },
    {
      id: "paquete-personalizado",
      icono: Package,
      titulo: t.services?.s22_title || "Paquete Personalizado",
      precio: 0,
      caracteristicas: t.services?.s22_features || [
        "Nos adaptamos a tus necesidades.",
      ],
    },
  ];

  // Cargar carrito
  useEffect(() => {
    const savedCart = localStorage.getItem("visuara_cart");
    if (savedCart) {
      try {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) {
          setCart(parsed);
        }
      } catch {
        // ignorar
      }
    }
  }, []);

  const agregarAlCarrito = (servicio: Servicio) => {
    const savedCart = localStorage.getItem("visuara_cart");
    let currentCart: CartItem[] = [];

    if (savedCart) {
      try {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) {
          currentCart = parsed;
        }
      } catch {
        currentCart = [];
      }
    }

    const existe = currentCart.find((item) => item.id === servicio.id);
    if (existe) return;

    const nuevoCarrito = [
      ...currentCart,
      {
        id: servicio.id,
        titulo: servicio.titulo,
        precio: servicio.precio,
        cantidad: 1,
      },
    ];

    localStorage.setItem("visuara_cart", JSON.stringify(nuevoCarrito));
    setCart(nuevoCarrito);
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const quitarDelCarrito = (id: string) => {
    const savedCart = localStorage.getItem("visuara_cart");
    let currentCart: CartItem[] = [];

    if (savedCart) {
      try {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) {
          currentCart = parsed;
        }
      } catch {
        currentCart = [];
      }
    }

    const nuevoCarrito = currentCart.filter((item) => item.id !== id);
    localStorage.setItem("visuara_cart", JSON.stringify(nuevoCarrito));
    setCart(nuevoCarrito);
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const estaEnCarrito = (id: string) => {
    return cart.some((item) => item.id === id);
  };

  const formatearPrecio = (precio: number) =>
    new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(precio);

  return (
    <main className="overflow-hidden">
      <section className="relative overflow-hidden bg-[#f8f7f1] py-16 sm:py-20">
        <div className="pointer-events-none absolute -right-16 -top-28 h-[27rem] w-[27rem] rounded-full border border-[#3b8d79]/10" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-[1240px] items-center gap-6 px-6 lg:grid-cols-[.92fr_1.08fr]">
          <div className="relative z-10 max-w-xl py-5">
            <p className="mb-6 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.22em] text-[#398574]">
              <span className="h-px w-8 bg-[#e58f61]" />
              {t.services?.badge || "Nuestros servicios"}
            </p>
            <h1 className="font-heading text-4xl font-semibold leading-[1.08] tracking-[-.045em] text-[#173f3c] sm:text-6xl">
              {t.services?.title || "Servicios"}
              <span className="text-[#327d6c]">.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-[1.85] text-[#5f716c] sm:text-lg">
              {t.services?.description || "Soluciones profesionales de email marketing diseñadas para impulsar el crecimiento de tu negocio."}
            </p>
            {cart.length > 0 && (
              <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[#173f3c]/15 pt-4 text-sm">
                <span className="inline-flex items-center gap-2 font-semibold text-[#327d6c]">
                  <ShoppingCart className="h-4 w-4" strokeWidth={1.8} />
                  {cart.length} {cart.length === 1 ? (t.services?.cart_singular || "servicio") : (t.services?.cart_plural || "servicios")} {t.services?.cart_in || "en el carrito"}
                </span>
                <Link href="/cart" className="inline-flex items-center gap-1 border-b border-[#e58f61] pb-0.5 font-semibold text-[#173f3c] hover:text-[#327d6c]">
                  {t.services?.cart_button || "Ver carrito"}<ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}
          </div>
          <div className="relative mx-auto w-full max-w-[610px] lg:-mr-8">
            <Image src="/illustrations/campaign-insights.svg" alt={lang === "en" ? "Original Visuara campaign illustration" : "Ilustración original de campañas de Visuara"} width={560} height={440} className="h-auto w-full" priority />
            <span className="absolute bottom-[8%] right-[7%] text-[10px] font-bold uppercase tracking-[.2em] text-[#55776e]">VIS / 02</span>
          </div>
        </div>
      </section>

      <section className="bg-[#fffefa] py-16 sm:py-24">
        <div className="mx-auto max-w-[1180px] px-6">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5 border-b border-[#173f3c]/15 pb-5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#398574]">01 — 22</p>
              <h2 className="mt-2 font-heading text-2xl font-semibold tracking-[-.025em] text-[#173f3c] sm:text-3xl">
                {lang === "en" ? "Find the right place to begin" : "Encuentra por dónde empezar"}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#677671]">
              {lang === "en" ? "Choose a focused service or build a tailored plan with our team." : "Elige un servicio puntual o conversemos para armar un plan a tu medida."}
            </p>
          </div>

          <div className="grid gap-x-14 sm:grid-cols-2">
            {servicios.map((servicio, index) => (
              <article
                key={servicio.id}
                className={servicio.id === "paquete-personalizado"
                  ? "relative border-l-2 border-[#e58f61] py-6 pl-6 sm:col-span-2 sm:pl-8"
                  : "group border-t border-[#c6d3cc] py-6"}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 text-[#398574]">
                    <span className="font-heading text-[11px] font-semibold tracking-[.16em] text-[#dc8c5c]">{String(index + 1).padStart(2, "0")}</span>
                    <span className="h-px w-7 bg-[#c6d3cc]" />
                    <servicio.icono className="h-[18px] w-[18px]" strokeWidth={1.6} />
                  </div>
                  {servicio.id === "paquete-personalizado" && (
                    <span className="text-[10px] font-bold uppercase tracking-[.16em] text-[#9b694c]">{lang === "en" ? "Made to measure" : "A tu medida"}</span>
                  )}
                </div>

                <h3 className="mt-4 max-w-[36rem] font-heading text-lg font-semibold leading-snug text-[#173f3c] sm:text-xl">
                  {servicio.titulo}
                </h3>

                <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                  {servicio.caracteristicas.map((caracteristica, featureIndex) => (
                    <li key={`${servicio.id}-${featureIndex}`} className="flex items-start gap-2.5 text-[13px] leading-[1.7] text-[#64756f]">
                      <span className="mt-[.58rem] h-1 w-1 shrink-0 rounded-full bg-[#e58f61]" aria-hidden="true" />
                      <span>{caracteristica}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#173f3c]/10 pt-4">
                  <div>
                    {servicio.precio > 0 ? (
                      <p className="font-heading text-lg font-semibold text-[#174d49]">
                        {formatearPrecio(servicio.precio)} <span className="font-sans text-xs font-normal text-[#82908a]">{t.services?.tax || "+ IVA"}</span>
                      </p>
                    ) : (
                      <p className="font-heading text-base font-semibold text-[#327d6c]">{t.services?.custom || "Personalizado"}</p>
                    )}
                  </div>
                  {servicio.id === "paquete-personalizado" ? (
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                      <Link href="/servicios/#contacto" className="inline-flex items-center gap-1 border-b border-[#e58f61] pb-1 text-sm font-semibold text-[#174d49] hover:text-[#327d6c]">
                        {t.services?.quote || "Cotizar"}<ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link href="/product/paquete-personalizado/" className="inline-flex items-center gap-1 text-sm font-semibold text-[#71817b] hover:text-[#174d49]">
                        {t.services?.pay || "Pagar"}<ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  ) : estaEnCarrito(servicio.id) ? (
                    <button onClick={() => quitarDelCarrito(servicio.id)} className="text-sm font-semibold text-[#a15d4c] underline decoration-[#a15d4c]/30 underline-offset-4 hover:decoration-[#a15d4c]">
                      {t.services?.remove || "Quitar del carrito"}
                    </button>
                  ) : (
                    <Link href="/cart" onClick={() => agregarAlCarrito(servicio)} className="inline-flex items-center gap-2 bg-[#174d49] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#327d6c]">
                      {t.services?.hire || "Contratar"}<ArrowUpRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </main>
  );
}
