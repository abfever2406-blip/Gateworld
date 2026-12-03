import { destinations, products, tx } from "@/lib/content";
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
    keys: ["destino", "playa", "lugar", "buscar", "beach", "place", "where"],
    target: { kind: "section", id: "destinos" },
    es: "Los destinos están en un carrusel: busca por nombre, filtra y abre la ficha. Si me dices Cancún, Kioto o Torres, te cuento la época.",
    en: "Destinations are a carousel: search by name, filter and open the card. Name Cancún, Kyoto or Torres and I’ll tell you the season.",
  },
  {
    keys: ["planeta", "globo", "mapa", "ruta", "globe", "map", "world"],
    target: { kind: "section", id: "planeta" },
    es: "El planeta usa el azul más oscuro de Gateworld. Gíralo y traza la ruta desde Tijuana.",
    en: "The planet uses Gateworld’s darkest blue. Spin it and trace the route from Tijuana.",
  },
  {
    keys: ["agenda", "calendario", "fecha", "calendar"],
    target: { kind: "section", id: "agenda" },
    es: "La agenda guarda tus fechas en este navegador, junto con los ejemplos del archivo. Pídeme el itinerario y lo armo día a día.",
    en: "The agenda stores your dates in this browser, plus the archive samples. Ask me for the itinerary and I’ll build it day by day.",
  },
  {
    keys: ["asesor", "asesores", "experto", "advisor"],
    target: { kind: "section", id: "asesores" },
    es: "Cada asesor puede armarte el itinerario de lo que ya agendaste. El chat sigue siendo automático: no hay una persona en línea.",
    en: "Each advisor can build the itinerary of what you already scheduled. Chat stays automatic: nobody is online.",
  },
  {
    keys: ["tienda", "comprar", "merch", "bolsa", "gorra", "playera", "suéter", "sueter", "peluche", "estampa", "bangkok", "shop", "buy", "cart"],
    target: { kind: "section", id: "tienda" },
    es: "En la tienda están la bolsa, la gorra, la playera, el suéter, mi peluche y la estampa de Bangkok. Pasa el cursor sobre la foto para ver el otro ángulo, y al elegirla se abre la ficha en esta misma página.",
    en: "The shop has the tote, cap, tee, sweater, my plush and the Bangkok print. Hover the photo to see the other angle, and choosing it opens the product page in this same tab.",
  },
  {
    keys: ["reseña", "resena", "comunidad", "opinión", "opinion", "review"],
    target: { kind: "section", id: "comunidad" },
    es: "En comunidad lees y dejas reseñas. Se quedan en este navegador.",
    en: "In community you read and leave reviews. They stay in this browser.",
  },
  {
    keys: ["video", "promocional", "clip"],
    target: { kind: "section", id: "videos" },
    es: "Los videos promocionales están en alta, listos para reproducirse en su sección.",
    en: "The promotional videos are the sharper cuts, ready in their own section.",
  },
  {
    keys: ["suscrip", "plan premium", "planes", "precio", "price", "subscription"],
    target: { kind: "section", id: "planes" },
    es: "Hay tres planes de demostración. Elegir uno no abre un cobro. Abajo está la tabla comparativa.",
    en: "There are three demo plans. Choosing one does not start a payment. The comparison table sits underneath.",
  },
  {
    keys: ["contacto", "correo", "teléfono", "telefono", "contact", "email"],
    target: { kind: "section", id: "contacto" },
    es: "El formulario de contacto se guarda en este navegador. Instagram, TikTok y Facebook están centrados al pie.",
    en: "The contact form is stored in this browser. Instagram, TikTok and Facebook sit centered in the footer.",
  },
  {
    keys: ["cómo funciona", "como funciona", "pasos", "how", "qué es", "que es", "gateworld"],
    target: { kind: "section", id: "como" },
    es: "Gateworld te ayuda a mirar el mundo, armar la agenda y pedir un itinerario. No vende boletos.",
    en: "Gateworld helps you look at the world, build an agenda and ask for an itinerary. It does not sell tickets.",
  },
  {
    keys: ["términos", "terminos", "condiciones", "terms"],
    target: { kind: "policy", slug: "terminos" },
    es: "Los términos están en su página, con el PDF oficial para abrirlos.",
    en: "The terms have their own page, with the official PDF to open.",
  },
  {
    keys: ["ética", "etica", "ethics", "conducta", "código", "codigo"],
    target: { kind: "policy", slug: "conducta" },
    es: "El código de ética está en normas de comportamiento, y el PDF se abre desde esa página.",
    en: "The code of ethics lives with the community standards, and the PDF opens from that page.",
  },
  {
    keys: ["privacidad", "privacy", "datos", "cookies"],
    target: { kind: "policy", slug: "privacidad" },
    es: "La privacidad explica que la cuenta, la agenda y el carrito viven en este navegador.",
    en: "Privacy explains that the account, agenda and cart live in this browser.",
  },
  {
    keys: ["entrar", "cuenta", "login", "sesión", "sesion", "registr"],
    target: { kind: "section", id: "como" },
    es: "Para ver el menú completo crea una cuenta, acepta los términos y el código de ética, y entra. Todo queda guardado en este navegador.",
    en: "To open the full menu, create an account, accept the terms and the code of ethics, and sign in. Everything stays in this browser.",
  },
];

