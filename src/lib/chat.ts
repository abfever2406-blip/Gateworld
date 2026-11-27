import { destinations, findDestination, tx, type Advisor } from "@/lib/content";
import type { Lang } from "@/lib/messages";

/**
 * Chat backend contract.
 * `automated` is the only mode shipped today.
 * A later WebSocket, Firebase or HTTP adapter can implement the same function
 * and return mode: "human" once a real advisor session exists.
 */
export type ChatMode = "automated" | "human";

export type ChatTurnInput = {
  lang: Lang;
  advisor: Advisor;
  text: string;
  historyLength: number;
};

export type ChatBackend = {
  mode: ChatMode;
  reply: (input: ChatTurnInput) => Promise<string>;
};

function destinationHit(text: string) {
  const q = text.toLowerCase();
  return destinations.find((d) => {
    const names = [d.name.es, d.name.en, d.country.es, d.country.en, ...d.keywords];
    return names.some((n) => n.length > 3 && q.includes(n.toLowerCase()));
  });
}

export const localAssistant: ChatBackend = {
  mode: "automated",
  async reply({ lang, advisor, text }) {
    await new Promise((resolve) => setTimeout(resolve, 420));
    const hit = destinationHit(text);
    const specialty = tx(lang, advisor.specialty);
    if (hit) {
      const highlights = hit.highlights
        .slice(0, 3)
        .map((h) => tx(lang, h))
        .join(", ");
      if (lang === "en") {
        return `${tx(lang, hit.name)} (${tx(lang, hit.country)}): ${tx(lang, hit.summary)} Best time: ${tx(lang, hit.season)}. Worth your time: ${highlights}. I can only use the catalog — I am not ${advisor.name}.`;
      }
      return `${tx(lang, hit.name)} (${tx(lang, hit.country)}): ${tx(lang, hit.summary)} Mejor época: ${tx(lang, hit.season)}. Conviene ver: ${highlights}. Solo uso el catálogo: no soy ${advisor.name}.`;
    }
    if (lang === "en") {
      return `I am Gateworld's automated assistant, focused on the same area as ${advisor.name} (${specialty}). Ask me about a destination by name — Cancún, Kyoto, Torres del Paine — and I will summarize season and highlights. A human advisor is not connected.`;
    }
    return `Soy el asistente automático de Gateworld, en el mismo terreno que ${advisor.name} (${specialty}). Pregúntame por un destino con su nombre — Cancún, Kioto, Torres del Paine — y te resumo época e imperdibles. No hay un asesor humano conectado.`;
  },
};

export function assistantReply(input: ChatTurnInput) {
  return localAssistant.reply(input);
}

export function describeMode(lang: Lang, advisorId: string) {
  const place = findDestination(advisorId);
  return { mode: localAssistant.mode, place };
}
