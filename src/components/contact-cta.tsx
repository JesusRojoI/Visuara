"use client";

import { useState } from "react";

export function ContactCTA() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    telefono: "",
    mensaje: "",
  });

  const update =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ nombre: "", email: "", telefono: "", mensaje: "" });
    setTimeout(() => setSent(false), 4000);
  };

  const inputClass =
    "w-full rounded-lg border border-black/15 bg-white px-4 py-3.5 text-[15px] text-ink placeholder:text-ink/55 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20";

  return (
    <section id="contacto" className="bg-white px-5 py-16 md:py-24">
      <div className="relative mx-auto max-w-[860px]">
        <div className="rounded-[26px] bg-sky-soft px-6 py-12 shadow-hard-lg sm:px-12 md:px-16 md:py-16">
          <h2 className="text-center font-heading text-[34px] font-bold leading-[1.1] text-ink sm:text-[44px]">
            Impulsa tus ventas con Visuara hoy
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-[16px] font-semibold text-ink/80">
            Descubre cómo nuestras estrategias de análisis de rendimiento de
            ventas pueden optimizar tus procesos.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <input
              className={inputClass}
              placeholder="Nombre"
              value={form.nombre}
              onChange={update("nombre")}
              required
            />
            <input
              className={inputClass}
              type="email"
              placeholder="Correo electrónico"
              value={form.email}
              onChange={update("email")}
              required
            />
            <input
              className={inputClass}
              placeholder="Número telefónico"
              value={form.telefono}
              onChange={update("telefono")}
            />
            <textarea
              className={`${inputClass} min-h-[150px] resize-y`}
              placeholder="Mensaje"
              value={form.mensaje}
              onChange={update("mensaje")}
            />
            <div className="flex items-center justify-end gap-4">
              {sent && (
                <span className="text-sm font-semibold text-brand-dark">
                  ¡Mensaje enviado! Te contactaremos pronto.
                </span>
              )}
              <button
                type="submit"
                className="tracking-button rounded-lg bg-ink px-8 py-3 font-heading text-sm font-semibold uppercase text-white transition-transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Enviar
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
