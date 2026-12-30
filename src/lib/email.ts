const RESEND_API_KEY = process.env.RESEND_API_KEY || "";
const EMAIL_FROM = process.env.EMAIL_FROM || "";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "";

interface SendEmailParams {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail({ to, subject, html }: SendEmailParams): Promise<boolean> {
  if (!RESEND_API_KEY) {
    console.warn("⚠️ RESEND_API_KEY no configurada. Email no enviado.");
    return false;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: EMAIL_FROM,
        to,
        subject,
        html,
      }),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      console.error("❌ Error al enviar email:", error);
      return false;
    }

    console.log("✅ Email enviado a:", to);
    return true;
  } catch (error) {
    console.error("❌ Error al enviar email:", error);
    return false;
  }
}

export function buildClientEmailHtml(
  nombre: string,
  email: string,
  telefono: string,
  mensaje: string,
  t: Record<string, string>
): string {
  const title = t.client_title || "¡Gracias por contactarnos!";
  const greeting = t.client_greeting || "Hola";
  const message = t.client_message || "Hemos recibido tu mensaje correctamente. Nuestro equipo se pondrá en contacto contigo en menos de 24 horas hábiles.";
  const details = t.client_details || "Detalles de tu mensaje";
  const nameLabel = t.client_name || "Nombre";
  const emailLabel = t.client_email || "Email";
  const phoneLabel = t.client_phone || "Teléfono";
  const textLabel = t.client_text || "Mensaje";
  const footer = t.client_footer || "Este es un correo automático, por favor no respondas a este mensaje. Si necesitas contactarnos, escribe a";

  return `
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"></head>
<body style="font-family: Arial, sans-serif; background: #f9fafb; padding: 20px;">
  <div style="max-width: 600px; margin: 0 auto; background: #fff; border-radius: 16px; padding: 30px; box-shadow: 0 2px 10px rgba(0,0,0,0.05);">
    <div style="text-align: center; margin-bottom: 20px;">
      <h1 style="color: #0d766e; font-size: 24px;">Visuara</h1>
    </div>
    <h2 style="color: #1e293b;">${title}</h2>
    <p style="color: #475569;">${greeting} <strong>${nombre}</strong>,</p>
    <p style="color: #475569;">${message}</p>
    <div style="background: #eaf5ef; border-left: 4px solid #0d766e; padding: 15px; margin: 20px 0; border-radius: 8px;">
      <p style="color: #0d766e; font-weight: bold; margin: 0 0 10px;">${details}:</p>
      <p style="margin: 5px 0; color: #475569;"><strong>${nameLabel}:</strong> ${nombre}</p>
      <p style="margin: 5px 0; color: #475569;"><strong>${emailLabel}:</strong> ${email}</p>
      <p style="margin: 5px 0; color: #475569;"><strong>${phoneLabel}:</strong> ${telefono}</p>
      <p style="margin: 5px 0; color: #475569;"><strong>${textLabel}:</strong> ${mensaje}</p>
    </div>
    <p style="color: #94a3b8; font-size: 12px; margin-top: 20px;">${footer} <a href="mailto:support@visuara.com.mx" style="color: #0d766e;">support@visuara.com.mx</a></p>
  </div>
</body>
</html>`;
}

export function buildAdminEmailHtml(
  nombre: string,
  email: string,
  telefono: string,
  mensaje: string,
  t: Record<string, string>
): string {
  const title = t.admin_title || "Nuevo mensaje de contacto";
  const message = t.admin_message || "Se ha recibido un nuevo mensaje desde el formulario de contacto.";
  const details = t.admin_details || "Datos del contacto";
  const nameLabel = t.client_name || "Nombre";
  const emailLabel = t.client_email || "Email";
  const phoneLabel = t.client_phone || "Teléfono";
  const textLabel = t.client_text || "Mensaje";

  return `
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"></head>
<body style="font-family: Arial, sans-serif; background: #f9fafb; padding: 20px;">
  <div style="max-width: 600px; margin: 0 auto; background: #fff; border-radius: 16px; padding: 30px; box-shadow: 0 2px 10px rgba(0,0,0,0.05);">
    <div style="text-align: center; margin-bottom: 20px;">
      <h1 style="color: #0d766e; font-size: 24px;">Visuara</h1>
    </div>
    <h2 style="color: #1e293b;">${title}</h2>
    <p style="color: #475569;">${message}</p>
    <div style="background: #eaf5ef; border-left: 4px solid #0d766e; padding: 15px; margin: 20px 0; border-radius: 8px;">
      <p style="color: #0d766e; font-weight: bold; margin: 0 0 10px;">${details}:</p>
      <p style="margin: 5px 0; color: #475569;"><strong>${nameLabel}:</strong> ${nombre}</p>
      <p style="margin: 5px 0; color: #475569;"><strong>${emailLabel}:</strong> ${email}</p>
      <p style="margin: 5px 0; color: #475569;"><strong>${phoneLabel}:</strong> ${telefono}</p>
      <p style="margin: 5px 0; color: #475569;"><strong>${textLabel}:</strong> ${mensaje}</p>
    </div>
    <p style="color: #94a3b8; font-size: 12px; margin-top: 20px;">Visuara - Sistema de notificaciones</p>
  </div>
</body>
</html>`;
}

export function getAdminEmail(): string {
  return ADMIN_EMAIL || "support@visuara.com.mx";
}