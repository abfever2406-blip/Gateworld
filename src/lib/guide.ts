import type { Lang } from "@/lib/messages";
import type { SectionId } from "@/lib/sections";
import type { PolicySlug } from "@/lib/policies";

export type GuideMood = "idle" | "wave" | "point" | "think" | "happy";

export type GuideTarget =
  | { kind: "section"; id: SectionId }
  | { kind: "policy"; slug: PolicySlug };

type Route = {
  keys: string[];
  target: GuideTarget;
  es: string;
  en: string;
};

const routes: Route[] = [
  {
    keys: ["destino", "playa", "lugar", "buscar", "cancún", "cancun", "beach", "place", "where"],
    target: { kind: "section", id: "destinos" },
    es: "Los destinos están en un carrusel con búsqueda y filtros. Te llevo ahí.",
    en: "Destinations are a carousel with search and filters. I’ll take you there.",
  },
  {
    keys: ["planeta", "globo", "mapa", "ruta", "globe", "map", "world"],
    target: { kind: "section", id: "planeta" },
    es: "En el planeta puedes girar el globo y trazar una ruta desde Tijuana.",
    en: "On the planet you can spin the globe and trace a route from Tijuana.",
  },
  {
    keys: ["agenda", "calendario", "viaje", "fecha", "calendar", "trip"],
    target: { kind: "section", id: "agenda" },
    es: "La agenda guarda fechas y notas solo en este navegador.",
    en: "The agenda stores dates and notes only in this browser.",
  },
  {
    keys: ["asesor", "asesores", "experto", "advisor", "human"],
    target: { kind: "section", id: "asesores" },
    es: "Los asesores tienen correo y un chat automático. No hay una persona en línea.",
    en: "Advisors have email and an automatic chat. Nobody is online.",
  },
  {
    keys: ["tienda", "comprar", "merch", "bolsa", "shop", "buy", "cart"],
    target: { kind: "section", id: "tienda" },
    es: "La tienda es de demostración: el carrito no cobra.",
    en: "The shop is a demo: the cart does not charge you.",
  },
  {
    keys: ["reseña", "resena", "comunidad", "opinión", "opinion", "review"],
    target: { kind: "section", id: "comunidad" },
    es: "En comunidad puedes leer y dejar reseñas de los destinos.",
    en: "In community you can read and leave destination reviews.",
  },
  {
    keys: ["video", "promocional", "clip"],
    target: { kind: "section", id: "videos" },
    es: "Los videos promocionales están en su propia sección.",
    en: "Promotional videos live in their own section.",
  },
  {
    keys: ["suscrip", "plan premium", "planes", "precio", "price", "subscription"],
    target: { kind: "section", id: "planes" },
    es: "Hay tres planes de demostración. Elegir uno no abre un cobro.",
    en: "There are three demo plans. Choosing one does not start a payment.",
  },
  {
    keys: ["contacto", "correo", "teléfono", "telefono", "contact", "email"],
    target: { kind: "section", id: "contacto" },
    es: "El formulario de contacto se guarda en este navegador.",
    en: "The contact form is stored in this browser.",
  },
  {
    keys: ["cómo funciona", "como funciona", "pasos", "how"],
    target: { kind: "section", id: "como" },
    es: "Así funciona Gateworld, en tres pasos.",
    en: "Here is how Gateworld works, in three steps.",
  },
  {
    keys: ["privacidad", "privacy", "datos", "cookies", "términos", "terminos", "seguridad", "policy"],
    target: { kind: "policy", slug: "privacidad" },
    es: "Las políticas están escritas para esta demo, sin servidor.",
    en: "The policies describe this demo, with no server.",
  },
];

export function guideReply(raw: string, lang: Lang): { text: string; target?: GuideTarget; mood: GuideMood } {
  const q = raw.trim().toLowerCase();
  if (!q) {
    return {
      mood: "think",
      text: lang === "es" ? "Escribe qué quieres encontrar." : "Tell me what you want to find.",
    };
  }
  if (/^(hola|hello|hi|hey|buenas|buenos)/.test(q) || q.includes("nuvira")) {
    return {
      mood: "happy",
      text:
        lang === "es"
          ? "Soy Nuvira, guía de esta demo. Pregúntame por destinos, el planeta, la agenda, asesores, la tienda o los planes."
          : "I’m Nuvira, guide for this demo. Ask me about destinations, the planet, the agenda, advisors, the shop or the plans.",
    };
  }
  const hit = routes.find((route) => route.keys.some((key) => q.includes(key)));
  if (hit) {
    return { mood: "point", text: lang === "es" ? hit.es : hit.en, target: hit.target };
  }
  return {
    mood: "think",
    text:
      lang === "es"
        ? "No ubico eso. Prueba con destinos, planeta, agenda, asesores, tienda, comunidad, videos, planes o contacto."
        : "I can’t place that. Try destinations, planet, agenda, advisors, shop, community, videos, plans or contact.",
  };
}
