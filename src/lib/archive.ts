/** Public rows from the original Gateworld SQL. Passwords are not included. */

import type { Trip } from "@/lib/store";

export const archiveFlights = [
  { id: 1, airline: "Volaris", price: 2890, to: "Cancún", from: "Tijuana", date: "2026-12-12" },
  { id: 2, airline: "Aeroméxico", price: 2150, to: "Ciudad de México", from: "Tijuana", date: "2026-12-20" },
  { id: 3, airline: "Viva Aerobus", price: 1760, to: "Guadalajara", from: "Tijuana", date: "2027-01-03" },
  { id: 4, airline: "Volaris", price: 1980, to: "Los Cabos", from: "Tijuana", date: "2027-01-15" },
  { id: 5, airline: "Iberia", price: 14500, to: "Madrid", from: "Tijuana", date: "2027-02-02" },
  { id: 6, airline: "Delta", price: 5200, to: "Nueva York", from: "Tijuana", date: "2027-02-10" },
];

export const archiveHotels = [
  { id: 1, name: "Gran Caribe Resort", phone: "9981234567", address: "Blvd. Kukulcán km 9", city: "Cancún", country: "México" },
  { id: 2, name: "Hotel Reforma Centro", phone: "5555123456", address: "Av. Reforma 222", city: "Ciudad de México", country: "México" },
  { id: 3, name: "Playa Azul Suites", phone: "6241239876", address: "Camino de la Playa 45", city: "Los Cabos", country: "México" },
  { id: 4, name: "Casa Gran Vía", phone: "910001122", address: "Gran Vía 28", city: "Madrid", country: "España" },
];

export const archiveRooms = [
  { id: 1, hotelId: 1, price: 1450, capacity: 2, type: "Vista al mar" },
  { id: 2, hotelId: 1, price: 2300, capacity: 4, type: "Suite familiar" },
  { id: 3, hotelId: 2, price: 980, capacity: 2, type: "Estándar" },
  { id: 4, hotelId: 2, price: 1500, capacity: 3, type: "Superior" },
  { id: 5, hotelId: 3, price: 1720, capacity: 2, type: "Junior suite" },
  { id: 6, hotelId: 3, price: 2600, capacity: 4, type: "Suite frente al mar" },
  { id: 7, hotelId: 4, price: 1900, capacity: 2, type: "Doble" },
  { id: 8, hotelId: 4, price: 2400, capacity: 3, type: "Triple" },
];

export const archiveActivities = [
  { name: "Snorkel en Isla Mujeres", place: "Cancún", price: 850, start: "2026-12-14", end: "2026-12-15" },
  { name: "Tour Teotihuacán", place: "Ciudad de México", price: 620, start: "2026-12-22", end: "2026-12-22" },
  { name: "Paseo en velero atardecer", place: "Los Cabos", price: 1100, start: "2027-01-16", end: "2027-01-16" },
  { name: "Tour de tapas", place: "Madrid", price: 700, start: "2027-02-04", end: "2027-02-04" },
];

export const sqlDestinations = [
  { sqlId: 1, id: "cancun", name: "Cancún" },
  { sqlId: 2, id: "cdmx", name: "Ciudad de México" },
  { sqlId: 3, id: "los-cabos", name: "Los Cabos" },
  { sqlId: 4, id: "machu-picchu", name: "Machu Picchu" },
  { sqlId: 5, id: "rio", name: "Río de Janeiro" },
  { sqlId: 6, id: "buenos-aires", name: "Buenos Aires" },
  { sqlId: 7, id: "nyc", name: "Nueva York" },
  { sqlId: 8, id: "paris", name: "París" },
  { sqlId: 9, id: "roma", name: "Roma" },
  { sqlId: 10, id: "madrid", name: "Madrid" },
  { sqlId: 11, id: "santorini", name: "Santorini" },
  { sqlId: 12, id: "reikiavik", name: "Reikiavik" },
  { sqlId: 13, id: "el-cairo", name: "El Cairo" },
  { sqlId: 14, id: "ciudad-del-cabo", name: "Ciudad del Cabo" },
  { sqlId: 15, id: "kioto", name: "Kioto" },
  { sqlId: 16, id: "bali", name: "Bali" },
  { sqlId: 17, id: "sidney", name: "Sídney" },
];

