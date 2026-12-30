"use client";

import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function TerminosCondicionesPage() {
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
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-emerald-100 to-teal-100">
            <FileText className="h-8 w-8 text-emerald-600" />
          </div>
          <h1 className="font-heading text-4xl font-extrabold text-slate-800 sm:text-5xl">
            {isEn ? "TERMS & CONDITIONS" : "TÉRMINOS Y CONDICIONES"}
          </h1>

          {isEn ? (
            <div className="mt-10 space-y-6 text-slate-600 leading-relaxed">
              <p>Welcome to visuara.com.mx (the &ldquo;Portal&rdquo;), operated under the Visuara name. These terms describe the conditions for browsing the Portal and purchasing the services offered here. The legal entity operating the Portal and its registered address must be confirmed before these terms are published.</p>
              <p>By using the Portal to purchase the Services, you as an individual or legal entity (hereinafter the &ldquo;Client&rdquo; or &ldquo;Clients&rdquo;) adhere to the points established in this Terms and Conditions Agreement (hereinafter the &ldquo;Terms&rdquo;). Visuara and the Client together will be referred to as the &ldquo;Parties.&rdquo; Therefore, the Parties acknowledge and accept the following:</p>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">DEFINITIONS</h2>
                <p><strong>1.- Client(s):</strong> The individual or legal entity that acquires or enjoys as the final recipient of the Services.</p>
                <p><strong>2.- Visuara:</strong> Is the provider of the Information System contained in the website or e-commerce portal under the domain visuara.com.mx.</p>
                <p><strong>3.- The Portal:</strong> Is the e-commerce portal used to generate, send, receive, archive or otherwise process data messages in order to commercialize the Services based on Article 89 of the Commerce Code.</p>
                <p><strong>4.- User:</strong> Individual or legal entity that only consults and/or uses the Portal to obtain information about the Services.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">1.- PURPOSE.</h2>
                <p>These Terms regulate the conditions of use of the Portal, as well as the general terms for the commercialization of the Services that Clients and Users must observe.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">2.- CONSENT AND ACCEPTANCE OF THE TERMS.</h2>
                <p>To access the Portal and carry out any transaction, Clients confirm that they know the content and scope of the Terms, which is why Clients understand that the Terms are mandatory and binding. By clicking the purchase button, Clients accept the terms and conditions described in the Terms clause, so if they do not agree with the provisions of the Terms, Clients must refrain from using the Portal.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">3.- CAPACITY TO USE THE PORTAL.</h2>
                <p>The use of the Portal, as well as the commercialization and sale of the Services, will only be available to those with legal capacity to contract, through themselves or through the corresponding guardian or legal representative. If you are using the Portal as a legal entity (company or entity), you must be authorized by it to carry out transactions on behalf of said entity on the Portal.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">4.- USE OF THE PORTAL.</h2>
                <p>Clients may only use the Portal for the commercialization of the Services and undertake to refrain from using it for illegal purposes or contrary to the provisions of the Terms, that are harmful to the rights or interests of third parties, or that may in any way damage, cyber-attack, disable and/or hack with the purpose of overloading or deteriorating the Portal and/or the Services. It is the responsibility of Clients to verify the HTTPS security certificate of the domain visuara.com.mx in order to confirm the authenticity of the site they visit.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">5.- INDEMNIFICATION FOR MISUSE OF THE PORTAL.</h2>
                <p>If either Party misuses the Portal and causes damage or harm to the other, the affected party shall be indemnified and held harmless from all liability.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">6.- SERVICE CHARACTERISTICS.</h2>
                <p>Before purchasing the Services on the Portal, Clients must consult the Features and Description section of the Services to learn in greater detail the specifications and qualities thereof. In case of any doubt regarding the characteristics of the Services, Clients may request more information through the different customer service contact means of Visuara.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">7.- SERVICE AVAILABILITY.</h2>
                <p>The availability and delivery of the Services will be visible at the time of purchase and before completing it. Additionally, once the purchase is completed, Clients may check the delivery date in their email.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">8.- SERVICE DELIVERY.</h2>
                <p>For everything related to the time and form of delivery of the Services, the provisions of the following subsections must be observed:</p>
                <p><strong>• Delivery Time:</strong> The delivery time of the Services will be determined based on their nature, as well as the form of payment, so Clients will be informed of this information from the moment the product is consulted or during the purchase process and before completing it. Therefore, Clients acknowledge and accept that before making the purchase of the Services on the Portal, they will previously approve the delivery date that the Portal informs, before completing the purchase.</p>
                <p><strong>• Delivery Methods:</strong> Delivery may be as follows:</p>
                <p><strong>1. Digital and Immediate:</strong> The Services will be delivered digitally and instantly. Clients will receive access to the service through email with download links.</p>
                <p><strong>2. Scheduled:</strong> Some Services may require prior scheduling for their execution.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">9.- PAYMENT METHODS.</h2>
                <p>For the purposes of the Portal, in order to carry out transactions related to the purchase of the Services, Clients are obliged to have a credit or debit card issued by a legally constituted banking institution in accordance with Mexican laws, authorizing the User to charge for the services of their choice.</p>
                <p><strong>• Accepted Payment Methods:</strong> For the purchase of the Services on the Portal, any of the following payment methods are accepted:</p>
                <p>1. Credit and/or Debit Cards authorized by Visa, MasterCard or American Express.</p>
                <p><strong>• Payment Method Failures:</strong> In the event of failures to process the purchase of the Services on the Portal, Clients will be notified immediately about the failure and consequently the impediment to process their payment. If the failures arise from transactions or purchases made with credit and/or debit cards, Clients must contact the issuer of their Cards.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">10.- SERVICE PRICING.</h2>
                <p>Once Clients select the Services on the Portal, the total amount to be paid, the form of payment and, where applicable, the applicable promotions may be viewed. The Portal will direct Clients to the link where the data and payment method must be entered in order to process the purchase. All prices on the Portal are in national currency (Mexican pesos) and include the corresponding taxes. Clients are advised to review the summary of their transaction before completing the purchase, to verify the amount or price to be paid and other costs and/or charges of the Services.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">11.- INTELLECTUAL PROPERTY RIGHTS.</h2>
                <p>The copyright and/or industrial property rights over the content, organization, compilation, information, magnetic or electronic transfers, digital conversion, logos, photographs, images, programs, applications, or in general any information contained or published on the Portal, are duly protected in favor of Visuara or where appropriate in favor of its Affiliates, Suppliers and/or their respective owners, in accordance with applicable legislation on copyright and/or industrial property.</p>
                <p>Therefore, Clients are expressly prohibited from modifying, altering or deleting, whether in whole or in part, the notices, brands, trade names, signs, advertisements, logos or in general any indication referring to the ownership of information contained on the Portal.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">12.- PRIVACY OF CLIENT AND USER INFORMATION.</h2>
                <p>By browsing the Portal, Clients accept the content and treatment established by Visuara&apos;s Privacy Notice. Clients can consult the Privacy Notice within the same Portal, which applies to the commercialization of the Services on the Portal.</p>
                <p>Clients may exercise any of the rights of access, rectification, cancellation or opposition (&ldquo;ARCO RIGHTS&rdquo;), as well as revoke their consent for the processing of their personal data, by sending an email to support@visuara.com.mx where they will be attended in a timely manner.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">13.- PREVENTION OF ILLICIT PROCEEDS OPERATIONS.</h2>
                <p>In order to prevent acts or operations with illicit proceeds, Clients acknowledge and accept that they will act at all times in compliance with the precepts and indications established by the Federal Law for the Prevention and Identification of Operations with Illicit Proceeds. Likewise, Clients must comply, if applicable, with all the obligations of identification and reporting of vulnerable activities provided for in the law itself.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">14.- COMMUNICATION BETWEEN CLIENTS AND Visuara.</h2>
                <p>When Clients use the Portal or send an email, by virtue of the commercialization of the Services, Clients acknowledge and accept that they will be communicating electronically with Visuara, so they may receive electronic communications from Visuara in various forms.</p>
                <p>Therefore, Visuara must inform Clients in a timely manner, so that they can receive and apply in accordance with the promotions, offers, messages and other notifications that are sent or communicated by electronic means, in the interest of providing legal formality to the communications made and generated by the use of the Portal.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">15.- CLARIFICATION AND COMPLAINT MECHANISMS.</h2>
                <p>Visuara, committed to Clients and their families, makes available the following contact means to achieve an amicable settlement, due to possible conflicts that may arise from the purchase of the Services and the use of the Portal. Therefore, Clients may contact Visuara through the email support@visuara.com.mx. Visuara must respond in writing to Clients within a maximum period of 72 business hours after the submission of the request made. The corresponding response must be issued to the email address that the Client provided for this purpose.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">16.- FORCE MAJEURE.</h2>
                <p>The Parties shall not be liable in an event of force majeure affecting the Portal&apos;s systems and/or processes, nor shall they be obliged to pay compensation for any type of failure, loss or damage arising from the unavailability of the Services due to a force majeure event.</p>
                <p>Likewise, in the event of a declaration of force majeure issued by a competent authority or government body due to the spread of a disease, epidemic or pandemic, Visuara shall not be liable for the lack or delay in the delivery of the Services due to the impact on mobility, economy or work, whether in Mexico and/or abroad.</p>
                <p>Therefore, Visuara and the Clients may temporarily suspend in some cases the application of the terms and conditions established in the Terms due to the force majeure event in question. Notwithstanding the foregoing, Visuara will make its best efforts to notify in a timely manner and as soon as possible, said event by any means, whether physical and/or electronic, the way in which it will be resuming operations to fulfill the purpose of the Terms. Likewise, Clients must communicate in a timely manner to Visuara through the established communication channels, any circumstance arising from the force majeure event that prevents them from complying with these Terms.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">17.- JURISDICTION AND COMPETENCE.</h2>
                <p>The Federal Consumer Protection Agency is competent in the administrative route to resolve any controversy that arises regarding the interpretation or compliance with this contract.</p>
                <p>The applicable law and jurisdiction must be defined based on the operating entity and relevant regulations before these terms are published.</p>
              </div>
            </div>
          ) : (
            <div className="mt-10 space-y-6 text-slate-600 leading-relaxed">
              <p>Te damos la bienvenida a visuara.com.mx (el &ldquo;Portal&rdquo;), operado bajo el nombre Visuara. Estos términos describen las condiciones para navegar por el Portal y contratar los servicios ofrecidos. La entidad legal operadora y su domicilio registrado deben confirmarse antes de publicar estos términos.</p>
              <p>Al momento de hacer uso del Portal para realizar la compra de los Servicios usted como persona física o moral (en lo sucesivo el &ldquo;Cliente&rdquo; o en su caso los &ldquo;Clientes&rdquo;) se adhieren a los puntos que establece el presente Contrato de Términos y Condiciones (en lo sucesivo los &ldquo;Términos&rdquo;). Visuara y el Cliente en conjunto serán denominados como las &ldquo;Partes&rdquo;. Por lo anterior las Partes reconocen y aceptan lo siguiente:</p>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">DEFINICIONES</h2>
                <p><strong>1.- Cliente(s):</strong> La persona física o moral que adquiere o disfruta como destinatario final de los Servicios.</p>
                <p><strong>2.- Visuara:</strong> Es el proveedor del Sistema de información contenido en el sitio web o portal de comercio electrónico bajo el dominio de visuara.com.mx.</p>
                <p><strong>3.- El Portal:</strong> Es el portal de comercio electrónico utilizado para generar, enviar, recibir, archivar o procesar de alguna otra forma, mensajes de datos con el fin de comercializar los Servicios lo anterior con base a lo dispuesto en el artículo 89 del Código de Comercio.</p>
                <p><strong>4.- Usuario:</strong> Persona física o moral que sólo consulta y/o utiliza el Portal para obtener información sobre los Servicios.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">1.- OBJETO.</h2>
                <p>Estos presentes Términos regulan las condiciones de uso del Portal, así como los términos generales para la comercialización de los Servicios que los Clientes y Usuarios deberán observar.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">2.- CONSENTIMIENTO Y ACEPTACIÓN DE LOS TÉRMINOS.</h2>
                <p>Para acceder al Portal y realizar alguna transacción, los Clientes confirman que conocen el contenido y alcance de los Términos, motivo por el cual los Clientes entienden que los Términos tiene el carácter de obligatorio y vinculante. Al dar click en el botón de compra los Clientes aceptan los términos y condiciones que se describen en el clausulado de los Términos por lo que en caso de no estar de acuerdo con lo establecido por los Términos, los Clientes deberán de abstenerse de hacer uso del Portal.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">3.- CAPACIDAD PARA EL USO DEL PORTAL.</h2>
                <p>El uso del Portal, así como la comercialización y venta de los Servicios sólo estarán disponibles para aquellos con capacidad legal para contratar, a través de sí mismo o mediante el tutor o representante legal que corresponda. Si usted está haciendo uso del Portal como persona moral (empresa o entidad) deberá estar facultado por esta para llevar a cabo las transacciones en nombre de dicha entidad en el Portal.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">4.- USO DEL PORTAL.</h2>
                <p>Los Clientes sólo podrán utilizar el Portal para la comercialización de los Servicios por lo que se obligan a abstenerse de utilizar el mismo con fines ilícitos o contrarios a lo establecido en los Términos, que sean lesivos de derechos o de intereses de terceros, o que de cualquier forma puedan dañar, ciberatacar, inutilizar y/o hackear con el objeto de sobrecargar o deteriorar el Portal y/o los Servicios. Es responsabilidad de los Clientes verificar el certificado de seguridad HTTPS del dominio visuara.com.mx a efecto de confirmar la autenticidad del sitio que visitan.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">5.- INDEMNIZACIÓN POR MAL USO DEL PORTAL.</h2>
                <p>Si cualquiera de las Partes realiza un mal uso del Portal y causa daño o perjuicio de la otra, la parte afectada deberá ser indemnizada y sacada en paz y salvo de toda responsabilidad.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">6.- CARACTERÍSTICAS DE LOS SERVICIOS.</h2>
                <p>Antes de realizar la compra de los Servicios en el Portal, los Clientes deberán consultar el apartado de Características y Descripción de los Servicios para conocer con mayor detalle, las especificaciones y cualidades de los mismos. En caso de existir alguna duda en las características de los Servicios, los Clientes podrán requerir mayor información a través de los distintos medios de contacto de servicio a clientes de Visuara.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">7.- DISPONIBILIDAD DE LOS SERVICIOS.</h2>
                <p>La disponibilidad y entrega de los Servicios será visible al momento de realizar la compra y antes de concluir la misma, adicionalmente una vez concretada la compra, los Clientes podrán consultar la fecha de entrega en su correo electrónico.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">8.- ENTREGA DE LOS SERVICIOS.</h2>
                <p>Para todo lo relativo al tiempo y forma de entrega de los Servicios se deberán de atender a lo dispuesto en los siguientes incisos:</p>
                <p><strong>• Tiempo de Entrega:</strong> El tiempo de entrega de los Servicios se determinará en razón de la naturaleza de estos, así como en su forma de pago, por lo cual se informará a los Clientes dicha información, desde el momento en que se consulta el producto o durante el proceso de compra y antes de concluir la misma. Por lo anterior en este acto los Clientes reconocen y aceptan que antes de realizar la compra de los Servicios en el Portal aprobarán previamente la fecha de entrega que el Portal informa, antes de concluir la compra.</p>
                <p><strong>• Formas de Entrega:</strong> la forma de entrega podrá ser de las siguientes maneras:</p>
                <p><strong>1. Digital e Inmediata:</strong> Los Servicios se entregarán de forma digital e instantánea. Los Clientes recibirán acceso al servicio a través de correo electrónico con enlaces de descarga.</p>
                <p><strong>2. Programada:</strong> Algunos Servicios podrán requerir programación previa para su ejecución.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">9.- MEDIOS DE PAGO.</h2>
                <p>Para efectos del Portal, el Cliente para poder realizar las transacciones relativas a las compras de los Servicios, los Clientes tienen la obligación de contar con una tarjeta de crédito o débito emitida por una institución bancaria legalmente constituida conforme las leyes mexicanas, autorizando el Usuario el cargo correspondiente a los servicios que sean de su elección.</p>
                <p><strong>• Medios de Pago Aceptados:</strong> Para la compra de los Servicios en el Portal, se aceptan como medio de pago cualquiera de los siguientes:</p>
                <p>1. Tarjetas de Crédito y/o Débito autorizadas por Visa, MasterCard o American Express.</p>
                <p><strong>• Fallas con el Medio de Pago:</strong> En caso de que existan fallas para procesar la compra de los Servicios en el Portal, se notificará a los Clientes de inmediato sobre la falla y en consecuencia el impedimento para procesar su pago. En caso de que las fallas deriven de transacciones o compras realizadas con tarjetas de crédito y/o débito, los Clientes deberán contactar al emisor de sus Tarjetas.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">10.- PRECIO DE LOS SERVICIOS.</h2>
                <p>Una vez que los Clientes seleccionen los Servicios en el Portal se podrá visualizar el monto total a pagar, la forma de pago y en su caso las promociones aplicables, por lo que el Portal direccionará a los Clientes al enlace, donde se deberán de ingresar los datos y medio de pago para poder procesar la compra. Todos los precios en el Portal se encuentran en moneda nacional (pesos mexicanos) e incluyen los impuestos correspondientes, se recomienda a los Clientes revisar el resumen de su transacción antes de finalizar la compra, para verificar la cantidad o precio a pagar y demás costos y/o cargos de los Servicios.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">11.- DERECHOS DE PROPIEDAD INTELECTUAL.</h2>
                <p>Los derechos de autor y/o de propiedad industrial sobre el contenido, organización, recopilación, compilación, información, transferencias magnéticas o electrónicas, conversión digital, logotipos, fotografías, imágenes, programas, aplicaciones, o en general cualquier información contenida o publicada en el Portal, se encuentran debidamente protegidos a favor de Visuara o en su caso en favor de sus Afiliados, Proveedores y/o de sus respectivos propietarios, de conformidad con la legislación aplicable en materia de derechos de autor y/o de propiedad industrial.</p>
                <p>Por lo cual se prohíbe expresamente a los Clientes modificar, alterar o suprimir, ya sea en forma total o parcial, los avisos, marcas, nombres comerciales, señas, anuncios, logotipos o en general cualquier indicación que se refiera a la propiedad de información contenida en el Portal.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">12.- PRIVACIDAD DE LA INFORMACIÓN DE LOS CLIENTES Y USUARIOS.</h2>
                <p>Los Clientes al navegar en el Portal aceptan el contenido y tratamiento establecido por el Aviso de Privacidad de Visuara. Los Clientes pueden consultar el Aviso de Privacidad dentro del mismo Portal, el cual aplica para la comercialización de los Servicios en el Portal.</p>
                <p>Los Clientes podrán ejercer cualquiera de los derechos de acceso, rectificación, cancelación u oposición (&ldquo;DERECHOS ARCO&rdquo;), así como revocar su consentimiento para el tratamiento de sus datos personales, enviando un correo electrónico a support@visuara.com.mx donde se le atenderá en tiempo y forma.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">13.- PREVENCIÓN DE OPERACIONES CON RECURSOS DE PROCEDENCIA ILÍCITA.</h2>
                <p>Con el fin de prevenir actos u operaciones con recursos de procedencia ilícita, los Clientes reconocen y aceptan, que actuarán en todo momento en cumplimiento de los preceptos e indicaciones establecidos por la Ley Federal para la Prevención e Identificación de Operaciones con Recursos de Procedencia Ilícita. De igual manera los Clientes deberán de cumplir si así corresponde con todas las obligaciones de identificación y reporte de actividades vulnerables previstas en la propia ley.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">14.- COMUNICACIÓN ENTRE LOS CLIENTES Y Visuara</h2>
                <p>Cuando los Clientes utilicen el Portal o envíen un correo electrónico, en virtud de la comercialización de los Servicios, los Clientes reconocen y aceptan que se estarán comunicando electrónicamente con Visuara, por lo que podrán recibir comunicaciones electrónicas por parte de Visuara de diversas formas.</p>
                <p>Por lo anterior Visuara deberá de informar oportunamente a los Clientes, para que estos puedan recibir y aplicar de conformidad las promociones, ofertas, mensajes y demás notificaciones que sean enviadas o comunicadas por medios electrónicos, en el interés de dotar de formalidad legal a las comunicaciones realizadas y generadas por el uso del Portal.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">15.- MECANISMOS DE ACLARACIÓN Y RECLAMACIONES</h2>
                <p>Visuara comprometido con los Clientes y sus familias, pone a disposición los siguientes medios de contacto para lograr una amigable composición, en razón de los posibles conflictos que pudieran derivar de la compra de los Servicios y del uso del Portal. Por lo cual los Clientes podrán contactarse con Visuara a través del correo electrónico support@visuara.com.mx. Visuara deberá dar respuesta por escrito a los Clientes dentro un plazo máximo de 72 horas hábiles posteriores al ingreso de la solicitud efectuada. La respuesta correspondiente deberá ser emitida al correo electrónico que el Cliente proporcionó para tal efecto.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">16.- CASO FORTUITO Y FUERZA MAYOR.</h2>
                <p>Las Partes no serán responsables en un evento por caso fortuito o fuerza mayor, que afecte a los sistemas y/o procesos del Portal, ni estarán obligados a pagar una indemnización por cualquier tipo de falla, pérdida o daño derivado por la falta de disponibilidad de los Servicios por causa de un evento de caso fortuito o fuerza mayor.</p>
                <p>Asimismo, en caso de una declaratoria de caso fortuito o fuerza mayor emitida por alguna autoridad competente u órgano de gobierno con motivo de la propagación de una enfermedad, epidemia o pandemia, Visuara no será responsable por la falta o retraso en la entrega de los Servicios en virtud de la afectación de la movilidad, economía o labores, ya sea en México y/o en el extranjero.</p>
                <p>Por lo anterior Visuara y los Clientes podrán suspender temporalmente en algunos casos, la aplicación de los términos y condiciones establecidos en los Términos con motivo del caso fortuito o fuerza mayor que se trate. No obstante lo anterior Visuara hará sus mejores esfuerzos para avisar en su oportunidad y a la brevedad posible, dicho suceso por cualquier medio, ya sea de forma física y/o electrónica la manera en la que estará reanudando operaciones para cumplir con el objeto de los Términos, asimismo los Clientes deberán de comunicar en su oportunidad a Visuara a través de los canales de comunicación establecidos, cualquier circunstancia derivada del caso fortuito o fuerza mayor, que le impida dar cumplimiento a los presentes Términos.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">17.- JURISDICCIÓN Y COMPETENCIA</h2>
                <p>La Procuraduría Federal del Consumidor es competente en la vía administrativa para resolver cualquier controversia que se suscite sobre la interpretación o cumplimiento del presente contrato.</p>
                <p>La legislación y jurisdicción aplicables deberán definirse conforme a la entidad operadora y a la normativa correspondiente antes de publicar estos términos.</p>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}