"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CreditCard,
  Lock,
  Shield,
  ShoppingCart,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface CartItem {
  id: string;
  titulo: string;
  precio: number;
  cantidad: number;
  odc?: string;
}

interface BillingData {
  nombre: string;
  apellidos: string;
  empresa: string;
  pais: string;
  direccion: string;
  colonia: string;
  ciudad: string;
  estado: string;
  cp: string;
  telefono: string;
  email: string;
}

interface CardData {
  titular: string;
  numero: string;
  expiracion: string;
  cvv: string;
}

const estadosMexico = [
  "Aguascalientes", "Baja California", "Baja California Sur", "Campeche",
  "Chiapas", "Chihuahua", "Ciudad de México", "Coahuila", "Colima",
  "Durango", "Estado de México", "Guanajuato", "Guerrero", "Hidalgo",
  "Jalisco", "Michoacán", "Morelos", "Nayarit", "Nuevo León", "Oaxaca",
  "Puebla", "Querétaro", "Quintana Roo", "San Luis Potosí", "Sinaloa",
  "Sonora", "Tabasco", "Tamaulipas", "Tlaxcala", "Veracruz", "Yucatán",
  "Zacatecas",
];

const paises = [
  { value: "AF", labelEs: "Afganistán", labelEn: "Afghanistan" },
  { value: "AL", labelEs: "Albania", labelEn: "Albania" },
  { value: "DE", labelEs: "Alemania", labelEn: "Germany" },
  { value: "AD", labelEs: "Andorra", labelEn: "Andorra" },
  { value: "AO", labelEs: "Angola", labelEn: "Angola" },
  { value: "AG", labelEs: "Antigua y Barbuda", labelEn: "Antigua and Barbuda" },
  { value: "SA", labelEs: "Arabia Saudita", labelEn: "Saudi Arabia" },
  { value: "DZ", labelEs: "Argelia", labelEn: "Algeria" },
  { value: "AR", labelEs: "Argentina", labelEn: "Argentina" },
  { value: "AM", labelEs: "Armenia", labelEn: "Armenia" },
  { value: "AU", labelEs: "Australia", labelEn: "Australia" },
  { value: "AT", labelEs: "Austria", labelEn: "Austria" },
  { value: "AZ", labelEs: "Azerbaiyán", labelEn: "Azerbaijan" },
  { value: "BS", labelEs: "Bahamas", labelEn: "Bahamas" },
  { value: "BD", labelEs: "Bangladés", labelEn: "Bangladesh" },
  { value: "BB", labelEs: "Barbados", labelEn: "Barbados" },
  { value: "BH", labelEs: "Baréin", labelEn: "Bahrain" },
  { value: "BE", labelEs: "Bélgica", labelEn: "Belgium" },
  { value: "BZ", labelEs: "Belice", labelEn: "Belize" },
  { value: "BJ", labelEs: "Benín", labelEn: "Benin" },
  { value: "BY", labelEs: "Bielorrusia", labelEn: "Belarus" },
  { value: "BO", labelEs: "Bolivia", labelEn: "Bolivia" },
  { value: "BA", labelEs: "Bosnia y Herzegovina", labelEn: "Bosnia and Herzegovina" },
  { value: "BW", labelEs: "Botsuana", labelEn: "Botswana" },
  { value: "BR", labelEs: "Brasil", labelEn: "Brazil" },
  { value: "BN", labelEs: "Brunéi", labelEn: "Brunei" },
  { value: "BG", labelEs: "Bulgaria", labelEn: "Bulgaria" },
  { value: "BF", labelEs: "Burkina Faso", labelEn: "Burkina Faso" },
  { value: "BI", labelEs: "Burundi", labelEn: "Burundi" },
  { value: "BT", labelEs: "Bután", labelEn: "Bhutan" },
  { value: "CV", labelEs: "Cabo Verde", labelEn: "Cape Verde" },
  { value: "KH", labelEs: "Camboya", labelEn: "Cambodia" },
  { value: "CM", labelEs: "Camerún", labelEn: "Cameroon" },
  { value: "CA", labelEs: "Canadá", labelEn: "Canada" },
  { value: "QA", labelEs: "Catar", labelEn: "Qatar" },
  { value: "TD", labelEs: "Chad", labelEn: "Chad" },
  { value: "CL", labelEs: "Chile", labelEn: "Chile" },
  { value: "CN", labelEs: "China", labelEn: "China" },
  { value: "CY", labelEs: "Chipre", labelEn: "Cyprus" },
  { value: "CO", labelEs: "Colombia", labelEn: "Colombia" },
  { value: "KM", labelEs: "Comoras", labelEn: "Comoros" },
  { value: "CG", labelEs: "Congo", labelEn: "Congo" },
  { value: "KR", labelEs: "Corea del Sur", labelEn: "South Korea" },
  { value: "CI", labelEs: "Costa de Marfil", labelEn: "Ivory Coast" },
  { value: "CR", labelEs: "Costa Rica", labelEn: "Costa Rica" },
  { value: "HR", labelEs: "Croacia", labelEn: "Croatia" },
  { value: "CU", labelEs: "Cuba", labelEn: "Cuba" },
  { value: "DK", labelEs: "Dinamarca", labelEn: "Denmark" },
  { value: "DM", labelEs: "Dominica", labelEn: "Dominica" },
  { value: "EC", labelEs: "Ecuador", labelEn: "Ecuador" },
  { value: "EG", labelEs: "Egipto", labelEn: "Egypt" },
  { value: "SV", labelEs: "El Salvador", labelEn: "El Salvador" },
  { value: "AE", labelEs: "Emiratos Árabes", labelEn: "United Arab Emirates" },
  { value: "ER", labelEs: "Eritrea", labelEn: "Eritrea" },
  { value: "SK", labelEs: "Eslovaquia", labelEn: "Slovakia" },
  { value: "SI", labelEs: "Eslovenia", labelEn: "Slovenia" },
  { value: "ES", labelEs: "España", labelEn: "Spain" },
  { value: "US", labelEs: "Estados Unidos", labelEn: "United States" },
  { value: "EE", labelEs: "Estonia", labelEn: "Estonia" },
  { value: "ET", labelEs: "Etiopía", labelEn: "Ethiopia" },
  { value: "PH", labelEs: "Filipinas", labelEn: "Philippines" },
  { value: "FI", labelEs: "Finlandia", labelEn: "Finland" },
  { value: "FJ", labelEs: "Fiyi", labelEn: "Fiji" },
  { value: "FR", labelEs: "Francia", labelEn: "France" },
  { value: "GA", labelEs: "Gabón", labelEn: "Gabon" },
  { value: "GM", labelEs: "Gambia", labelEn: "Gambia" },
  { value: "GE", labelEs: "Georgia", labelEn: "Georgia" },
  { value: "GH", labelEs: "Ghana", labelEn: "Ghana" },
  { value: "GR", labelEs: "Grecia", labelEn: "Greece" },
  { value: "GT", labelEs: "Guatemala", labelEn: "Guatemala" },
  { value: "GN", labelEs: "Guinea", labelEn: "Guinea" },
  { value: "GY", labelEs: "Guyana", labelEn: "Guyana" },
  { value: "HT", labelEs: "Haití", labelEn: "Haiti" },
  { value: "HN", labelEs: "Honduras", labelEn: "Honduras" },
  { value: "HU", labelEs: "Hungría", labelEn: "Hungary" },
  { value: "IN", labelEs: "India", labelEn: "India" },
  { value: "ID", labelEs: "Indonesia", labelEn: "Indonesia" },
  { value: "IQ", labelEs: "Irak", labelEn: "Iraq" },
  { value: "IR", labelEs: "Irán", labelEn: "Iran" },
  { value: "IE", labelEs: "Irlanda", labelEn: "Ireland" },
  { value: "IS", labelEs: "Islandia", labelEn: "Iceland" },
  { value: "IL", labelEs: "Israel", labelEn: "Israel" },
  { value: "IT", labelEs: "Italia", labelEn: "Italy" },
  { value: "JM", labelEs: "Jamaica", labelEn: "Jamaica" },
  { value: "JP", labelEs: "Japón", labelEn: "Japan" },
  { value: "JO", labelEs: "Jordania", labelEn: "Jordan" },
  { value: "KZ", labelEs: "Kazajistán", labelEn: "Kazakhstan" },
  { value: "KE", labelEs: "Kenia", labelEn: "Kenya" },
  { value: "KW", labelEs: "Kuwait", labelEn: "Kuwait" },
  { value: "LA", labelEs: "Laos", labelEn: "Laos" },
  { value: "LS", labelEs: "Lesoto", labelEn: "Lesotho" },
  { value: "LV", labelEs: "Letonia", labelEn: "Latvia" },
  { value: "LB", labelEs: "Líbano", labelEn: "Lebanon" },
  { value: "LY", labelEs: "Libia", labelEn: "Libya" },
  { value: "LT", labelEs: "Lituania", labelEn: "Lithuania" },
  { value: "LU", labelEs: "Luxemburgo", labelEn: "Luxembourg" },
  { value: "MG", labelEs: "Madagascar", labelEn: "Madagascar" },
  { value: "MY", labelEs: "Malasia", labelEn: "Malaysia" },
  { value: "MV", labelEs: "Maldivas", labelEn: "Maldives" },
  { value: "MT", labelEs: "Malta", labelEn: "Malta" },
  { value: "MA", labelEs: "Marruecos", labelEn: "Morocco" },
  { value: "MU", labelEs: "Mauricio", labelEn: "Mauritius" },
  { value: "MR", labelEs: "Mauritania", labelEn: "Mauritania" },
  { value: "MX", labelEs: "México", labelEn: "Mexico" },
  { value: "MD", labelEs: "Moldavia", labelEn: "Moldova" },
  { value: "MC", labelEs: "Mónaco", labelEn: "Monaco" },
  { value: "MN", labelEs: "Mongolia", labelEn: "Mongolia" },
  { value: "ME", labelEs: "Montenegro", labelEn: "Montenegro" },
  { value: "MZ", labelEs: "Mozambique", labelEn: "Mozambique" },
  { value: "NA", labelEs: "Namibia", labelEn: "Namibia" },
  { value: "NP", labelEs: "Nepal", labelEn: "Nepal" },
  { value: "NI", labelEs: "Nicaragua", labelEn: "Nicaragua" },
  { value: "NE", labelEs: "Níger", labelEn: "Niger" },
  { value: "NG", labelEs: "Nigeria", labelEn: "Nigeria" },
  { value: "NO", labelEs: "Noruega", labelEn: "Norway" },
  { value: "NZ", labelEs: "Nueva Zelanda", labelEn: "New Zealand" },
  { value: "OM", labelEs: "Omán", labelEn: "Oman" },
  { value: "NL", labelEs: "Países Bajos", labelEn: "Netherlands" },
  { value: "PK", labelEs: "Pakistán", labelEn: "Pakistan" },
  { value: "PA", labelEs: "Panamá", labelEn: "Panama" },
  { value: "PY", labelEs: "Paraguay", labelEn: "Paraguay" },
  { value: "PE", labelEs: "Perú", labelEn: "Peru" },
  { value: "PL", labelEs: "Polonia", labelEn: "Poland" },
  { value: "PT", labelEs: "Portugal", labelEn: "Portugal" },
  { value: "UK", labelEs: "Reino Unido", labelEn: "United Kingdom" },
  { value: "DO", labelEs: "República Dominicana", labelEn: "Dominican Republic" },
  { value: "RW", labelEs: "Ruanda", labelEn: "Rwanda" },
  { value: "RO", labelEs: "Rumania", labelEn: "Romania" },
  { value: "RU", labelEs: "Rusia", labelEn: "Russia" },
  { value: "SN", labelEs: "Senegal", labelEn: "Senegal" },
  { value: "RS", labelEs: "Serbia", labelEn: "Serbia" },
  { value: "SG", labelEs: "Singapur", labelEn: "Singapore" },
  { value: "ZA", labelEs: "Sudáfrica", labelEn: "South Africa" },
  { value: "SE", labelEs: "Suecia", labelEn: "Sweden" },
  { value: "CH", labelEs: "Suiza", labelEn: "Switzerland" },
  { value: "TH", labelEs: "Tailandia", labelEn: "Thailand" },
  { value: "TW", labelEs: "Taiwán", labelEn: "Taiwan" },
  { value: "TZ", labelEs: "Tanzania", labelEn: "Tanzania" },
  { value: "TN", labelEs: "Túnez", labelEn: "Tunisia" },
  { value: "TR", labelEs: "Turquía", labelEn: "Turkey" },
  { value: "UA", labelEs: "Ucrania", labelEn: "Ukraine" },
  { value: "UG", labelEs: "Uganda", labelEn: "Uganda" },
  { value: "UY", labelEs: "Uruguay", labelEn: "Uruguay" },
  { value: "VE", labelEs: "Venezuela", labelEn: "Venezuela" },
  { value: "VN", labelEs: "Vietnam", labelEn: "Vietnam" },
  { value: "ZM", labelEs: "Zambia", labelEn: "Zambia" },
  { value: "ZW", labelEs: "Zimbabue", labelEn: "Zimbabwe" },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { t, lang } = useLanguage();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cuponAbierto, setCuponAbierto] = useState(false);
  const [cupon, setCupon] = useState("");
  const [cuponAplicado, setCuponAplicado] = useState(false);
  const [descuento, setDescuento] = useState(0);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const [billing, setBilling] = useState<BillingData>({
    nombre: "", apellidos: "", empresa: "", pais: "MX",
    direccion: "", colonia: "", ciudad: "", estado: "Ciudad de México",
    cp: "", telefono: "", email: "",
  });

  const [card, setCard] = useState<CardData>({
    titular: "", numero: "", expiracion: "", cvv: "",
  });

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

  const subtotal = translatedCart.reduce((a, i) => a + i.precio * i.cantidad, 0);
  const iva = (subtotal - descuento) * 0.16;
  const total = subtotal - descuento + iva;

  const formatearPrecio = (p: number) =>
    `MXN ${new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", minimumFractionDigits: 2 }).format(p)}`;

  const tx = t.checkout || {};

  useEffect(() => {
    const savedCart = localStorage.getItem("visuara_cart");
    if (savedCart) {
      try {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCart(parsed.map((item: CartItem) => ({ ...item, cantidad: item.cantidad || 1 })));
        } else router.push("/cart");
      } catch { router.push("/cart"); }
    } else router.push("/cart");

    const sc = localStorage.getItem("visuara_cupon");
    const sd = localStorage.getItem("visuara_descuento");
    if (sc === "aplicado" && sd) { setCuponAplicado(true); setDescuento(parseFloat(sd)); }
  }, [router]);

  useEffect(() => {
    if (cuponAplicado && translatedCart.length > 0) {
      const ns = translatedCart.reduce((a, i) => a + i.precio * i.cantidad, 0);
      const nd = ns * 0.1;
      setDescuento(nd);
      localStorage.setItem("visuara_descuento", nd.toString());
    }
  }, [translatedCart, cuponAplicado]);

  const handleBillingChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setBilling(p => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === "numero") return setCard(p => ({ ...p, numero: value.replace(/\s/g, "").replace(/(\d{4})/g, "$1 ").trim().slice(0, 19) }));
    if (name === "expiracion") {
      const c = value.replace(/\D/g, "").slice(0, 4);
      return setCard(p => ({ ...p, expiracion: c.length >= 3 ? `${c.slice(0, 2)}/${c.slice(2)}` : c }));
    }
    if (name === "cvv") return setCard(p => ({ ...p, cvv: value.replace(/\D/g, "").slice(0, 3) }));
    setCard(p => ({ ...p, [name]: value }));
  };

  const aplicarCupon = () => {
    if (cupon.toLowerCase() === "visuara10" && !cuponAplicado) {
      const d = subtotal * 0.1;
      setDescuento(d); setCuponAplicado(true);
      localStorage.setItem("visuara_cupon", "aplicado");
      localStorage.setItem("visuara_descuento", d.toString());
    }
  };

  const quitarCupon = () => {
    setDescuento(0); setCuponAplicado(false); setCupon("");
    localStorage.removeItem("visuara_cupon");
    localStorage.removeItem("visuara_descuento");
  };

  const validarFormulario = (): boolean => {
    if (!billing.nombre.trim()) { setError(tx.err_name || "El nombre es requerido"); return false; }
    if (!billing.apellidos.trim()) { setError(tx.err_lastname || "Los apellidos son requeridos"); return false; }
    if (!billing.direccion.trim()) { setError(tx.err_address || "La dirección es requerida"); return false; }
    if (!billing.ciudad.trim()) { setError(tx.err_city || "La ciudad es requerida"); return false; }
    if (!billing.cp.trim() || billing.cp.length < 5) { setError(tx.err_zip || "CP debe tener al menos 5 dígitos"); return false; }
    if (!billing.telefono.trim() || billing.telefono.length < 10) { setError(tx.err_phone || "Teléfono debe tener al menos 10 dígitos"); return false; }
    if (!billing.email.trim() || !billing.email.includes("@")) { setError(tx.err_email || "Email no válido"); return false; }
    if (!card.titular.trim()) { setError(tx.err_card_name || "Nombre del titular requerido"); return false; }
    if (card.numero.replace(/\s/g, "").length < 16) { setError(tx.err_card_number || "Tarjeta debe tener 16 dígitos"); return false; }
    if (card.expiracion.length < 5) { setError(tx.err_card_expiry || "Fecha requerida (MM/YY)"); return false; }
    if (card.cvv.length < 3) { setError(tx.err_card_cvv || "CVV debe tener 3 dígitos"); return false; }
    const [m, a] = card.expiracion.split("/");
    const fa = new Date();
    if (parseInt(a) < fa.getFullYear() % 100 || (parseInt(a) === fa.getFullYear() % 100 && parseInt(m) < fa.getMonth() + 1)) {
      setError(tx.err_card_expired || "Tarjeta vencida"); return false;
    }
    return true;
  };

  const procesarPago = async () => {
    setError("");
    if (!validarFormulario()) return;
    setCargando(true);
    try {
      const res = await fetch("/api/octano/crear-pago", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: Math.round(total * 100) / 100, currency: "MXN",
          description: `Compra Visuara - ${translatedCart.length} servicio(s)`,
          customer_name: `${billing.nombre} ${billing.apellidos}`,
          customer_email: billing.email, customer_phone: billing.telefono,
          billing_address: `${billing.direccion} ${billing.colonia}`,
          billing_city: billing.ciudad, billing_state: billing.estado,
          billing_zip: billing.cp, billing_country: billing.pais,
          card_number: card.numero.replace(/\s/g, ""),
          card_expiry: card.expiracion, card_cvc: card.cvv, card_holder: card.titular,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al procesar el pago");

      localStorage.setItem("ultimo_pago", JSON.stringify({ ...data.pago, customer_email: billing.email, customer_name: `${billing.nombre} ${billing.apellidos}`, items: translatedCart, total, subtotal, iva, descuento, fecha: new Date().toISOString() }));
      localStorage.removeItem("visuara_cart");
      localStorage.removeItem("visuara_cupon");
      localStorage.removeItem("visuara_descuento");
      window.dispatchEvent(new Event("cartUpdated"));

      await fetch("/api/send-email", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre: billing.nombre, email: billing.email, telefono: billing.telefono, mensaje: `Compra - ${translatedCart.length} servicio(s) - Total: ${formatearPrecio(total)}`, lang, type: "purchase", items: translatedCart, total, subtotal, iva, descuento, orderId: data.pago.id }),
      });

      router.push("/pagina-exitosa");
    } catch (err: unknown) {
      const mensaje = err instanceof Error ? err.message : (tx.err_payment || "Error al procesar el pago");
      setError(mensaje);
    } finally { setCargando(false); }
  };

  if (translatedCart.length === 0) return (
    <main className="min-h-screen bg-[#fffefa] flex items-center justify-center">
      <div className="text-center"><ShoppingCart className="mx-auto h-16 w-16 text-slate-300" /><p className="mt-4 text-slate-500">{tx.loading || "Cargando carrito..."}</p></div>
    </main>
  );

  return (
    <main className="min-h-screen bg-[#fffefa]">
      <section className="border-b border-[#d9e1dc] bg-[#f8f7f1]">
        <div className="mx-auto max-w-[1180px] px-6 py-6">
          <Link href="/cart" className="group inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-[#327d6c]">
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />{tx.back_to_cart || "Volver al carrito"}
          </Link>
        </div>
      </section>
      <section className="py-12">
        <div className="mx-auto max-w-[1180px] px-6">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-8">
              <div className="border-t border-[#c6d3cc] bg-transparent py-6">
                <button onClick={() => setCuponAbierto(!cuponAbierto)} className="flex w-full items-center justify-between font-heading font-semibold text-slate-700">
                  <span>{tx.coupon_title || "¿Tienes un cupón?"}</span>
                  {cuponAbierto ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                </button>
                {cuponAbierto && (
                  <div className="mt-4 flex items-center gap-2">
                    <input type="text" value={cupon} onChange={e => setCupon(e.target.value)} placeholder={tx.coupon_placeholder || "Código"} disabled={cuponAplicado} className="flex-1 rounded-none border border-[#c6d3cc] px-3 py-2 text-sm focus:border-[#398574] focus:outline-none" />
                    {cuponAplicado ? <button onClick={quitarCupon} className="rounded-none px-3 py-2 text-sm font-semibold text-[#a15d4c] underline underline-offset-4">{tx.remove_coupon || "Quitar"}</button>
                    : <button onClick={aplicarCupon} className="rounded-none bg-[#174d49] px-4 py-2 text-sm font-semibold text-white">{tx.apply_coupon || "Aplicar"}</button>}
                  </div>
                )}
                {cuponAplicado && <p className="mt-2 text-sm font-medium text-emerald-600">{tx.coupon_applied || "¡Cupón aplicado! 10%"}</p>}
              </div>

              <div className="border-t border-[#c6d3cc] bg-transparent py-6">
                <h2 className="font-heading text-xl font-bold text-[#173f3c] mb-6">{tx.billing_title || "Detalles de facturación"}</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div><label className="block text-sm font-semibold text-slate-700">{tx.name || "Nombre"} *</label><input type="text" name="nombre" value={billing.nombre} onChange={handleBillingChange} className="mt-1 w-full rounded-none border border-[#c6d3cc] px-3 py-2.5 text-sm focus:border-[#398574] focus:outline-none" placeholder={tx.name || "Nombre"} /></div>
                  <div><label className="block text-sm font-semibold text-slate-700">{tx.lastname || "Apellidos"} *</label><input type="text" name="apellidos" value={billing.apellidos} onChange={handleBillingChange} className="mt-1 w-full rounded-none border border-[#c6d3cc] px-3 py-2.5 text-sm focus:border-[#398574] focus:outline-none" placeholder={tx.lastname || "Apellidos"} /></div>
                </div>
                <div className="mt-4"><label className="block text-sm font-semibold text-slate-700">{tx.company || "Empresa (opcional)"}</label><input type="text" name="empresa" value={billing.empresa} onChange={handleBillingChange} className="mt-1 w-full rounded-none border border-[#c6d3cc] px-3 py-2.5 text-sm focus:border-[#398574] focus:outline-none" /></div>
                <div className="mt-4"><label className="block text-sm font-semibold text-slate-700">{tx.country || "País"} *</label>
                  <select name="pais" value={billing.pais} onChange={handleBillingChange} className="mt-1 w-full rounded-none border border-[#c6d3cc] px-3 py-2.5 text-sm focus:border-[#398574] focus:outline-none">
                    {paises.map((p) => (
                      <option key={p.value} value={p.value}>{lang === "en" ? p.labelEn : p.labelEs}</option>
                    ))}
                  </select>
                </div>
                <div className="mt-4"><label className="block text-sm font-semibold text-slate-700">{tx.address || "Dirección"} *</label><input type="text" name="direccion" value={billing.direccion} onChange={handleBillingChange} className="mt-1 w-full rounded-none border border-[#c6d3cc] px-3 py-2.5 text-sm focus:border-[#398574] focus:outline-none" placeholder={tx.address_placeholder || ""} /></div>
                <div className="mt-4"><label className="block text-sm font-semibold text-slate-700">{tx.neighborhood || "Colonia (opcional)"}</label><input type="text" name="colonia" value={billing.colonia} onChange={handleBillingChange} className="mt-1 w-full rounded-none border border-[#c6d3cc] px-3 py-2.5 text-sm focus:border-[#398574] focus:outline-none" /></div>
                <div className="mt-4"><label className="block text-sm font-semibold text-slate-700">{tx.city || "Ciudad"} *</label><input type="text" name="ciudad" value={billing.ciudad} onChange={handleBillingChange} className="mt-1 w-full rounded-none border border-[#c6d3cc] px-3 py-2.5 text-sm focus:border-[#398574] focus:outline-none" /></div>
                <div className="mt-4"><label className="block text-sm font-semibold text-slate-700">{tx.state || "Estado"} *</label><select name="estado" value={billing.estado} onChange={handleBillingChange} className="mt-1 w-full rounded-none border border-[#c6d3cc] px-3 py-2.5 text-sm focus:border-[#398574] focus:outline-none">{estadosMexico.map(e => <option key={e}>{e}</option>)}</select></div>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div><label className="block text-sm font-semibold text-slate-700">{tx.zip || "CP"} *</label><input type="text" name="cp" value={billing.cp} onChange={handleBillingChange} className="mt-1 w-full rounded-none border border-[#c6d3cc] px-3 py-2.5 text-sm focus:border-[#398574] focus:outline-none" maxLength={5} /></div>
                  <div><label className="block text-sm font-semibold text-slate-700">{tx.phone || "Teléfono"} *</label><input type="tel" name="telefono" value={billing.telefono} onChange={handleBillingChange} className="mt-1 w-full rounded-none border border-[#c6d3cc] px-3 py-2.5 text-sm focus:border-[#398574] focus:outline-none" placeholder="+52 55 0000 0000" /></div>
                </div>
                <div className="mt-4"><label className="block text-sm font-semibold text-slate-700">{tx.email || "Email"} *</label><input type="email" name="email" value={billing.email} onChange={handleBillingChange} className="mt-1 w-full rounded-none border border-[#c6d3cc] px-3 py-2.5 text-sm focus:border-[#398574] focus:outline-none" placeholder="tu@email.com" /></div>
              </div>

              <div className="border-t border-[#c6d3cc] bg-transparent py-6">
                <div className="flex items-center gap-2 mb-6">
                  <CreditCard className="h-5 w-5 text-[#327d6c]" />
                  <h2 className="font-heading text-xl font-bold text-[#173f3c]">{tx.card_title || "Tarjeta"}</h2>
                  <div className="ml-auto"><Image src="/octano.png" alt="Octano Payments" width={86} height={25} className="h-6 w-auto" /></div>
                </div>
                <div className="space-y-4">
                  <div><label className="block text-sm font-semibold text-slate-700">{tx.card_holder || "Titular"}</label><input type="text" name="titular" value={card.titular} onChange={handleCardChange} className="mt-1 w-full rounded-none border border-[#c6d3cc] px-3 py-2.5 text-sm focus:border-[#398574] focus:outline-none" /></div>
                  <div><label className="block text-sm font-semibold text-slate-700">{tx.card_number || "Número"}</label><input type="text" name="numero" value={card.numero} onChange={handleCardChange} className="mt-1 w-full rounded-none border border-[#c6d3cc] px-3 py-2.5 text-sm focus:border-[#398574] focus:outline-none" placeholder="**** **** **** ****" maxLength={19} /></div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div><label className="block text-sm font-semibold text-slate-700">{tx.card_expiry || "Vencimiento"}</label><input type="text" name="expiracion" value={card.expiracion} onChange={handleCardChange} className="mt-1 w-full rounded-none border border-[#c6d3cc] px-3 py-2.5 text-sm focus:border-[#398574] focus:outline-none" placeholder="MM / YY" maxLength={5} /></div>
                    <div><label className="block text-sm font-semibold text-slate-700">CVV</label><input type="password" name="cvv" value={card.cvv} onChange={handleCardChange} className="mt-1 w-full rounded-none border border-[#c6d3cc] px-3 py-2.5 text-sm focus:border-[#398574] focus:outline-none" placeholder="***" maxLength={3} /></div>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#c6d3cc] bg-transparent py-6">
                <div className="flex items-start gap-3">
                  <Lock className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
                  <p className="text-sm text-slate-500">{tx.privacy_text || "Sus datos se usarán según nuestra"} <Link href="/politica-de-privacidad" className="font-medium text-[#327d6c] hover:underline">{tx.privacy_link || "política de privacidad"}</Link>.</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                <div className="border-t-2 border-[#173f3c] bg-[#f8f7f1] p-6">
                  <h3 className="font-heading text-xl font-bold text-[#173f3c] mb-4">{tx.order_summary || "Tu pedido"}</h3>
                  <div className="space-y-3 mb-4">
                    <div className="hidden sm:grid grid-cols-12 gap-2 text-xs font-bold uppercase text-slate-400 border-b pb-2">
                      <div className="col-span-7">{tx.col_product || "Producto"}</div><div className="col-span-5 text-right">{tx.col_subtotal || "Subtotal"}</div>
                    </div>
                    {translatedCart.map(item => (
                      <div key={item.id} className="grid grid-cols-12 gap-2 text-sm border-b pb-2">
                        <div className="col-span-7 text-slate-600">{item.titulo}{item.cantidad > 1 && <span className="text-slate-400"> × {item.cantidad}</span>}</div>
                        <div className="col-span-5 text-right font-semibold">{formatearPrecio(item.precio * item.cantidad)}</div>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm"><span>{tx.subtotal || "Subtotal"}</span><span>{formatearPrecio(subtotal)}</span></div>
                    {descuento > 0 && <div className="flex justify-between text-sm text-emerald-600"><span>{tx.discount || "Descuento"}</span><span>-{formatearPrecio(descuento)}</span></div>}
                    <div className="flex justify-between text-sm"><span>{tx.tax || "IVA"}</span><span>{formatearPrecio(iva)}</span></div>
                    <div className="border-t pt-2 mt-2 flex justify-between"><span className="font-bold">{tx.total || "Total"}</span><span className="text-xl font-semibold text-[#327d6c]">{formatearPrecio(total)}</span></div>
                  </div>
                </div>
                {error && <div className="rounded-xl bg-red-50 border border-red-200 p-4"><p className="text-sm text-red-700">{error}</p></div>}
                <button onClick={procesarPago} disabled={cargando} className="w-full rounded-none bg-[#174d49] px-6 py-4 font-heading font-semibold text-white transition-colors hover:bg-[#327d6c] disabled:cursor-not-allowed disabled:opacity-50">
                  {cargando ? <span className="flex items-center gap-2"><svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>{tx.processing || "Procesando..."}</span> : (tx.place_order || "Realizar el pedido")}
                </button>
                <div className="flex items-center justify-center gap-2 text-xs text-slate-400"><Shield className="h-4 w-4" /><span>{tx.secure || "Pago seguro por Octano"}</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}