export const archiveReservation = {
  id: 1,
  agenda: "Viaje a Cancún",
  created: "2026-11-01",
  total: 4340,
  flightId: 1,
  hotelId: 1,
  roomId: 1,
};

export const migrationMap = [
  { table: "destino", rows: 17, where: "Tarjetas de destinos", note: "Los 17 lugares del SQL. Marrakech, Lisboa, Vancouver, Torres del Paine y Seúl se agregaron después y no están en el archivo." },
  { table: "agenda + agenda_destino", rows: 2, where: "Ejemplos de la agenda", note: "Viaje a Cancún, y Verano en Europa ligado a París (8) y Roma (9)." },
  { table: "vuelo", rows: 6, where: "Lista de vuelos", note: "Todos salen de Tijuana. Son precios de ejemplo." },
  { table: "hotel", rows: 4, where: "Ficha del destino y esta lista", note: "El teléfono pasó de INT a texto en datos_ejemplo.sql porque un INT no cabe un número de 10 dígitos." },
  { table: "habitacion", rows: 8, where: "Bajo cada hotel", note: "Dos tipos por hotel, unidas por fk_hotel." },
  { table: "reservacion", rows: 1, where: "Reserva armada", note: "Une agenda 1, vuelo 1, hotel 1 y habitación 1. Total 4,340." },
  { table: "actividad", rows: 4, where: "Lista de actividades", note: "En el SQL las cuatro apuntan a la reserva 1, aunque el lugar no sea Cancún." },
  { table: "asesor", rows: 3, where: "Laura, Carlos y Ana", note: "Mateo, Sofía, Diego, Elena y Valeria no vienen del SQL." },
  { table: "usuario", rows: 1, where: "No se muestra la clave", note: "Hay un usuario de demostración ligado al asesor 1. La contraseña no se copia a la página." },
  { table: "pago", rows: 0, where: "Sin filas", note: "La tabla existe en el esquema y no tiene datos, así que no hay cobros que migrar." },
  { table: "administrador", rows: 1, where: "Omitida", note: "Solo credenciales. No se publican." },
];

const placeId: Record<string, string> = {
  Cancún: "cancun",
  "Ciudad de México": "cdmx",
  "Los Cabos": "los-cabos",
  Madrid: "madrid",
  "Nueva York": "nyc",
  Guadalajara: "guadalajara",
};

export const sqlCalendarTrips: Trip[] = [
  ...archiveFlights.map((flight) => {
    const hotel = archiveHotels.find((item) => item.city === flight.to);
    const room = hotel ? archiveRooms.find((item) => item.hotelId === hotel.id) : undefined;
    const reserved = flight.id === archiveReservation.flightId;
    return {
      id: `sql-flight-${flight.id}`,
      title: `${flight.airline} · ${flight.to}`,
      destinationId: placeId[flight.to] ?? "cancun",
      start: flight.date,
      time: "09:00",
      days: 1,
      demo: true,
      notes: [
        `${flight.from} → ${flight.to} · $${flight.price.toLocaleString("es-MX")} MXN`,
        hotel ? `${hotel.name}, ${hotel.address}. ${room ? `${room.type}, ${room.capacity} pers., $${room.price.toLocaleString("es-MX")} MXN` : ""}` : "",
        reserved ? `Reserva del ${archiveReservation.created}. Total $${archiveReservation.total.toLocaleString("es-MX")} MXN.` : "",
      ]
        .filter(Boolean)
        .join(" "),
    };
  }),
  ...archiveActivities.map((item, index) => ({
    id: `sql-activity-${index + 1}`,
    title: item.name,
    destinationId: placeId[item.place] ?? "cancun",
    start: item.start,
    time: "11:00",
    days: 1,
    demo: true,
    notes: `${item.place} · $${item.price.toLocaleString("es-MX")} MXN${item.end !== item.start ? ` · hasta ${item.end}` : ""}`,
  })),
];
