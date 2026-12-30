import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { processOctanoPayment } from "@/lib/octano";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const requiredFields = [
      "amount",
      "customer_name",
      "customer_email",
      "card_number",
      "card_expiry",
      "card_cvc",
      "card_holder",
    ];

    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { error: `El campo ${field} es requerido.` },
          { status: 400 }
        );
      }
    }

    const amount = Number(body.amount);
    if (!Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json(
        { error: "El monto del pago no es válido." },
        { status: 400 }
      );
    }

    const [firstName, ...lastNameParts] = String(body.customer_name)
      .trim()
      .split(/\s+/);
    const [month = "", year = ""] = String(body.card_expiry).split("/");
    const result = await processOctanoPayment({
      amount,
      currency: body.currency || "MXN",
      description: body.description || "Compra de servicios Visuara",
      orderId: `VIS-${Date.now()}-${randomUUID().slice(0, 8)}`,
      card: {
        number: String(body.card_number).replace(/\s/g, ""),
        name: String(body.card_holder),
        month,
        year,
        cvv: String(body.card_cvc),
      },
      customer: {
        firstName: firstName || "N/A",
        lastName: lastNameParts.join(" ") || "N/A",
        email: String(body.customer_email),
        phone: String(body.customer_phone || ""),
        address: String(body.billing_address || ""),
        address2: String(body.billing_address2 || ""),
        city: String(body.billing_city || ""),
        state: String(body.billing_state || ""),
        postalCode: String(body.billing_zip || ""),
        country: String(body.billing_country || "MX"),
        company: String(body.company || ""),
      },
      metadata: {
        ip:
          request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
          "127.0.0.1",
      },
    });

    if (!result.success) {
      const status =
        result.error === "not_configured" || result.error === "auth_error"
          ? 503
          : result.error === "token_error"
            ? 502
            : 402;
      return NextResponse.json(
        { error: result.details || "No se pudo procesar el pago.", status: result.status },
        { status }
      );
    }

    return NextResponse.json({
      success: true,
      pago: {
        id: result.orderId || result.reference || result.transactionId,
        status: result.status,
        amount,
        currency: body.currency || "MXN",
        created_at: new Date().toISOString(),
        reference: result.reference,
        transactionId: result.transactionId,
        authorizationNumber: result.authorizationNumber,
      },
      mensaje: "Pago procesado exitosamente.",
    });
  } catch {
    return NextResponse.json(
      { error: "No fue posible procesar el pago. Inténtalo de nuevo." },
      { status: 500 }
    );
  }
}
