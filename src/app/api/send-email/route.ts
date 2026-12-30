import { NextRequest, NextResponse } from "next/server";
import { sendEmail, buildClientEmailHtml, buildAdminEmailHtml, getAdminEmail } from "@/lib/email";
import es from "@/i18n/es.json";
import en from "@/i18n/en.json";

interface CartItem {
  titulo: string;
  cantidad: number;
  precio: number;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { nombre, email, telefono, mensaje, lang, type, items, total, subtotal, iva, descuento, orderId } = body;

    if (!email) {
      return NextResponse.json({ error: "Email requerido" }, { status: 400 });
    }

    const t = (lang === "en" ? en.email : es.email) as Record<string, string>;

    if (type === "purchase") {
      const formatPrice = (p: number) =>
        new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" }).format(p);

      const itemsHtml = (items as CartItem[])
        ?.map(
          (i) =>
            `<p>${i.titulo} x${i.cantidad} - ${formatPrice(i.precio * i.cantidad)}</p>`
        )
        .join("") || "";

      const clientHtml = `<!DOCTYPE html><html><head><meta charset="UTF-8"></head><body style="font-family:Arial;background:#f9fafb;padding:20px"><div style="max-width:600px;margin:0 auto;background:#fff;border-radius:16px;padding:30px"><h1 style="color:#0d766e">Visuara</h1><h2>${t.purchase_title || "¡Gracias por tu compra!"}</h2><p>${t.client_greeting || "Hola"} <strong>${nombre}</strong>,</p><p>${t.purchase_message || "Tu pedido ha sido procesado."}</p><p><strong>ID:</strong> ${orderId}</p><div style="background:#eaf5ef;padding:15px;border-radius:8px;margin:20px 0"><p style="font-weight:bold">${t.purchase_details || "Detalles"}:</p>${itemsHtml}${descuento > 0 ? `<p>Descuento: -${formatPrice(descuento)}</p>` : ""}<p>IVA: ${formatPrice(iva)}</p><p style="font-size:18px;font-weight:bold">Total: ${formatPrice(total)}</p></div><p style="color:#94a3b8;font-size:12px">${t.client_footer || ""} <a href="mailto:support@visuara.com.mx">support@visuara.com.mx</a></p></div></body></html>`;

      const adminHtml = `<!DOCTYPE html><html><head><meta charset="UTF-8"></head><body style="font-family:Arial;background:#f9fafb;padding:20px"><div style="max-width:600px;margin:0 auto;background:#fff;border-radius:16px;padding:30px"><h1 style="color:#0d766e">Nueva Compra - Visuara</h1><p><strong>Cliente:</strong> ${nombre} (${email})</p><p><strong>Pedido:</strong> ${orderId}</p><p><strong>Total:</strong> ${formatPrice(total)}</p><div style="background:#eaf5ef;padding:15px;border-radius:8px;margin:20px 0">${itemsHtml}</div></div></body></html>`;

      await sendEmail({ to: email, subject: t.purchase_subject || "Confirmación - Visuara", html: clientHtml });
      await sendEmail({ to: getAdminEmail(), subject: `Nueva compra - ${orderId}`, html: adminHtml });
    } else {
      const clientHtml = buildClientEmailHtml(nombre, email, telefono, mensaje, t);
      const adminHtml = buildAdminEmailHtml(nombre, email, telefono, mensaje, t);
      const clientSent = await sendEmail({ to: email, subject: t.client_subject, html: clientHtml });
      const adminSent = await sendEmail({ to: getAdminEmail(), subject: t.admin_subject, html: adminHtml });

      if (!clientSent || !adminSent) {
        return NextResponse.json(
          { error: "No se pudo enviar el correo. Configura el servicio de email e inténtalo de nuevo." },
          { status: 503 }
        );
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error en send-email:", error);
    return NextResponse.json({ error: "Error al enviar emails" }, { status: 500 });
  }
}