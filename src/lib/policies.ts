import type { Bi } from "@/lib/content";
import type { MessageKey } from "@/lib/messages";

export type PolicySlug = "privacidad" | "datos" | "seguridad" | "terminos" | "conducta" | "cookies";

export type PolicyDoc = {
  slug: PolicySlug;
  nav: MessageKey;
  title: Bi;
  paragraphs: Bi[];
};

export const policies: PolicyDoc[] = [
  {
    slug: "privacidad",
    nav: "polPrivacy",
    title: { es: "Política de privacidad", en: "Privacy policy" },
    paragraphs: [
      {
        es: "Gateworld, en esta versión, es una demostración que se ejecuta en tu navegador. No operamos una cuenta de usuario verificada ni un servidor propio de perfiles.",
        en: "In this version Gateworld is a demonstration that runs in your browser. We do not operate a verified user account or our own profile server.",
      },
      {
        es: "Guardamos en el almacenamiento local el idioma, el tema, tu nombre para mostrar, la agenda, el carrito, el plan elegido, los mensajes del formulario y las reseñas que publicas aquí.",
        en: "We store in local storage the language, theme, display name, agenda, cart, chosen plan, contact-form messages and the reviews you publish here.",
      },
      {
        es: "Esa información no sale de tu dispositivo por una API de Gateworld. Quien use el mismo navegador puede verla. Borrarla depende de limpiar los datos del sitio.",
        en: "That information does not leave your device through a Gateworld API. Anyone using the same browser can see it. Clearing it means clearing the site data.",
      },
      {
        es: "No afirmamos certificaciones, sellos ni cumplimiento auditado. Si más adelante se conecta un backend, esta política tiene que reescribirse antes de recoger datos en servidor.",
        en: "We do not claim certifications, seals or an audited compliance program. If a backend is connected later, this policy must be rewritten before any server collection.",
      },
    ],
  },
  {
    slug: "datos",
    nav: "polData",
    title: { es: "Tratamiento de datos personales", en: "Use of personal data" },
    paragraphs: [
      {
        es: "Los datos que escribes (nombre, correo en el formulario, texto de una reseña) se usan solo para mostrarlos dentro de esta demo: firmar una publicación, listar un viaje o confirmar que el formulario validó.",
        en: "What you type (a name, the email on the form, review text) is used only to display it inside this demo: to sign a post, list a trip or confirm that the form validated.",
      },
      {
        es: "No hay cesión a anunciantes, no hay perfilado publicitario y no hay transferencia internacional gestionada por nosotros, porque no hay un banco de datos central.",
        en: "There is no sale to advertisers, no ad profiling and no international transfer run by us, because there is no central database.",
      },
      {
        es: "El correo de un asesor de ejemplo (como laura@gateworld.com) es un dato ficticio del archivo de demostración. No es un buzón atendido.",
        en: "A sample advisor email (such as laura@gateworld.com) is fictional archive data. It is not a monitored inbox.",
      },
      {
        es: "Puedes dejar de usar el nombre, borrar viajes y reseñas desde la propia página, o borrar el almacenamiento del navegador para vaciarlo todo.",
        en: "You can stop using the name, delete trips and reviews from the page itself, or clear browser storage to empty everything.",
      },
    ],
  },
  {
    slug: "seguridad",
    nav: "polSecurity",
    title: { es: "Política de seguridad", en: "Security policy" },
    paragraphs: [
      {
        es: "La cuenta se guarda en este navegador. La contraseña queda solo como un resumen SHA-256, nunca en texto claro. No la escribas en el chat, en una reseña ni en el formulario.",
        en: "The account stays in this browser. The password is stored only as a SHA-256 digest, never in clear text. Do not type it into chat, a review or the form.",
      },
      {
        es: "No declaramos pruebas de penetración, cifrado de extremo a extremo ni un centro de operaciones. El candado del sitio, si aparece, lo pone el alojamiento, no una certificación nuestra.",
        en: "We do not claim penetration tests, end-to-end encryption or a security operations center. A lock icon, if you see one, comes from the host, not from a certification of ours.",
      },
      {
        es: "El asistente de chat responde con reglas locales sobre el catálogo. No está conectado a una persona ni a un modelo externo en esta versión.",
        en: "The chat assistant answers with local rules about the catalog. It is not connected to a person or to an external model in this version.",
      },
      {
        es: "Los enlaces externos (redes, compartir, correo) se abren con rel noopener. No controlamos el sitio de destino.",
        en: "External links (networks, share, email) open with rel noopener. We do not control the destination site.",
      },
    ],
  },
  {
    slug: "terminos",
    nav: "polTerms",
    title: { es: "Términos y condiciones de uso", en: "Terms of use" },
    paragraphs: [
      {
        es: "Gateworld ayuda a mirar destinos y a ordenar una agenda. No vende boletos, hoteles ni tours. Los precios y los vuelos citados son referencias de demostración, a menudo tomadas del archivo de ejemplo del proyecto.",
        en: "Gateworld helps you look at places and organize an agenda. It does not sell tickets, hotels or tours. Quoted prices and flights are demonstration references, often taken from the project's sample archive.",
      },
      {
        es: "El contenido de destinos, asesores y productos puede estar incompleto o desactualizado. No es una recomendación profesional ni una garantía de que un lugar, un horario o un precio sigan vigentes.",
        en: "Destination, advisor and product content may be incomplete or out of date. It is not professional advice and not a guarantee that a place, schedule or price is still current.",
      },
      {
        es: "Elegir un plan o pulsar el resumen de compra no crea un contrato de pago. No hay proveedor de cobro configurado.",
        en: "Choosing a plan or pressing the order summary does not create a payment contract. No billing provider is configured.",
      },
      {
        es: "El uso de la demo es bajo tu propio criterio. No respondemos por decisiones de viaje tomadas solo con esta información de ejemplo.",
        en: "Use of the demo is at your own judgment. We are not liable for travel decisions made only from this sample information.",
      },
    ],
  },
  {
    slug: "conducta",
    nav: "polConduct",
    title: { es: "Normas de comportamiento", en: "Community standards" },
    paragraphs: [
      {
        es: "Las reseñas que publicas se ven en este navegador. Aunque no haya un muro público global, escribe como si otra persona fuera a leerlo.",
        en: "Reviews you publish appear in this browser. Even without a global public wall, write as if another person will read them.",
      },
      {
        es: "No uses la comunidad para insultar, acosar, suplantar a alguien ni publicar datos de otras personas. No inventes reservas ni precios como si fueran reales.",
        en: "Do not use the community to insult, harass, impersonate someone or post other people's data. Do not invent bookings or prices as if they were real.",
      },
      {
        es: "El contenido marcado como demostrativo no es una opinión de un cliente. No lo presentes fuera de la página como un testimonio verificado.",
        en: "Content marked as a sample is not a customer opinion. Do not present it outside the page as a verified testimonial.",
      },
      {
        es: "No hay un equipo de moderación conectado. Si esta comunidad pasa a un servidor, hará falta revisión humana antes de mostrar textos al público.",
        en: "There is no moderation team connected. If this community moves to a server, human review is required before texts are shown to the public.",
      },
    ],
  },
  {
    slug: "cookies",
    nav: "polCookies",
    title: { es: "Política de cookies", en: "Cookie policy" },
    paragraphs: [
      {
        es: "La aplicación de Gateworld no instala cookies de publicidad ni de analítica propia. Las preferencias se guardan en localStorage, que no es una cookie pero sí permanece en el navegador.",
        en: "The Gateworld app does not set its own advertising or analytics cookies. Preferences live in localStorage, which is not a cookie but does stay in the browser.",
      },
      {
        es: "Guardamos idioma (gw-lang), tema (gw-tema) y un bloque con agenda, carrito, reseñas, chat y plan. No los leemos desde un servidor nuestro.",
        en: "We store language (gw-lang), theme (gw-tema) and a block with agenda, cart, reviews, chat and plan. We do not read them from a server of ours.",
      },
      {
        es: "El alojamiento de la vista previa puede usar cookies técnicas que no controla esta página. No las describimos como propias ni como una base legal auditada.",
        en: "The preview host may use technical cookies this page does not control. We do not describe them as ours or as an audited legal basis.",
      },
      {
        es: "Puedes borrar esos datos desde la configuración del navegador. No hace falta una cuenta para hacerlo.",
        en: "You can delete that data from the browser settings. You do not need an account to do it.",
      },
    ],
  },
];

export function findPolicy(slug: string) {
  return policies.find((p) => p.slug === slug);
}
