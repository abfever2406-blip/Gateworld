import { addDays, format, parseISO } from "date-fns";
import { enUS, es as esLocale } from "date-fns/locale";
import { archiveActivities, archiveFlights, archiveHotels, archiveRooms, sqlCalendarTrips } from "@/lib/archive";
import { destinations, findDestination, tx, type Advisor } from "@/lib/content";
import type { Lang } from "@/lib/messages";
import type { Trip } from "@/lib/store";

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
  trips?: Trip[];
};

export type ChatBackend = {
  mode: ChatMode;
  reply: (input: ChatTurnInput) => Promise<string>;
};

export function mergedTrips(stored: Trip[]) {
  const ids = new Set(stored.map((trip) => trip.id));
  return [...stored, ...sqlCalendarTrips.filter((trip) => !ids.has(trip.id))].sort((a, b) =>
    a.start === b.start ? a.time.localeCompare(b.time) : a.start.localeCompare(b.start),
  );
}

export function buildItinerary(stored: Trip[], lang: Lang, advisorName: string) {
  const trips = mergedTrips(stored);
  const locale = lang === "es" ? esLocale : enUS;
  if (!trips.length) {
    return lang === "es"
      ? `${advisorName}: tu agenda está vacía. Agrega un viaje y te armo el día a día.`
      : `${advisorName}: your agenda is empty. Add a trip and I’ll build the day by day.`;
  }
  const blocks = trips.slice(0, 8).map((trip, index) => {
    const dest = findDestination(trip.destinationId);
    const place = dest ? tx(lang, dest.name) : trip.title;
    const country = dest ? tx(lang, dest.country) : "";
    let when = trip.start;
    try {
      const date = parseISO(trip.start);
      when = format(date, lang === "es" ? "d MMM yyyy" : "MMM d, yyyy", { locale });
      if (trip.days > 1) {
        when +=
          lang === "es"
            ? ` al ${format(addDays(date, trip.days - 1), "d MMM", { locale })}`
            : ` to ${format(addDays(date, trip.days - 1), "MMM d", { locale })}`;
      }
    } catch {
      when = trip.start;
    }
    const flight = dest ? archiveFlights.find((item) => item.to === dest.name.es) : undefined;
    const hotel = dest ? archiveHotels.find((item) => item.city === dest.name.es) : undefined;
    const room = hotel ? archiveRooms.find((item) => item.hotelId === hotel.id) : undefined;
    const acts = dest
      ? [
          ...archiveActivities.filter((item) => item.place === dest.name.es).map((item) => item.name),
          ...dest.activities.slice(0, 2).map((item) => tx(lang, item.name)),
        ]
      : [];
    const uniqueActs = [...new Set(acts)].slice(0, 3);
    const highlights = dest
      ? dest.highlights
          .slice(0, 2)
          .map((item) => tx(lang, item))
          .join(", ")
      : "";
    const stay = hotel
      ? lang === "es"
        ? `Hospedaje de referencia: ${hotel.name}${room ? `, ${room.type}` : ""}.`
        : `Reference stay: ${hotel.name}${room ? `, ${room.type}` : ""}.`
      : dest?.stays[0]
        ? lang === "es"
          ? `Dónde quedarse: ${dest.stays[0].name}.`
          : `Where to stay: ${dest.stays[0].name}.`
        : "";
    const days =
      lang === "es" ? `Duración: ${trip.days} día${trip.days === 1 ? "" : "s"}.` : `Length: ${trip.days} day${trip.days === 1 ? "" : "s"}.`;
    const pace = uniqueActs.length
      ? lang === "es"
        ? `Día a día: llegada, luego ${uniqueActs.join(" · ")}${highlights ? `. No te pierdas ${highlights}` : ""}.`
        : `Day by day: arrival, then ${uniqueActs.join(" · ")}${highlights ? `. Don't miss ${highlights}` : ""}.`
      : highlights
        ? lang === "es"
          ? `Día a día: llegada, tiempo para ${highlights}, y salida el último día.`
          : `Day by day: arrival, time for ${highlights}, and departure on the last day.`
        : "";
    return [
      `${index + 1}. ${when} · ${trip.time} — ${trip.title}`,
      country ? (lang === "es" ? `Destino: ${place}, ${country}.` : `Place: ${place}, ${country}.`) : "",
      days,
      flight
        ? lang === "es"
          ? `Vuelo de referencia: ${flight.airline}, ${flight.from} → ${flight.to}, $${flight.price.toLocaleString("es-MX")} MXN.`
          : `Reference flight: ${flight.airline}, ${flight.from} → ${flight.to}, MXN $${flight.price.toLocaleString("en-US")}.`
        : "",
      stay,
      pace,
      trip.notes ? (lang === "es" ? `Nota tuya: ${trip.notes}` : `Your note: ${trip.notes}`) : "",
    ]
      .filter(Boolean)
      .join("\n");
  });
  const extra =
    trips.length > 8
      ? lang === "es"
        ? `\n\nHay ${trips.length - 8} fechas más en la agenda.`
        : `\n\n${trips.length - 8} more dates are on the agenda.`
      : "";
  const intro =
    lang === "es"
      ? `${advisorName}: este es el itinerario de lo que ya tienes agendado. Los precios son del archivo de ejemplo, no una venta.`
      : `${advisorName}: this is the itinerary for what you already scheduled. Prices come from the sample archive, not a sale.`;
  return `${intro}\n\n${blocks.join("\n\n")}${extra}`;
}