export function guideReply(raw: string, lang: Lang): { text: string; target?: GuideTarget; mood: GuideMood } {
  const q = raw.trim().toLowerCase();
  if (!q) {
    return {
      mood: "think",
      text: lang === "es" ? "Escribe qué quieres encontrar. Puedo llevarte o armarte el itinerario." : "Tell me what you want to find. I can take you there or build the itinerary.",
    };
  }
  if (/gracias|thanks|thank you/.test(q)) {
    return {
      mood: "happy",
      text: lang === "es" ? "Cuando quieras. Sigo aquí, a la derecha, con el mapa." : "Anytime. I’m still here on the right, map in wing.",
    };
  }
  if (/^(hola|hello|hi|hey|buenas|buenos)/.test(q) || q.includes("quien eres") || q.includes("quién eres") || q.includes("who are you") || q === "nuvira") {
    return {
      mood: "wave",
      text:
        lang === "es"
          ? "Soy Nuvira, el ave guía de Gateworld. Llevo el clipboard con la ruta. Pregúntame por un destino, tu itinerario, la tienda o los planes, y te llevo."
          : "I’m Nuvira, Gateworld’s guide bird. I keep the route on my clipboard. Ask about a place, your itinerary, the shop or the plans, and I’ll take you there.",
    };
  }
  const place = destinations.find((item) => {
    const names = [item.name.es, item.name.en, item.country.es, item.country.en, item.id, ...item.keywords];
    return names.some((name) => name.length > 3 && q.includes(name.toLowerCase()));
  });
  if (place) {
    const sights = place.highlights
      .slice(0, 3)
      .map((item) => tx(lang, item))
      .join(", ");
    return {
      mood: "point",
      target: { kind: "section", id: "destinos" },
      text:
        lang === "es"
          ? `${tx(lang, place.name)}, ${tx(lang, place.country)}. ${tx(lang, place.summary)} Mejor época: ${tx(lang, place.season)}. Yo iría por ${sights}.`
          : `${tx(lang, place.name)}, ${tx(lang, place.country)}. ${tx(lang, place.summary)} Best time: ${tx(lang, place.season)}. I’d go for ${sights}.`,
    };
  }
  const piece = products.find((item) => {
    const names = [item.name.es, item.name.en, item.id];
    return names.some((name) => q.includes(name.toLowerCase()));
  });
  if (piece) {
    return {
      mood: "happy",
      target: { kind: "section", id: "tienda" },
      text:
        lang === "es"
          ? `${tx(lang, piece.name)}: ${tx(lang, piece.description)} ${tx(lang, piece.material)}, ${tx(lang, piece.size)}. Toca la foto en la tienda para verla de cerca.`
          : `${tx(lang, piece.name)}: ${tx(lang, piece.description)} ${tx(lang, piece.material)}, ${tx(lang, piece.size)}. Tap the photo in the shop to see it up close.`,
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
        ? "No ubico eso. Prueba con un destino, el itinerario, la tienda, el planeta, asesores, videos o los términos."
        : "I can’t place that. Try a destination, the itinerary, the shop, the planet, advisors, videos or the terms.",
  };
}
