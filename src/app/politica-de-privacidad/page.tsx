"use client";

import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function PoliticaPrivacidadPage() {
  const { lang } = useLanguage();

  const isEn = lang === "en";

  return (
    <main className="min-h-screen bg-linear-to-br from-slate-50 via-white to-teal-50">
      <section className="py-20">
        <div className="mx-auto max-w-[800px] px-6">
          <Link
            href="/"
            className="group mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-teal-600"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            {isEn ? "Back to Home" : "Volver al inicio"}
          </Link>

          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-teal-100 to-emerald-100">
            <Shield className="h-8 w-8 text-teal-600" />
          </div>

          <h1 className="font-heading text-4xl font-extrabold text-slate-800 sm:text-5xl">
            {isEn ? "PRIVACY POLICY" : "POLÍTICA DE PRIVACIDAD"}
          </h1>

          {isEn ? (
            <div className="mt-10 space-y-6 text-slate-600 leading-relaxed">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">NOTICE SUMMARY</h2>
                <ol className="space-y-3 list-decimal list-inside">
                  <li><strong>WHO ARE WE?</strong> This website is operated under the Visuara name. For privacy questions, contact support@visuara.com.mx. The legal entity and postal address of the data controller must be confirmed before publication.</li>
                  <li><strong>WHAT DO WE USE YOUR DATA FOR?</strong> We will use the data of visitors, contractors and/or clients (hereinafter the &ldquo;User(s)&rdquo;) to manage your registration in our forms, manage the purchase of services, answer your queries, as well as, if you wish, send you our personalized communications.</li>
                  <li><strong>WHY DO WE USE YOUR DATA?</strong> We are authorized to process your data for several reasons. The main one is the need to manage and execute the contract you accept when registering, making a purchase or using our services and features. Additionally, there are other reasons that legitimize us, such as our interest in responding to your queries or the consent you give us to send you our newsletters, among others.</li>
                  <li><strong>WHO DO WE SHARE YOUR DATA WITH?</strong> We will share your data with service providers that help or support us, whether they are companies of the same Group or external collaborators with whom we have reached an agreement.</li>
                  <li><strong>ARCO RIGHTS:</strong> You have the right to access, rectify or delete your personal data. In some cases, you also have other rights, for example, to object to us using your data or to port it, as we explain in detail below.</li>
                </ol>
                <p className="mt-4">We invite you to read our complete Privacy Policy below to understand in detail the use we will make of your personal data and the rights you have in relation to them.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">1. WHO IS RESPONSIBLE FOR PROCESSING YOUR DATA?</h2>
                <p>This website is operated under the Visuara name. For questions about the handling of personal data, write to support@visuara.com.mx. The legal entity and postal address of the data controller must be confirmed and added before this notice is published.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">2. FOR WHAT PURPOSE DO WE PROCESS YOUR PERSONAL DATA?</h2>
                <p>Depending on the products, services or functionalities you wish to enjoy at any given time, we will process the following categories of personal data:</p>
                <ul className="list-disc list-inside space-y-1 mt-2">
                  <li>To manage your registration in the Form on our Portal.</li>
                  <li>For the development, fulfillment and execution of the purchase or service contract you have contracted with Us on the Portal.</li>
                  <li>To address requests or queries you make through Customer Service channels.</li>
                  <li>For marketing purposes.</li>
                  <li>Usability and quality analysis for the improvement of our services.</li>
                </ul>
                <p className="mt-2">Remember that when we ask you to fill in your personal data to give you access to any functionality or service of the Portal, we will mark some fields as mandatory, since they are data we need to provide the service or give you access to the functionality in question.</p>
                <p>Please note that if you decide not to provide us with such data, you may not be able to complete your registration as a user or enjoy those services or functionalities.</p>
                <p>In other cases, we may obtain information passively by using tracking tools, such as browser cookies or other similar technologies from our Portal or from communications we send you. In certain cases, a third party may have provided us with information about you when using a functionality or service of the Portal, for example, if they have sent you a gift card or if they send an order to your address. In such cases, we will only process your data in relation to that functionality or service, in accordance with the provisions of the Cookies section.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">3. WHAT IS THE LEGITIMACY FOR PROCESSING YOUR DATA?</h2>
                <p>The legal basis that allows us to process your personal data also depends on the purpose for which we process them, as explained in the following table:</p>
                <p className="mt-2"><strong>1. To manage your registration in the Form on our Portal:</strong> The processing of your data is necessary for the execution of the terms governing the use of the Portal. In other words, for you to contact our team, we need to process your personal data, otherwise we could not communicate with you.</p>
                <p><strong>• Development, fulfillment and execution of the purchase or service contract:</strong> The processing of your data is necessary for the execution of the purchase or service provision contract that binds us with you.</p>
                <p><strong>• Customer Service:</strong> We will obtain your consent to address the requests or queries you raise through the various existing contact means.</p>
                <p><strong>• Marketing:</strong> The legitimate basis for processing your data for marketing purposes is the consent you give us, for example: when you agree to receive personalized information through various means, when you give your consent through cookie or device privacy settings, or when you accept the legal bases to participate in a promotional action or to publish your photographs on the Portal or on our social media channels.</p>
                <p><strong>• Usability and quality analysis:</strong> We will obtain your consent to analyze the usability of the Portal and the degree of user satisfaction since we understand that the processing of this data is also beneficial for you because the purpose is to improve the user experience and offer a higher quality service.</p>
                <p className="mt-2">The retention period of your data will depend on the purposes for which we process them, as explained below:</p>
                <p><strong>• To manage your registration in the Form on our Portal:</strong> We will process your data for as long as necessary, keeping them in our databases, unless you wish to exercise one of the ARCO rights.</p>
                <p><strong>• Development, fulfillment and execution of the purchase or service contract:</strong> We will process your data for as long as necessary to manage the purchase of the products or services you have acquired, including possible returns, complaints or claims associated with the purchase of the particular product or service.</p>
                <p><strong>• Customer Service:</strong> We will process your data for as long as necessary to address your request or query.</p>
                <p><strong>• Marketing:</strong> We will process your data until you unsubscribe. Likewise, we will show you personalized ads until you change your device, browser or cookie settings, which will revoke said permission.</p>
                <p><strong>• Usability and quality analysis:</strong> We will process your data promptly during the time we proceed to carry out a specific quality action or survey or until we anonymize your browsing data.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">4. WILL WE SHARE YOUR DATA WITH THIRD PARTIES?</h2>
                <p>To fulfill the purposes indicated in this Privacy Policy, it is necessary to give access to your personal data to affiliated or subsidiary entities – that operate under the same personal data protection policies – and to third parties that provide us with support in the services we offer you, such as:</p>
                <ul className="list-disc list-inside space-y-1 mt-2">
                  <li>Financial entities,</li>
                  <li>Fraud detection and prevention entities,</li>
                  <li>Technological and analytical service providers,</li>
                  <li>Customer service related service providers,</li>
                  <li>Marketing and advertising related service providers and collaborators, such as advertising agencies, advertising partners or social networks that, in certain cases, may act as joint controllers.</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">5. WHAT ARE YOUR RIGHTS WHEN YOU PROVIDE US WITH YOUR DATA?</h2>
                <p>We are committed to respecting the confidentiality of your personal data and guaranteeing you the exercise of your rights. Through the email address that the Controller has enabled for the exercise of your rights: support@visuara.com.mx.</p>
                <p>We ask that when you send us your request, you indicate the reason for your request and the right you wish to exercise. If we consider it necessary to identify you, we may request a copy of a document proving your identity.</p>
                <p>Likewise, we may offer you the possibility to exercise your rights and configure your privacy preferences when using some of our services or by making specific channels available to you within our Portal.</p>
                <p>In particular, regardless of the purpose or legal basis under which we process your data, you have the right to:</p>
                <ol className="list-decimal list-inside space-y-1 mt-2">
                  <li><strong>ACCESS</strong> the data we have about you: We remind you that if you are a registered user on the Portal, you can also consult this information in the section corresponding to your personal data.</li>
                  <li><strong>RECTIFY</strong> the data we already have.</li>
                  <li><strong>CANCEL</strong> your data to the extent that they are no longer necessary for the purpose for which we need to process them as informed above, or when we no longer have legitimacy to do so.</li>
                  <li><strong>OPPOSITION</strong> to the processing of your personal data when you need to express your opposition to the processing of your personal data so that the processing is not carried out for specific purposes.</li>
                </ol>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">6. COOKIE INFORMATION</h2>
                <p>We use cookies and similar devices to facilitate your navigation on the Portal, to know how you interact with Us and, in certain cases, to show you advertising based on your browsing habits.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">7. CHANGES TO THE PRIVACY AND COOKIE POLICY</h2>
                <p>We may modify the information contained in this Privacy Policy when we deem it convenient. We suggest you review this Privacy Policy from time to time in case there are minor changes or we introduce some interactive improvement, taking advantage of the fact that you will always find it as a permanent point of information on our Website.</p>
              </div>
            </div>
          ) : (
            <div className="mt-10 space-y-6 text-slate-600 leading-relaxed">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">RESUMEN DEL AVISO</h2>
                <ol className="space-y-3 list-decimal list-inside">
                  <li><strong>¿QUIÉNES SOMOS?</strong> Este sitio opera bajo el nombre Visuara. Para consultas sobre privacidad, escribe a support@visuara.com.mx. La entidad legal responsable y su domicilio deben confirmarse antes de publicar este aviso.</li>
                  <li><strong>¿PARA QUÉ USAMOS LOS DATOS?</strong> Usaremos los datos de las personas visitantes, contratantes y/o clientes (en lo sucesivo el/los &ldquo;Usuario(s)&rdquo;), para gestionar tu registro en nuestros formularios, gestionar la compra de servicios, atender tus consultas, así como para, en caso de que lo desees, enviarte nuestras comunicaciones personalizadas.</li>
                  <li><strong>¿POR QUÉ USAMOS LOS DATOS?</strong> Estamos autorizados para procesar tus datos por varias razones. La principal es la necesidad de gestionar y ejecutar el contrato que aceptas al registrarte, realizar una compra o utilizar nuestros servicios y funcionalidades. Además, existen otros motivos que nos legitiman, como nuestro interés en responder a tus consultas o el consentimiento que nos das para enviarte nuestras newsletters, entre otros.</li>
                  <li><strong>¿CON QUIÉN COMPARTIMOS LOS DATOS?</strong> Compartiremos tus datos con prestadores de servicios que nos ayudan o dan soporte, ya sean empresas del propio Grupo o colaboradores externos con quien hemos llegado a un acuerdo.</li>
                  <li><strong>DERECHOS ARCO:</strong> Tienes derecho a acceder, rectificar o suprimir tus datos personales. En algunos casos, también tienes otros derechos, por ejemplo, a oponerte a que usemos tus datos o a portarlos, como te explicamos en detalle más abajo.</li>
                </ol>
                <p className="mt-4">Te invitamos a leer nuestra Política de Privacidad completa a continuación para entender en detalle el uso que haremos de tus datos personales y los derechos de los que dispones en relación con los mismos.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">1.- ¿QUIÉN ES EL RESPONSABLE DEL TRATAMIENTO DE TUS DATOS?</h2>
                <p>La siguiente entidad será la Responsable del Tratamiento:</p>
                <p>Este sitio opera bajo el nombre Visuara. Para consultas relacionadas con datos personales, puedes escribir a support@visuara.com.mx. La entidad legal responsable y su domicilio deben confirmarse antes de publicar este aviso.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">2.- ¿CON QUÉ FINALIDAD TRATAMOS TUS DATOS PERSONALES?</h2>
                <p>Dependiendo de los productos, servicios o funcionalidades de los que quieras disfrutar en cada momento trataremos las siguientes categorías de datos personales:</p>
                <ul className="list-disc list-inside space-y-1 mt-2">
                  <li>Para gestionar tu registro en el Formulario en nuestro Portal.</li>
                  <li>Para el desarrollo, cumplimiento y ejecución del contrato de compraventa o de servicios que hayas contratado con Nosotros en el Portal.</li>
                  <li>Para atender las solicitudes o peticiones que realices a través de los canales de Atención al Cliente.</li>
                  <li>Para fines de marketing.</li>
                  <li>Análisis de usabilidad y de calidad para la mejora de nuestros servicios.</li>
                </ul>
                <p className="mt-2">Recuerda que, cuando te pidamos que rellenes tus datos personales para darte acceso a alguna funcionalidad o servicio del Portal, marcaremos algunos campos como obligatorios, puesto que son datos que necesitamos para poder prestarte el servicio o darte acceso a la funcionalidad en cuestión.</p>
                <p>Por favor, ten en cuenta que si decides no facilitarnos esos datos, es posible que no puedas completar tu registro como usuario o que no puedas disfrutar de esos servicios o funcionalidades.</p>
                <p>En otros casos, podemos obtener información de forma pasiva al utilizar herramientas de rastreo, como las cookies de los navegadores u otras tecnologías similares de nuestro Portal o de las comunicaciones que te enviamos. En determinados casos, un tercero puede habernos facilitado información sobre ti al usar una funcionalidad o servicio del Portal, por ejemplo, si te han enviado una tarjeta regalo o si envían un pedido a tu dirección. En tales casos, únicamente trataremos tus datos en relación con esa funcionalidad o servicio, de conformidad con lo establecido en el apartado de Cookies.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">3. ¿CUÁL ES LA LEGITIMACIÓN PARA EL TRATAMIENTO DE TUS DATOS?</h2>
                <p>La base legal que nos permite tratar tus datos personales también depende de la finalidad para la que los tratemos, según lo explicado en la siguiente tabla:</p>
                <p className="mt-2"><strong>1. Para gestionar tu registro en el Formulario en nuestro Portal:</strong> El tratamiento de tus datos es necesario para la ejecución de los términos que regulan el uso del Portal. En otras palabras, para que puedas contactarnos con nuestro equipo, necesitamos tratar tus datos personales, ya que de lo contrario no podríamos comunicarnos contigo.</p>
                <p><strong>• Desarrollo, cumplimiento y ejecución del contrato de compraventa o de servicios:</strong> El tratamiento de tus datos necesario para la ejecución del contrato de compraventa o de prestación de servicios que nos vincule contigo.</p>
                <p><strong>• Atención al Cliente:</strong> Obtendremos tu consentimiento para atender las solicitudes o consultas que nos plantees a través de los diversos medios de contacto existente.</p>
                <p><strong>• Marketing:</strong> La base legítima para tratar tus datos con finalidades de marketing es el consentimiento que nos prestas, por ejemplo: cuando aceptas recibir información personalizada a través de diversos medios, cuando prestas tu consentimiento mediante la configuración de las cookies o de la privacidad de tu dispositivo, o cuando aceptas las bases legales para participar en una acción promocional o para publicar tus fotografías en el Portal o en nuestros canales de redes sociales.</p>
                <p><strong>• Análisis de usabilidad y de calidad:</strong> Obtendremos tu consentimiento para analizar la usabilidad del Portal y el grado de satisfacción del usuario ya que entendemos que el tratamiento de estos datos también resulta beneficioso para ti porque la finalidad es mejorar la experiencia del usuario y ofrecer un servicio de mayor calidad.</p>
                <p className="mt-2">El plazo de conservación de tus datos dependerá de las finalidades para las que los tratemos, según lo explicado a continuación:</p>
                <p><strong>• Para gestionar tu registro en el Formulario en nuestro Portal:</strong> Trataremos tus datos durante el tiempo necesario, resguardándolos en nuestras bases de datos, al menos que quieras ejercer uno de los derechos ARCO.</p>
                <p><strong>• Desarrollo, cumplimiento y ejecución del contrato de compraventa o servicios:</strong> Trataremos tus datos durante el tiempo necesario para gestionar la compra de los productos o servicios que hayas adquirido, incluyendo posibles devoluciones, quejas o reclamaciones asociadas a la compra del producto o servicio en particular.</p>
                <p><strong>• Atención al Cliente:</strong> Trataremos tus datos durante el tiempo que sea necesario para atender tu solicitud o petición.</p>
                <p><strong>• Marketing:</strong> Trataremos tus datos hasta que te des de baja. Asimismo, te mostraremos anuncios personalizados hasta que cambies el dispositivo, el navegador o la configuración de las cookies, lo que revocará dicho permiso.</p>
                <p><strong>• Análisis de usabilidad y de calidad:</strong> Trataremos tus datos puntualmente durante el tiempo en el que procedamos a realizar una acción o encuesta de calidad concreta o hasta que anonimicemos tus datos de navegación.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">4.- ¿COMPARTIREMOS TUS DATOS CON TERCEROS?</h2>
                <p>Para cumplir las finalidades indicadas en la presente Política de Privacidad, es necesario que demos acceso a tus datos personales a entidades filiales o subsidiarias – que operan bajo las mismas políticas de protección de datos personales – y a terceras partes que nos presten apoyo en los servicios que te ofrecemos, como lo pueden ser:</p>
                <ul className="list-disc list-inside space-y-1 mt-2">
                  <li>Entidades financieras,</li>
                  <li>Entidades de detección y prevención de fraude,</li>
                  <li>Proveedores de servicios tecnológicos y analítica,</li>
                  <li>Proveedores de servicios relacionados con atención al cliente,</li>
                  <li>Proveedores y colaboradores de servicios relacionados con marketing y publicidad, como agencias de publicidad, socios publicitarios o redes sociales que, en determinados casos, puedan actuar como controladores conjuntos.</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">5.- ¿CUÁLES SON TUS DERECHOS CUANDO NOS FACILITAS TUS DATOS?</h2>
                <p>Nos comprometemos a respetar la confidencialidad de tus datos personales y a garantizarte el ejercicio de tus derechos. Por medio de correo electrónico habilitado que tiene la Responsable para el ejercicio de tus derechos: support@visuara.com.mx.</p>
                <p>Te pedimos que cuando nos hagas llegar tu solicitud nos indiques el motivo de tu solicitud y el derecho que quieres ejercitar. En caso de que lo consideremos necesario para poder identificarte, podremos solicitarte copia de un documento acreditativo de tu identidad.</p>
                <p>Asimismo, podemos ofrecerte la posibilidad de ejercer tus derechos y configurar tus preferencias de privacidad al utilizar algunos de nuestros servicios o poniendo a tu disposición canales específicos dentro de nuestro Portal.</p>
                <p>En particular, independientemente de la finalidad o la base legal en virtud de la que tratemos tus datos, tienes derecho a:</p>
                <ol className="list-decimal list-inside space-y-1 mt-2">
                  <li><strong>ACCESO</strong> a los datos de los que disponemos de ti: Te recordamos que en caso de ser usuario registrado en el Portal también puedes consultar esta información en la sección correspondiente a tus datos personales.</li>
                  <li><strong>RECTIFICAR</strong> los datos de los que ya disponemos.</li>
                  <li><strong>CANCELAR</strong> tus datos en la medida en que ya no sean necesarios para la finalidad para los que necesitemos tratarlos según te hemos informado más arriba, o en que ya no contemos con legitimación para hacerlo.</li>
                  <li><strong>OPOSICIÓN</strong> al tratamiento de tus datos personales cuando requieras manifestar tu oposición para el tratamiento de tus datos personales a fin de que no se lleve a cabo el tratamiento para fines específicos.</li>
                </ol>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">6.- INFORMACIÓN SOBRE COOKIES</h2>
                <p>Utilizamos cookies y dispositivos similares para facilitar tu navegación en el Portal, conocer cómo interactúas con Nosotros y, en determinados casos, poder mostrarte publicidad en función de tus hábitos de navegación.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-slate-800 mb-3">7.- CAMBIOS AL POLÍTICA DE PRIVACIDAD Y COOKIES</h2>
                <p>Es posible que modifiquemos la información contenida en este Política de Privacidad cuando lo estimemos conveniente, te sugerimos que revises esta Política de Privacidad de vez en cuando por si hubiera cambios menores o introducimos alguna mejora interactiva, aprovechando que siempre la encontrarás como punto permanente de información en nuestra Web.</p>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}