function destinationHit(text: string) {
  const q = text.toLowerCase();
  return destinations.find((d) => {
    const names = [d.name.es, d.name.en, d.country.es, d.country.en, ...d.keywords];
    return names.some((n) => n.length > 3 && q.includes(n.toLowerCase()));
  });
}

export const localAssistant: ChatBackend = {
  mode: "automated",
  async reply({ lang, advisor, text, trips = [] }) {
    await new Promise((resolve) => setTimeout(resolve, 420));
    const q = text.toLowerCase();
    const specialty = tx(lang, advisor.specialty);
    if (/itinerario|itinerary|mi viaje|viaje agend|my trip|what('| i)s planned|qué tengo|que tengo/.test(q)) {
      return buildItinerary(trips, lang, advisor.name);
    }
    const hit = destinationHit(text);
    if (hit) {
      const highlights = hit.highlights
        .slice(0, 3)
        .map((h) => tx(lang, h))
        .join(", ");
      const stay = hit.stays[0]?.name;
      if (lang === "en") {
        return `${advisor.name} would start in ${tx(lang, hit.name)} (${tx(lang, hit.country)}): ${tx(lang, hit.summary)} Best time: ${tx(lang, hit.season)}. Worth the days: ${highlights}.${stay ? ` A reference stay is ${stay}.` : ""} I answer from the catalog, with ${advisor.name}'s focus on ${specialty}. I am not ${advisor.name} in person.`;
      }
      return `${advisor.name} empezaría por ${tx(lang, hit.name)} (${tx(lang, hit.country)}): ${tx(lang, hit.summary)} Mejor época: ${tx(lang, hit.season)}. Vale la pena: ${highlights}.${stay ? ` Un hospedaje de referencia es ${stay}.` : ""} Respondo con el catálogo y el enfoque de ${advisor.name} en ${specialty}. No soy ${advisor.name} en persona.`;
    }
    if (lang === "en") {
      return `I’m speaking in ${advisor.name}'s area (${specialty}). Ask for your itinerary, or name a place — Cancún, Kyoto, Torres del Paine — and I’ll sketch season, stays and highlights. A human advisor is not connected.`;
    }
    return `Hablo en el terreno de ${advisor.name} (${specialty}). Pídeme tu itinerario, o nombra un lugar — Cancún, Kioto, Torres del Paine — y te armo época, hospedaje e imperdibles. No hay un asesor humano conectado.`;
  },
};

export function assistantReply(input: ChatTurnInput) {
  return localAssistant.reply(input);
}

export function describeMode(lang: Lang, advisorId: string) {
  const place = findDestination(advisorId);
  return { mode: localAssistant.mode, place, lang };
}
