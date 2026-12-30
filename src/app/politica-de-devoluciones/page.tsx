"use client";

import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function PoliticaDevolucionesPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  return (
    <main className="min-h-screen bg-linear-to-br from-slate-50 via-white to-teal-50">
      <section className="py-20">
        <div className="mx-auto max-w-[800px] px-6">
          <Link href="/" className="group mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-teal-600">
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            {isEn ? "Back to Home" : "Volver al inicio"}
          </Link>
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-amber-100 to-blue-100">
            <RotateCcw className="h-8 w-8 text-amber-600" />
          </div>
          <h1 className="font-heading text-4xl font-extrabold text-slate-800 sm:text-5xl">
            {isEn ? "REFUND & RETURN POLICY" : "POLÍTICA DE DEVOLUCIONES Y REEMBOLSO"}
          </h1>

          {isEn ? (
            <div className="mt-10 space-y-6 text-slate-600 leading-relaxed">
              <p>All Services marketed on the Visuara Portal have a guarantee that duly covers any dissatisfaction on the part of Clients regarding the Services, once the Clients have received them.</p>
              <p><strong>1. Service Guarantees:</strong> The guarantee will be delivered with the Service and it will establish the conditions, procedures, mechanisms, validity and contact means to make them effective. Notwithstanding the foregoing, Visuara will at all times provide support to Clients in the purchases made to safeguard their rights as consumers.</p>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">1.- EXCHANGES, CANCELLATIONS AND REFUNDS.</h2>
                <p>In the event that Clients, for reasons attributable to Visuara, receive a Service that:</p>
                <p>1. Does not correspond in terms of the characteristics, specifications and other substantial elements under which it was offered on the Portal.</p>
                <p>2. Has a defect of origin attributable to Visuara.</p>
                <p>3. In the event that Visuara: i) does not send the services to the email account indicated by the Client according to their Order; or ii) does not send the proof of purchase transaction to the client&apos;s address according to the Order, Visuara guarantees the Client the right to request a refund under the established terms and conditions.</p>
                <p>Clients may request the exchange or return to Visuara taking into account the following assumptions:</p>
                <p><strong>1. Cancellation by mutual agreement:</strong> In this case, the amount that is still under guarantee may be refunded to the client, that is, the value that has not been released to the professional by the client.</p>
                <p><strong>2. Cancellation with refund to the client:</strong> In this amount, it will be credited to the client&apos;s account registered in Visuara according to the payment method used in the initial transaction. At that time, the client may choose to use the amount as a credit for future services or request a refund to the account.</p>
                <p>If any problem arises with the service, it may be cancelled. In the event that it is the Client who requires the cancellation, they must request it justifying the reason, within a period not exceeding 12 hours. In the case where Visuara finds any impediment to deliver the service for reasons beyond its processes, it will communicate to the client of its impediment within a period of less than 24 hours, and the client may choose another service or request a refund for cancellation.</p>
                <p>In the event of a cancellation with a refund to the client, this amount will be credited to the account or payment method used by the client in Visuara within a period not exceeding 24 hours. At that time, the client may choose to use the amount as credit in future contracts or request a refund.</p>
                <p>The following information also applies to cases where clients add credit to their account.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">2.- CLIENT RESPONSIBILITIES.</h2>
                <p>The Client must adhere to the payment procedure established by Visuara. In the event that the Client transfers funds to Visuara and subsequently requests a cancellation through an external financial entity before contacting Visuara, the Client will assume the costs associated with said cancellation.</p>
                <p>Visuara informs the Client that any cost derived from the processing of the refund will be exclusively borne by the Client, being deducted from the total amount to be refunded.</p>
                <p>To request a refund, the Client must complete and send a Refund Form to support@visuara.com.mx, using the email address associated with their account at Visuara.</p>
                <p>The evaluation of the refund request by Visuara will begin only after verifying the identity of the Client on the Platform.</p>
                <p>Visuara will process the Client&apos;s Refund Form as soon as reasonably possible, considering the workload and the reasons for the refund. In any case, Visuara will inform the Client about the result of their request. The Client may also contact the support department, available 24 hours a day, 7 days a week, to obtain updates.</p>
                <p><strong>Note:</strong> Visuara requests to please take into account that the submission of the Refund Form does not guarantee the approval of the request.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">3.- WHEN REFUND IS NOT APPLICABLE.</h2>
                <p>Refunds will not be issued if the Client has received the contracted services and these have been delivered to their full satisfaction as specified in their Order. In the event that the Client decides to retract and return the service received, Visuara will not be in a position to process a refund, since the delivery of the agreed service has been fulfilled.</p>
                <p>If the payment was made more than 180 days ago and the payment processor no longer allows the refund (this period varies between 180 and 365 days depending on the processor), the refund will be made using the refund information provided by the Client, provided that it is confirmed that the data corresponds to the original holder of the purchase.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">4. ABOUT CHARGEBACKS.</h2>
                <p>Visuara requests that the Client contact its Support department through the email: support@visuara.com.mx to resolve any problem related to the Orders before requesting a chargeback. This requirement does not affect the rights or claims that the Client may have with their corresponding bank or financial institution.</p>
                <p>Visuara will investigate the chargeback requests submitted by the Client and will coordinate with the Client&apos;s bank or financial institution according to the indications of the pertinent institutions.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">5.- ABOUT THE REFUND.</h2>
                <p>Visuara makes available to the Client the refund option, where, if applicable, if the Client decides to request a refund, it will be processed using the same payment method used in the original transaction.</p>
                <p><strong>1. Credit card payments:</strong> For payments made with a credit card in the last 15 to 30 days, the refund will be made to the same card.</p>
                <p><strong>2. Debit card payments:</strong> For payments made with a debit card in the last 10 to 15 days, the refund will be made to the same card.</p>
                <p><strong>Note:</strong> In the event that the payment method used has been cancelled or replaced, the client must contact their service provider to verify how the refund will be processed. According to our procedure, the refund information will be sent to the card issuer.</p>
                <p>It is important to note that, in all cases, the costs associated with the withdrawal of funds by any method are the responsibility of the client. Visuara will not be responsible for these costs under any circumstances.</p>
                <p>Whenever a refund is requested, Visuara will refund the total amount that clients have as a guarantee on a service requested on the Portal.</p>
                <p>It is important to remember that refunds are only possible in fixed amount projects or personalized quotes.</p>
                <p>Regarding the Refund request, the process will be managed by Visuara within the next 24 business hours after receiving the refund request (see instructions above).</p>
                <p>The refund method will be the same payment method originally used.</p>
                <p>Refunds to credit cards generally take longer to process than refunds to debit cards. However, in exceptional cases, they may be faster, although they will never exceed 30 business days.</p>
              </div>
            </div>
          ) : (
            <div className="mt-10 space-y-6 text-slate-600 leading-relaxed">
              <p>Todos los Servicios comercializados en el Portal de Visuara cuentan con una garantía que cubre debidamente la inconformidad por parte de los Clientes respecto a los Servicios, una vez que los Clientes los hayan recibido.</p>
              <p><strong>1. Garantías de los Servicios:</strong> La garantía se entregará con el Servicio y en ella se establecerán las condiciones, procedimientos, mecanismos, vigencia y medios de contacto para hacerlas efectivas. No obstante lo anterior, Visuara en todo momento brindará apoyo a los Clientes en las compras realizadas para salvaguardar sus derechos como consumidores.</p>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">1.- CAMBIOS, CANCELACIONES Y REEMBOLSO.</h2>
                <p>En caso de que los Clientes por causas imputables a Visuara reciban un Servicio que:</p>
                <p>1. No corresponda en cuanto a la características, especificaciones y demás elementos sustanciales bajo los cuales se haya ofrecido en el Portal.</p>
                <p>2. Cuente con algún defecto de origen imputable a Visuara.</p>
                <p>3. En caso de que Visuara: i) no envíe los servicios a la cuenta de correo electrónico que ha indicado el Cliente de acuerdo con su Pedido; o ii) no envíe el comprobante de la operación de compra a la dirección del cliente de acuerdo con el Pedido, Visuara le garantiza al Cliente que tiene derecho a solicitar un reembolso bajo los términos y condiciones establecidos.</p>
                <p>Los Clientes podrán solicitar el cambio o la devolución a Visuara tomando en cuenta los siguientes supuestos:</p>
                <p><strong>1. Cancelación por mutuo acuerdo:</strong> En este caso, el monto que aún está en garantía puede ser reembolsado al cliente, es decir, el valor que no ha sido liberado al profesional por el cliente.</p>
                <p><strong>2. Cancelación con reembolso al cliente:</strong> En este monto se acreditará a la cuenta del cliente registrada en Visuara de acuerdo con el método de pago utilizado en la transacción inicial. En ese momento, el cliente puede optar por usar el monto como crédito a favor para futuros servicios o solicitar un reembolso en cuenta.</p>
                <p>Si surge algún problema con el servicio, este puede ser cancelado. En caso de que sea el Cliente quien requiera la cancelación, este deberá solicitarla justificando motivo, en un plazo no mayor a 12 horas. Para el caso en donde Visuara encuentre algún impedimento para entregar el servicio por causas ajenas a sus procesos, este comunicará al cliente de su impedimento en un plazo menor a 24 horas, pudiendo el cliente definirse por otro servicio o solicitar el reembolso por cancelación.</p>
                <p>En caso de una cancelación con reembolso al cliente, este monto se acreditará a la cuenta o método de pago utilizado por el cliente en Visuara en un plazo no mayor a las 24 horas. En ese momento, el cliente puede optar por usar el monto como crédito en futuros contratos o solicitar un reembolso.</p>
                <p>La siguiente información también se aplica a los casos en que los clientes agregan crédito a su cuenta.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">2.- RESPONSABILIDADES DEL CLIENTE.</h2>
                <p>El Cliente debe adherirse al procedimiento de pago establecido por Visuara. En caso de que el Cliente transfiera fondos a Visuara y posteriormente solicite una cancelación a través de una entidad financiera externa antes de comunicarse con Visuara, el Cliente asumirá los costos asociados a dicha cancelación.</p>
                <p>Visuara informa al Cliente que cualquier costo derivado del procesamiento del reembolso será exclusivamente a cargo del Cliente, siendo estos deducidos del monto total a reembolsar.</p>
                <p>Para solicitar un reembolso, el Cliente debe completar y enviar un Formulario de Reembolso a support@visuara.com.mx, utilizando la dirección de correo electrónico asociada a su cuenta en Visuara.</p>
                <p>La evaluación de la solicitud de reembolso por parte de Visuara comenzará únicamente después de verificar la identidad del Cliente en la Plataforma.</p>
                <p>Visuara procesará el Formulario de Reembolso del Cliente tan pronto como sea razonablemente posible, considerando la carga de trabajo y los motivos del reembolso. En cualquier caso, Visuara informará al Cliente sobre el resultado de su solicitud. El Cliente también puede contactar al departamento de soporte, disponible las 24 horas del día, los 7 días de la semana, para obtener actualizaciones.</p>
                <p><strong>Nota:</strong> Visuara solicita de favor tomar en cuenta que la presentación del Formulario de Reembolso no garantiza la aprobación de la solicitud.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">3.- CUANDO NO ES APLICABLE EL REEMBOLSO.</h2>
                <p>Los reembolsos no serán emitidos si el Cliente ha recibido los servicios contratados y estos han sido entregados a su entera satisfacción según lo especificado en su Pedido. En caso de que el Cliente decida retractarse y devolver el servicio recibido, Visuara no estará en posición de procesar un reembolso, ya que se ha cumplido con la entrega del servicio acordado.</p>
                <p>Si el pago se realizó hace más de 180 días y el procesador de pagos no permite ya el reembolso (este período varía entre 180 y 365 días según el procesador), el reembolso se efectuará utilizando la información de reembolso proporcionada por el Cliente, siempre que se confirme que los datos corresponden al titular original de la compra.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">4. SOBRE LAS DEVOLUCIONES DE CARGOS.</h2>
                <p>Visuara solicita que el Cliente se comunique con su departamento de Soporte a través del correo electrónico: support@visuara.com.mx para resolver cualquier problema relacionado con los Pedidos antes de solicitar una devolución de cargos. Este requisito no afecta los derechos o reclamaciones que el Cliente pueda tener con su banco o institución financiera correspondiente.</p>
                <p>Visuara investigará las solicitudes de devolución de cargos presentadas por el Cliente y se coordinará con el banco o institución financiera del Cliente según las indicaciones de las instituciones pertinentes.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">5.- SOBRE EL REEMBOLSO.</h2>
                <p>Visuara pone a disposición del Cliente la opción de reembolso, donde en su caso, si el Cliente decide solicitar un reembolso, este se procesará utilizando el mismo método de pago empleado en la transacción original.</p>
                <p><strong>1. Pagos con tarjeta de crédito:</strong> Para los pagos realizados con tarjeta de crédito en los últimos de 15 a 30 días, el reembolso se hará a la tarjeta misma.</p>
                <p><strong>2. Pagos con tarjeta de débito:</strong> Para los pagos realizados con tarjeta de crédito en los últimos de 10 a 15 días, el reembolso se hará a la tarjeta misma.</p>
                <p><strong>Nota:</strong> En caso de que el método de pago utilizado haya sido cancelado o reemplazado, el cliente deberá ponerse en contacto con su proveedor de servicios para verificar cómo se procesará el reembolso. Según nuestro procedimiento, la información del reembolso se enviará al emisor de la tarjeta.</p>
                <p>Es importante destacar que, en todos los casos, los costos asociados con el retiro de fondos mediante cualquier método son responsabilidad del cliente. Visuara no se hará responsable de estos costos en ninguna circunstancia.</p>
                <p>Siempre que se solicite un reembolso, Visuara reembolsará el monto total que los clientes tienen como garantía sobre un servicio solicitado en el Portal.</p>
                <p>Es importante recordar que los reembolsos solo son posibles en proyectos de monto fijo o cotización personalizada.</p>
                <p>En cuanto a la solicitud del Reembolso, el proceso será gestionado por Visuara en las siguientes 24 horas hábiles después de recibir la solicitud de reembolso (consulte las instrucciones anteriores).</p>
                <p>El método de reembolso será el mismo método de pago utilizado originalmente.</p>
                <p>Los reembolsos a tarjetas de crédito generalmente se procesan en un plazo más largo que los reembolsos a tarjetas de débito. Sin embargo, en casos excepcionales, pueden ser más rápidos, aunque nunca superarán los 30 días hábiles.</p>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}