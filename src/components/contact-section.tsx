"use client";

import { useState } from "react";
import { Globe2, Mail, Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function ContactSection() {
  const { t, lang } = useLanguage();
  const [formData, setFormData] = useState({ nombre: "", email: "", telefono: "", mensaje: "" });
  const [status, setStatus] = useState<"idle" | "enviando" | "exito" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("enviando");

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, lang }),
      });
      if (!response.ok) throw new Error("No se pudo enviar el mensaje.");

      setStatus("exito");
      setFormData({ nombre: "", email: "", telefono: "", mensaje: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const inputClass = "mt-1 w-full border-0 border-b border-white/25 bg-transparent px-0 py-3 text-[15px] text-white placeholder:text-white/40 outline-none transition-colors focus:border-[#f1aa7e] focus:ring-0";

  return (
    <section id="contacto" className="relative isolate overflow-hidden bg-[#173f3c] py-20 text-white sm:py-28">
      <svg className="pointer-events-none absolute -right-24 top-0 h-full w-[54%] opacity-[.12]" viewBox="0 0 700 600" fill="none" aria-hidden="true">
        <path d="M698 50C523 10 352 85 289 230c-53 122-5 247 126 286 90 27 178 13 284-52" stroke="#b9f0d3" strokeWidth="1.4" />
        <path d="M700 126C555 93 426 150 382 260c-43 106 8 199 114 225 68 17 130 8 203-30" stroke="#f1aa7e" strokeWidth="1.4" />
        <circle cx="289" cy="230" r="5" fill="#f1aa7e" />
        <circle cx="496" cy="485" r="5" fill="#b9f0d3" />
      </svg>

      <div className="relative mx-auto grid max-w-[1180px] gap-14 px-6 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
        <div className="max-w-lg">
          <p className="mb-6 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.22em] text-[#b9f0d3]">
            <span className="h-px w-8 bg-[#f1aa7e]" />
            {lang === "en" ? "Let’s start a conversation" : "Empecemos por conversar"}
          </p>
          <h2 className="font-heading text-3xl font-semibold leading-[1.12] tracking-[-.035em] text-white sm:text-4xl lg:text-[2.8rem]">
            {t.contact.title}{" "}
            <span className="text-[#b9f0d3]">{t.contact.title_highlight}</span>{" "}
            {t.contact.title_end}
          </h2>
          <p className="mt-6 max-w-md text-base leading-[1.85] text-white/70 sm:text-lg">
            {t.contact.description}
          </p>

          <div className="mt-12 space-y-5 border-t border-white/15 pt-6">
            <a href="mailto:support@visuara.com.mx" className="group flex items-center gap-4 text-white/80 transition-colors hover:text-white">
              <Mail className="h-4 w-4 text-[#b9f0d3]" strokeWidth={1.6} />
              <span className="text-sm">support@visuara.com.mx</span>
              <span className="ml-auto text-[#f1aa7e] transition-transform group-hover:translate-x-1">↗</span>
            </a>
            <a href="https://visuara.com.mx" className="group flex items-center gap-4 text-white/80 transition-colors hover:text-white">
              <Globe2 className="h-4 w-4 text-[#b9f0d3]" strokeWidth={1.6} />
              <span className="text-sm">visuara.com.mx</span>
              <span className="ml-auto text-[#f1aa7e] transition-transform group-hover:translate-x-1">↗</span>
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="relative grid gap-x-8 gap-y-6 sm:grid-cols-2">
          <div>
            <label htmlFor="nombre" className="block text-[11px] font-semibold uppercase tracking-[.16em] text-white/65">{t.contact.form_name}</label>
            <input type="text" id="nombre" name="nombre" value={formData.nombre} onChange={handleChange} required className={inputClass} placeholder={t.contact.form_name_placeholder} />
          </div>
          <div>
            <label htmlFor="email" className="block text-[11px] font-semibold uppercase tracking-[.16em] text-white/65">{t.contact.form_email}</label>
            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className={inputClass} placeholder={t.contact.form_email_placeholder} />
          </div>
          <div>
            <label htmlFor="telefono" className="block text-[11px] font-semibold uppercase tracking-[.16em] text-white/65">{t.contact.form_phone}</label>
            <input type="tel" id="telefono" name="telefono" value={formData.telefono} onChange={handleChange} required className={inputClass} placeholder={t.contact.form_phone_placeholder} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="mensaje" className="block text-[11px] font-semibold uppercase tracking-[.16em] text-white/65">{t.contact.form_message}</label>
            <textarea id="mensaje" name="mensaje" value={formData.mensaje} onChange={handleChange} required rows={3} className={`${inputClass} resize-y`} placeholder={t.contact.form_message_placeholder} />
          </div>
          <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
            <button type="submit" disabled={status === "enviando"} className="inline-flex items-center gap-3 bg-[#b9f0d3] px-6 py-3.5 text-sm font-semibold text-[#173f3c] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60">
              {status === "enviando" ? t.contact.form_sending : t.contact.form_submit}
              {status !== "enviando" && <Send className="h-4 w-4" strokeWidth={1.8} />}
            </button>
            {status === "exito" && <p role="status" className="text-sm text-[#b9f0d3]">{t.contact.form_success}</p>}
            {status === "error" && <p role="alert" className="text-sm text-[#f3b395]">{t.contact.form_error}</p>}
          </div>
        </form>
      </div>
    </section>
  );
}
