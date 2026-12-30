import { NextRequest, NextResponse } from "next/server";

const WEBHOOK_SECRET = "Whve3O2UWjl2FUMP6WLX9shry5Yi6PNxT/lL+z3z1";

export async function POST(request: NextRequest) {
  try {
    const signature = request.headers.get("x-octano-signature");

    if (!signature || signature !== WEBHOOK_SECRET) {
      return NextResponse.json({ error: "Firma inválida" }, { status: 401 });
    }

    const body = await request.json();

    // Aquí procesarás el webhook (actualizar BD, enviar email, etc.)
    console.log("Webhook recibido:", body);

    // Ejemplo de eventos:
    // payment.completed -> Pago exitoso
    // payment.failed -> Pago fallido
    // payment.refunded -> Reembolso

    switch (body.event) {
      case "payment.completed":
        // TODO: Actualizar estado del pedido en BD
        // TODO: Enviar email de confirmación
        break;
      case "payment.failed":
        // TODO: Notificar al admin
        break;
      default:
        console.log("Evento no manejado:", body.event);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Error en webhook:", error);
    return NextResponse.json(
      { error: "Error interno" },
      { status: 500 }
    );
  }
}