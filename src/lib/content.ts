import type { Lang } from "@/lib/messages";

export type Bi = { es: string; en: string };
export const tx = (lang: Lang, value: Bi) => value[lang];

export type Continent = "america" | "europe" | "africa" | "asia" | "oceania";
export type Category = "beach" | "culture" | "adventure" | "city";

export type Destination = {
  id: string;
  name: Bi;
  country: Bi;
  continent: Continent;
  category: Category;
  summary: Bi;
  highlights: Bi[];
  season: Bi;
  language: Bi;
  currency: Bi;
  climate: Bi;
  lat: number;
  lon: number;
  image: string;
  fallback: string;
  keywords: string[];
  stays: { name: string; address: Bi }[];
  activities: { name: Bi; description: Bi }[];
  references: Bi[];
};

const svg = (file: string) => `/media/svg/${file}`;
const photo = (id: string) => `/media/dest/${id}.jpg`;

function dest(partial: Destination): Destination {
  return partial;
}

export const destinations: Destination[] = [
  dest({
    id: "cancun",
    name: { es: "Cancún", en: "Cancún" },
    country: { es: "México", en: "Mexico" },
    continent: "america",
    category: "beach",
    summary: {
      es: "Caribe mexicano de arena blanca y mar turquesa, puerta de entrada a la cultura maya.",
      en: "Mexico's Caribbean of white sand and turquoise water, a gateway to Maya culture.",
    },
    highlights: [
      { es: "Isla Mujeres", en: "Isla Mujeres" },
      { es: "Chichén Itzá", en: "Chichén Itzá" },
      { es: "Tulum", en: "Tulum" },
      { es: "Cenotes de la Riviera Maya", en: "Riviera Maya cenotes" },
    ],
    season: { es: "Diciembre a abril", en: "December to April" },
    language: { es: "Español", en: "Spanish" },
    currency: { es: "Peso mexicano", en: "Mexican peso" },
    climate: { es: "Tropical", en: "Tropical" },
    lat: 21.1619,
    lon: -86.8515,
    image: photo("cancun"),
    fallback: svg("cancun.svg"),
    keywords: ["playa", "beach", "caribe", "maya", "méxico", "mexico", "cenote"],
    stays: [{ name: "Gran Caribe Resort", address: { es: "Blvd. Kukulcán km 9, Cancún", en: "Blvd. Kukulcán km 9, Cancún" } }],
    activities: [
      {
        name: { es: "Snorkel en Isla Mujeres", en: "Snorkeling at Isla Mujeres" },
        description: { es: "Recorrido en lancha con equipo incluido. Ejemplo de referencia.", en: "Boat outing with gear included. Reference example." },
      },
    ],
    references: [
      { es: "Ejemplo de archivo: un vuelo Tijuana–Cancún figuraba en 2,890 MXN. No es una tarifa viva ni una venta.", en: "Archive example: a Tijuana–Cancún flight was listed at MXN 2,890. Not a live fare or a sale." },
    ],
  }),
  dest({
    id: "cdmx",
    name: { es: "Ciudad de México", en: "Mexico City" },
    country: { es: "México", en: "Mexico" },
    continent: "america",
    category: "culture",
    summary: {
      es: "Capital enorme y vibrante, con museos, mercados, arquitectura prehispánica y una cocina enorme.",
      en: "A huge, vivid capital of museums, markets, pre-Hispanic architecture and a vast cuisine.",
    },
    highlights: [
      { es: "Zócalo y Catedral", en: "Zócalo and the Cathedral" },
      { es: "Teotihuacán", en: "Teotihuacan" },
      { es: "Museo Frida Kahlo", en: "Frida Kahlo Museum" },
      { es: "Xochimilco", en: "Xochimilco" },
    ],
    season: { es: "Marzo a mayo y octubre a noviembre", en: "March to May and October to November" },
    language: { es: "Español", en: "Spanish" },
    currency: { es: "Peso mexicano", en: "Mexican peso" },
    climate: { es: "Templado de altura", en: "Highland temperate" },
    lat: 19.4326,
    lon: -99.1332,
    image: photo("cdmx"),
    fallback: svg("ciudad-de-mexico.svg"),
    keywords: ["cultura", "culture", "museo", "frida", "mexico", "cdmx"],
    stays: [{ name: "Hotel Reforma Centro", address: { es: "Av. Reforma 222", en: "Av. Reforma 222" } }],
    activities: [
      {
        name: { es: "Tour Teotihuacán", en: "Teotihuacan tour" },
        description: { es: "Visita guiada de ejemplo, con transporte de referencia.", en: "Sample guided visit with reference transport." },
      },
    ],
    references: [
      { es: "Ejemplo de archivo: Tijuana–Ciudad de México en 2,150 MXN. No se puede comprar aquí.", en: "Archive example: Tijuana–Mexico City at MXN 2,150. It cannot be bought here." },
    ],
  }),
  dest({
    id: "los-cabos",
    name: { es: "Los Cabos", en: "Los Cabos" },
    country: { es: "México", en: "Mexico" },
    continent: "america",
    category: "beach",
    summary: {
      es: "Donde el desierto de Baja California se encuentra con el mar: acantilados, playas y ballenas.",
      en: "Where the Baja California desert meets the sea: cliffs, beaches and whales.",
    },
    highlights: [
      { es: "El Arco de Cabo San Lucas", en: "El Arco at Cabo San Lucas" },
      { es: "Playa del Amor", en: "Lover's Beach" },
      { es: "Avistamiento de ballenas", en: "Whale watching" },
      { es: "San José del Cabo", en: "San José del Cabo" },
    ],
    season: { es: "Noviembre a junio", en: "November to June" },
    language: { es: "Español", en: "Spanish" },
    currency: { es: "Peso mexicano", en: "Mexican peso" },
    climate: { es: "Desértico cálido", en: "Hot desert" },
    lat: 22.8905,
    lon: -109.9167,
    image: photo("los-cabos"),
    fallback: svg("los-cabos.svg"),
    keywords: ["playa", "beach", "baja", "arco", "desierto", "cabo"],
    stays: [{ name: "Playa Azul Suites", address: { es: "Camino de la Playa 45", en: "Camino de la Playa 45" } }],
    activities: [
      {
        name: { es: "Paseo en velero al atardecer", en: "Sunset sail" },
        description: { es: "Navegación de ejemplo con bebidas y música.", en: "Sample sail with drinks and music." },
      },
    ],
    references: [
      { es: "Ejemplo de archivo: Tijuana–Los Cabos en 1,980 MXN. Solo referencia.", en: "Archive example: Tijuana–Los Cabos at MXN 1,980. Reference only." },
    ],
  }),
  dest({
    id: "machu-picchu",
    name: { es: "Machu Picchu", en: "Machu Picchu" },
    country: { es: "Perú", en: "Peru" },
    continent: "america",
    category: "adventure",
    summary: {
      es: "Ciudadela inca del siglo XV en lo alto de los Andes, entre las nuevas siete maravillas.",
      en: "A 15th-century Inca citadel high in the Andes, one of the new seven wonders.",
    },
    highlights: [
      { es: "Camino Inca", en: "Inca Trail" },
      { es: "Valle Sagrado", en: "Sacred Valley" },
      { es: "Cusco", en: "Cusco" },
      { es: "Montaña de Siete Colores", en: "Rainbow Mountain" },
    ],
    season: { es: "Mayo a septiembre", en: "May to September" },
    language: { es: "Español y quechua", en: "Spanish and Quechua" },
    currency: { es: "Sol peruano", en: "Peruvian sol" },
    climate: { es: "Andino, seco de mayo a septiembre", en: "Andean, dry from May to September" },
    lat: -13.1631,
    lon: -72.545,
    image: photo("machu-picchu"),
    fallback: svg("machu-picchu.svg"),
    keywords: ["aventura", "adventure", "inca", "peru", "perú", "andes", "cusco"],
    stays: [],
    activities: [],
    references: [],
  }),
  dest({
    id: "rio",
    name: { es: "Río de Janeiro", en: "Rio de Janeiro" },
    country: { es: "Brasil", en: "Brazil" },
    continent: "america",
    category: "beach",
    summary: {
      es: "Ciudad entre montañas y mar, famosa por sus playas, su samba y su carnaval.",
      en: "A city between mountains and sea, known for beaches, samba and carnival.",
    },
    highlights: [
      { es: "Cristo Redentor", en: "Christ the Redeemer" },
      { es: "Pan de Azúcar", en: "Sugarloaf" },
      { es: "Ipanema", en: "Ipanema" },
      { es: "Escalera Selarón", en: "Selarón Steps" },
    ],
    season: { es: "Diciembre a marzo", en: "December to March" },
    language: { es: "Portugués", en: "Portuguese" },
    currency: { es: "Real brasileño", en: "Brazilian real" },
    climate: { es: "Tropical", en: "Tropical" },
    lat: -22.9068,
    lon: -43.1729,
    image: photo("rio"),
    fallback: svg("rio-de-janeiro.svg"),
    keywords: ["playa", "beach", "brasil", "brazil", "samba", "carnaval"],
    stays: [],
    activities: [],
    references: [],
  }),
  dest({
    id: "buenos-aires",
    name: { es: "Buenos Aires", en: "Buenos Aires" },
    country: { es: "Argentina", en: "Argentina" },
    continent: "america",
    category: "culture",
    summary: {
      es: "Capital elegante y apasionada, cuna del tango, con cafés históricos y mucha vida cultural.",
      en: "An elegant, passionate capital, home of tango, historic cafés and a full cultural life.",
    },
    highlights: [
      { es: "La Boca y Caminito", en: "La Boca and Caminito" },
      { es: "Teatro Colón", en: "Teatro Colón" },
      { es: "Recoleta", en: "Recoleta" },
      { es: "San Telmo", en: "San Telmo" },
    ],
    season: { es: "Marzo a mayo y septiembre a noviembre", en: "March to May and September to November" },
    language: { es: "Español", en: "Spanish" },
    currency: { es: "Peso argentino", en: "Argentine peso" },
    climate: { es: "Templado húmedo", en: "Humid temperate" },
    lat: -34.6037,
    lon: -58.3816,
    image: photo("buenos-aires"),
    fallback: svg("buenos-aires.svg"),
    keywords: ["cultura", "tango", "argentina", "café", "cafe"],
    stays: [],
    activities: [],
    references: [],
  }),
  dest({
    id: "nyc",
    name: { es: "Nueva York", en: "New York" },
    country: { es: "Estados Unidos", en: "United States" },
    continent: "america",
    category: "city",
    summary: {
      es: "La ciudad que nunca duerme: rascacielos, teatro, museos y barrios para todos los ritmos.",
      en: "The city that never sleeps: towers, theater, museums and neighborhoods for every pace.",
    },
    highlights: [
      { es: "Estatua de la Libertad", en: "Statue of Liberty" },
      { es: "Central Park", en: "Central Park" },
      { es: "Times Square", en: "Times Square" },
      { es: "Museo Metropolitano", en: "The Met" },
    ],
    season: { es: "Abril a junio y septiembre a noviembre", en: "April to June and September to November" },
    language: { es: "Inglés", en: "English" },
    currency: { es: "Dólar estadounidense", en: "US dollar" },
    climate: { es: "Continental, inviernos fríos", en: "Continental, cold winters" },
    lat: 40.7128,
    lon: -74.006,
    image: photo("nyc"),
    fallback: svg("nueva-york.svg"),
    keywords: ["ciudad", "city", "nueva york", "new york", "museo"],
    stays: [],
    activities: [],
    references: [
      { es: "Ejemplo de archivo: Tijuana–Nueva York en 5,200 MXN. No es una oferta actual.", en: "Archive example: Tijuana–New York at MXN 5,200. Not a current offer." },
    ],
  }),
  dest({
    id: "paris",
    name: { es: "París", en: "Paris" },
    country: { es: "Francia", en: "France" },
    continent: "europe",
    category: "culture",
    summary: {
      es: "La ciudad de la luz: arte, moda, gastronomía y monumentos a orillas del Sena.",
      en: "The city of light: art, fashion, food and monuments along the Seine.",
    },
    highlights: [
      { es: "Torre Eiffel", en: "Eiffel Tower" },
      { es: "Museo del Louvre", en: "The Louvre" },
      { es: "Montmartre", en: "Montmartre" },
      { es: "Versalles", en: "Versailles" },
    ],
    season: { es: "Abril a junio y septiembre a octubre", en: "April to June and September to October" },
    language: { es: "Francés", en: "French" },
    currency: { es: "Euro", en: "Euro" },
    climate: { es: "Templado oceánico", en: "Oceanic temperate" },
    lat: 48.8566,
    lon: 2.3522,
    image: photo("paris"),
    fallback: svg("paris.svg"),
    keywords: ["cultura", "france", "francia", "eiffel", "arte", "art"],
    stays: [],
    activities: [],
    references: [],
  }),
  dest({
    id: "roma",
    name: { es: "Roma", en: "Rome" },
    country: { es: "Italia", en: "Italy" },
    continent: "europe",
    category: "culture",
    summary: {
      es: "Museo al aire libre con casi tres mil años de historia en cada esquina.",
      en: "An open-air museum with nearly three thousand years of history on every corner.",
    },
    highlights: [
      { es: "Coliseo y Foro Romano", en: "Colosseum and Roman Forum" },
      { es: "Ciudad del Vaticano", en: "Vatican City" },
      { es: "Fontana de Trevi", en: "Trevi Fountain" },
      { es: "Panteón", en: "Pantheon" },
    ],
    season: { es: "Abril a junio y septiembre a octubre", en: "April to June and September to October" },
    language: { es: "Italiano", en: "Italian" },
    currency: { es: "Euro", en: "Euro" },
    climate: { es: "Mediterráneo", en: "Mediterranean" },
    lat: 41.9028,
    lon: 12.4964,
    image: photo("roma"),
    fallback: svg("roma.svg"),
    keywords: ["cultura", "italia", "italy", "coliseo", "vaticano"],
    stays: [],
    activities: [],
    references: [],
  }),
  dest({
    id: "madrid",
    name: { es: "Madrid", en: "Madrid" },
    country: { es: "España", en: "Spain" },
    continent: "europe",
    category: "city",
    summary: {
      es: "Capital de grandes museos, parques y una vida de tapas y plazas.",
      en: "A capital of great museums, parks and a life of tapas and plazas.",
    },
    highlights: [
      { es: "Museo del Prado", en: "Prado Museum" },
      { es: "Palacio Real", en: "Royal Palace" },
      { es: "Parque del Retiro", en: "Retiro Park" },
      { es: "Plaza Mayor", en: "Plaza Mayor" },
    ],
    season: { es: "Marzo a mayo y septiembre a noviembre", en: "March to May and September to November" },
    language: { es: "Español", en: "Spanish" },
    currency: { es: "Euro", en: "Euro" },
    climate: { es: "Continental seco", en: "Dry continental" },
    lat: 40.4168,
    lon: -3.7038,
    image: photo("madrid"),
    fallback: svg("madrid.svg"),
    keywords: ["ciudad", "españa", "spain", "tapas", "prado"],
    stays: [{ name: "Casa Gran Vía", address: { es: "Gran Vía 28, Madrid", en: "Gran Vía 28, Madrid" } }],
    activities: [
      {
        name: { es: "Tour de tapas", en: "Tapas tour" },
        description: { es: "Ruta gastronómica de ejemplo por el centro histórico.", en: "Sample food route through the historic center." },
      },
    ],
    references: [
      { es: "Ejemplo de archivo: Tijuana–Madrid en 14,500 MXN. Solo referencia histórica del proyecto.", en: "Archive example: Tijuana–Madrid at MXN 14,500. A historical project reference only." },
    ],
  }),
  dest({
    id: "santorini",
    name: { es: "Santorini", en: "Santorini" },
    country: { es: "Grecia", en: "Greece" },
    continent: "europe",
    category: "beach",
    summary: {
      es: "Isla volcánica de casas blancas y cúpulas azules sobre la caldera, famosa por sus atardeceres.",
      en: "A volcanic island of white houses and blue domes over the caldera, known for its sunsets.",
    },
    highlights: [
      { es: "Atardecer en Oia", en: "Sunset in Oia" },
      { es: "Fira", en: "Fira" },
      { es: "Playa Roja", en: "Red Beach" },
      { es: "Paseo por la caldera", en: "Caldera boat ride" },
    ],
    season: { es: "Mayo a octubre", en: "May to October" },
    language: { es: "Griego", en: "Greek" },
    currency: { es: "Euro", en: "Euro" },
    climate: { es: "Mediterráneo", en: "Mediterranean" },
    lat: 36.3932,
    lon: 25.4615,
    image: photo("santorini"),
    fallback: svg("santorini.svg"),
    keywords: ["playa", "grecia", "greece", "oia", "caldera", "atardecer"],
    stays: [],
    activities: [],
    references: [],
  }),
  dest({
    id: "reikiavik",
    name: { es: "Reikiavik", en: "Reykjavík" },
    country: { es: "Islandia", en: "Iceland" },
    continent: "europe",
    category: "adventure",
    summary: {
      es: "Puerta a un país de volcanes, glaciares y cascadas, ideal para auroras boreales.",
      en: "Gateway to a country of volcanoes, glaciers and waterfalls, ideal for northern lights.",
    },
    highlights: [
      { es: "Círculo Dorado", en: "Golden Circle" },
      { es: "Laguna Azul", en: "Blue Lagoon" },
      { es: "Auroras boreales", en: "Northern lights" },
      { es: "Skógafoss", en: "Skógafoss" },
    ],
    season: { es: "Septiembre a marzo para auroras; junio a agosto para sol de medianoche", en: "September to March for auroras; June to August for midnight sun" },
    language: { es: "Islandés", en: "Icelandic" },
    currency: { es: "Corona islandesa", en: "Icelandic króna" },
    climate: { es: "Subpolar oceánico", en: "Subpolar oceanic" },
    lat: 64.1466,
    lon: -21.9426,
    image: photo("reikiavik"),
    fallback: svg("reikiavik.svg"),
    keywords: ["aventura", "islandia", "iceland", "aurora", "glaciar"],
    stays: [],
    activities: [],
    references: [],
  }),
  dest({
    id: "el-cairo",
    name: { es: "El Cairo", en: "Cairo" },
    country: { es: "Egipto", en: "Egypt" },
    continent: "africa",
    category: "culture",
    summary: {
      es: "Capital egipcia a las puertas de las pirámides y de miles de años de historia faraónica.",
      en: "Egypt's capital at the door of the pyramids and thousands of years of pharaonic history.",
    },
    highlights: [
      { es: "Pirámides de Giza y la Esfinge", en: "Giza pyramids and the Sphinx" },
      { es: "Museo Egipcio", en: "Egyptian Museum" },
      { es: "Jan el-Jalili", en: "Khan el-Khalili" },
      { es: "El Nilo", en: "The Nile" },
    ],
    season: { es: "Octubre a abril", en: "October to April" },
    language: { es: "Árabe", en: "Arabic" },
    currency: { es: "Libra egipcia", en: "Egyptian pound" },
    climate: { es: "Desértico", en: "Desert" },
    lat: 30.0444,
    lon: 31.2357,
    image: photo("el-cairo"),
    fallback: svg("el-cairo.svg"),
    keywords: ["cultura", "egipto", "egypt", "piramide", "nilo"],
    stays: [],
    activities: [],
    references: [],
  }),
  dest({
    id: "ciudad-del-cabo",
    name: { es: "Ciudad del Cabo", en: "Cape Town" },
    country: { es: "Sudáfrica", en: "South Africa" },
    continent: "africa",
    category: "adventure",
    summary: {
      es: "Ciudad al pie de la Montaña de la Mesa, con playas, viñedos y fauna singular.",
      en: "A city at the foot of Table Mountain, with beaches, vineyards and singular wildlife.",
    },
    highlights: [
      { es: "Montaña de la Mesa", en: "Table Mountain" },
      { es: "Cabo de Buena Esperanza", en: "Cape of Good Hope" },
      { es: "Pingüinos de Boulders", en: "Boulders penguins" },
      { es: "Stellenbosch", en: "Stellenbosch" },
    ],
    season: { es: "Noviembre a marzo", en: "November to March" },
    language: { es: "Inglés, afrikáans y xhosa", en: "English, Afrikaans and Xhosa" },
    currency: { es: "Rand sudafricano", en: "South African rand" },
    climate: { es: "Mediterráneo", en: "Mediterranean" },
    lat: -33.9249,
    lon: 18.4241,
    image: photo("ciudad-del-cabo"),
    fallback: svg("ciudad-del-cabo.svg"),
    keywords: ["aventura", "sudáfrica", "africa", "safari", "vino", "wine"],
    stays: [],
    activities: [],
    references: [],
  }),
  dest({
    id: "kioto",
    name: { es: "Kioto", en: "Kyoto" },
    country: { es: "Japón", en: "Japan" },
    continent: "asia",
    category: "culture",
    summary: {
      es: "Antigua capital imperial con templos, jardines zen y el barrio de Gion.",
      en: "A former imperial capital of temples, zen gardens and the Gion district.",
    },
    highlights: [
      { es: "Fushimi Inari", en: "Fushimi Inari" },
      { es: "Kinkaku-ji", en: "Kinkaku-ji" },
      { es: "Arashiyama", en: "Arashiyama" },
      { es: "Gion", en: "Gion" },
    ],
    season: { es: "Marzo a abril y octubre a noviembre", en: "March to April and October to November" },
    language: { es: "Japonés", en: "Japanese" },
    currency: { es: "Yen japonés", en: "Japanese yen" },
    climate: { es: "Templado, cuatro estaciones", en: "Temperate, four seasons" },
    lat: 35.0116,
    lon: 135.7681,
    image: photo("kioto"),
    fallback: svg("kioto.svg"),
    keywords: ["cultura", "japón", "japan", "templo", "temple", "cerezo"],
    stays: [],
    activities: [],
    references: [],
  }),
  dest({
    id: "bali",
    name: { es: "Bali", en: "Bali" },
    country: { es: "Indonesia", en: "Indonesia" },
    continent: "asia",
    category: "beach",
    summary: {
      es: "Isla de templos, arrozales en terrazas, surf y una vida espiritual muy visible.",
      en: "An island of temples, terraced rice fields, surf and a very visible spiritual life.",
    },
    highlights: [
      { es: "Arrozales de Ubud", en: "Ubud rice terraces" },
      { es: "Uluwatu", en: "Uluwatu" },
      { es: "Tanah Lot", en: "Tanah Lot" },
      { es: "Nusa Penida", en: "Nusa Penida" },
    ],
    season: { es: "Abril a octubre", en: "April to October" },
    language: { es: "Indonesio", en: "Indonesian" },
    currency: { es: "Rupia indonesia", en: "Indonesian rupiah" },
    climate: { es: "Tropical", en: "Tropical" },
    lat: -8.4095,
    lon: 115.1889,
    image: photo("bali"),
    fallback: svg("bali.svg"),
    keywords: ["playa", "indonesia", "ubud", "templo", "surf"],
    stays: [],
    activities: [],
    references: [],
  }),
  dest({
    id: "sidney",
    name: { es: "Sídney", en: "Sydney" },
    country: { es: "Australia", en: "Australia" },
    continent: "oceania",
    category: "city",
    summary: {
      es: "Ciudad portuaria con la Ópera, playas urbanas y un clima para vivir afuera.",
      en: "A harbor city with the Opera House, urban beaches and weather made for being outside.",
    },
    highlights: [
      { es: "Ópera de Sídney", en: "Sydney Opera House" },
      { es: "Puente de la Bahía", en: "Harbour Bridge" },
      { es: "Bondi", en: "Bondi" },
      { es: "Montañas Azules", en: "Blue Mountains" },
    ],
    season: { es: "Septiembre a noviembre y marzo a mayo", en: "September to November and March to May" },
    language: { es: "Inglés", en: "English" },
    currency: { es: "Dólar australiano", en: "Australian dollar" },
    climate: { es: "Subtropical templado", en: "Temperate subtropical" },
    lat: -33.8688,
    lon: 151.2093,
    image: photo("sidney"),
    fallback: svg("sidney.svg"),
    keywords: ["ciudad", "australia", "ópera", "opera", "playa", "bondi"],
    stays: [],
    activities: [],
    references: [],
  }),
  dest({
    id: "marrakech",
    name: { es: "Marrakech", en: "Marrakech" },
    country: { es: "Marruecos", en: "Morocco" },
    continent: "africa",
    category: "culture",
    summary: {
      es: "Medina de zocos, palacios y patios, con el Atlas cerca para quien quiera salir al campo.",
      en: "A medina of souks, palaces and courtyards, with the Atlas nearby if you want the mountains.",
    },
    highlights: [
      { es: "Jemaa el-Fna", en: "Jemaa el-Fna" },
      { es: "Jardín Majorelle", en: "Majorelle Garden" },
      { es: "Palacio Bahía", en: "Bahia Palace" },
      { es: "Medina", en: "The medina" },
    ],
    season: { es: "Marzo a mayo y septiembre a noviembre", en: "March to May and September to November" },
    language: { es: "Árabe y francés", en: "Arabic and French" },
    currency: { es: "Dírham marroquí", en: "Moroccan dirham" },
    climate: { es: "Semiárido", en: "Semi-arid" },
    lat: 31.6295,
    lon: -7.9811,
    image: photo("marrakech"),
    fallback: svg("default.svg"),
    keywords: ["cultura", "marruecos", "morocco", "zoco", "medina"],
    stays: [],
    activities: [],
    references: [],
  }),
  dest({
    id: "lisboa",
    name: { es: "Lisboa", en: "Lisbon" },
    country: { es: "Portugal", en: "Portugal" },
    continent: "europe",
    category: "city",
    summary: {
      es: "Colinas, tranvías, azulejos y un río ancho que abre la ciudad hacia el Atlántico.",
      en: "Hills, trams, tiles and a wide river that opens the city toward the Atlantic.",
    },
    highlights: [
      { es: "Alfama", en: "Alfama" },
      { es: "Belém", en: "Belém" },
      { es: "Tranvía 28", en: "Tram 28" },
      { es: "Miradores", en: "Viewpoints" },
    ],
    season: { es: "Abril a junio y septiembre a octubre", en: "April to June and September to October" },
    language: { es: "Portugués", en: "Portuguese" },
    currency: { es: "Euro", en: "Euro" },
    climate: { es: "Mediterráneo", en: "Mediterranean" },
    lat: 38.7223,
    lon: -9.1393,
    image: photo("lisboa"),
    fallback: svg("default.svg"),
    keywords: ["ciudad", "portugal", "tranvía", "tram", "atlántico"],
    stays: [],
    activities: [],
    references: [],
  }),
  dest({
    id: "vancouver",
    name: { es: "Vancouver", en: "Vancouver" },
    country: { es: "Canadá", en: "Canada" },
    continent: "america",
    category: "adventure",
    summary: {
      es: "Puerto entre montañas y mar, con bosques a minutos del centro y una cocina del Pacífico.",
      en: "A port between mountains and sea, with forest minutes from downtown and a Pacific kitchen.",
    },
    highlights: [
      { es: "Stanley Park", en: "Stanley Park" },
      { es: "Granville Island", en: "Granville Island" },
      { es: "Capilano", en: "Capilano" },
      { es: "Montañas de la costa", en: "Coast Mountains" },
    ],
    season: { es: "Junio a septiembre", en: "June to September" },
    language: { es: "Inglés", en: "English" },
    currency: { es: "Dólar canadiense", en: "Canadian dollar" },
    climate: { es: "Oceánico templado", en: "Temperate oceanic" },
    lat: 49.2827,
    lon: -123.1207,
    image: photo("vancouver"),
    fallback: svg("default.svg"),
    keywords: ["aventura", "canadá", "canada", "bosque", "montaña", "mountain"],
    stays: [],
    activities: [],
    references: [],
  }),
  dest({
    id: "torres",
    name: { es: "Torres del Paine", en: "Torres del Paine" },
    country: { es: "Chile", en: "Chile" },
    continent: "america",
    category: "adventure",
    summary: {
      es: "Macizos de granito, lagos lechosos y viento de la Patagonia. Un viaje de caminata, no de ciudad.",
      en: "Granite towers, milky lakes and Patagonian wind. A hiking trip, not a city break.",
    },
    highlights: [
      { es: "Base de las Torres", en: "Base of the Towers" },
      { es: "Lago Grey", en: "Grey Lake" },
      { es: "Circuito W", en: "The W trek" },
      { es: "Salto Grande", en: "Salto Grande" },
    ],
    season: { es: "Noviembre a marzo", en: "November to March" },
    language: { es: "Español", en: "Spanish" },
    currency: { es: "Peso chileno", en: "Chilean peso" },
    climate: { es: "Frío de estepa y montaña", en: "Cold steppe and mountain" },
    lat: -50.9423,
    lon: -73.4068,
    image: photo("torres"),
    fallback: svg("default.svg"),
    keywords: ["aventura", "patagonia", "chile", "trek", "montaña"],
    stays: [],
    activities: [],
    references: [],
  }),
  dest({
    id: "seul",
    name: { es: "Seúl", en: "Seoul" },
    country: { es: "Corea del Sur", en: "South Korea" },
    continent: "asia",
    category: "city",
    summary: {
      es: "Palacios entre rascacielos, mercados de noche y barrios que cambian de carácter en pocas estaciones de metro.",
      en: "Palaces among towers, night markets and neighborhoods that change character within a few metro stops.",
    },
    highlights: [
      { es: "Palacio Gyeongbokgung", en: "Gyeongbokgung Palace" },
      { es: "Bukchon", en: "Bukchon" },
      { es: "Hongdae", en: "Hongdae" },
      { es: "Mercado Gwangjang", en: "Gwangjang Market" },
    ],
    season: { es: "Abril a junio y septiembre a noviembre", en: "April to June and September to November" },
    language: { es: "Coreano", en: "Korean" },
    currency: { es: "Won surcoreano", en: "South Korean won" },
    climate: { es: "Continental húmedo", en: "Humid continental" },
    lat: 37.5665,
    lon: 126.978,
    image: photo("seul"),
    fallback: svg("default.svg"),
    keywords: ["ciudad", "corea", "korea", "seoul", "palacio", "palace"],
    stays: [],
    activities: [],
    references: [],
  }),
];

export type Advisor = {
  id: string;
  name: string;
  initials: string;
  specialty: Bi;
  bio: Bi;
  available: boolean;
  email: string;
  phone: string;
  tone: number;
};

export const advisors: Advisor[] = [
  {
    id: "laura",
    name: "Laura Mendoza Ruiz",
    initials: "LM",
    specialty: { es: "Playas y Caribe", en: "Beaches and the Caribbean" },
    bio: { es: "Ordena viajes de mar, cenotes y ritmo lento. Perfil de demostración del archivo original.", en: "Organizes sea trips, cenotes and a slower pace. Sample profile from the original archive." },
    available: true,
    email: "laura@gateworld.com",
    phone: "664 100 0101",
    tone: 0,
  },
  {
    id: "carlos",
    name: "Carlos Ibarra Soto",
    initials: "CI",
    specialty: { es: "Ciudades y museos", en: "Cities and museums" },
    bio: { es: "Arma rutas urbanas con tiempo real para caminar y comer. Perfil de demostración.", en: "Builds city routes with real time to walk and eat. Sample profile." },
    available: true,
    email: "carlos@gateworld.com",
    phone: "664 100 0102",
    tone: 1,
  },
  {
    id: "ana",
    name: "Ana Villalobos Peña",
    initials: "AV",
    specialty: { es: "Aventura y naturaleza", en: "Adventure and nature" },
    bio: { es: "Revisa trekking, clima y el orden de los días largos. Perfil de demostración.", en: "Reviews trekking, weather and the order of long days. Sample profile." },
    available: true,
    email: "ana@gateworld.com",
    phone: "664 100 0103",
    tone: 2,
  },
  {
    id: "mateo",
    name: "Mateo Ríos Calderón",
    initials: "MR",
    specialty: { es: "Asia y templos", en: "Asia and temples" },
    bio: { es: "Sugiere ritmos para Kioto, Seúl y Bali sin saturar el día. Perfil de demostración.", en: "Suggests a pace for Kyoto, Seoul and Bali without packing the day. Sample profile." },
    available: false,
    email: "mateo@gateworld.com",
    phone: "664 100 0104",
    tone: 3,
  },
  {
    id: "sofia",
    name: "Sofía Navarro Gil",
    initials: "SN",
    specialty: { es: "Europa clásica", en: "Classic Europe" },
    bio: { es: "Conecta París, Roma, Madrid y Lisboa en una sola agenda legible. Perfil de demostración.", en: "Connects Paris, Rome, Madrid and Lisbon in one readable agenda. Sample profile." },
    available: true,
    email: "sofia@gateworld.com",
    phone: "664 100 0105",
    tone: 4,
  },
  {
    id: "diego",
    name: "Diego Salas Ortega",
    initials: "DS",
    specialty: { es: "Desierto y sur de África", en: "Desert and southern Africa" },
    bio: { es: "Compara Cabo, El Cairo y Marrakech según calor y traslados. Perfil de demostración.", en: "Compares the Cape, Cairo and Marrakech by heat and transfers. Sample profile." },
    available: true,
    email: "diego@gateworld.com",
    phone: "664 100 0106",
    tone: 5,
  },
  {
    id: "elena",
    name: "Elena Cho Park",
    initials: "EC",
    specialty: { es: "Gastronomía viajera", en: "Food-led travel" },
    bio: { es: "Propone mercados y mesas, no solo monumentos. Perfil de demostración.", en: "Suggests markets and tables, not only monuments. Sample profile." },
    available: false,
    email: "elena@gateworld.com",
    phone: "664 100 0107",
    tone: 6,
  },
  {
    id: "valeria",
    name: "Valeria Ortiz León",
    initials: "VO",
    specialty: { es: "Viajes en familia", en: "Family trips" },
    bio: { es: "Baja el ritmo, reparte días de playa y deja huecos. Perfil de demostración.", en: "Slows the pace, mixes beach days and leaves gaps. Sample profile." },
    available: true,
    email: "valeria@gateworld.com",
    phone: "664 100 0108",
    tone: 7,
  },
];

export type ProductCategory = "bag" | "wear" | "home" | "paper" | "trip";

export type Product = {
  id: string;
  name: Bi;
  description: Bi;
  category: ProductCategory;
  price: number;
  image: string;
  gallery: string[];
  detail: Bi;
  material: Bi;
  size: Bi;
  care: Bi;
};

export const products: Product[] = [
  {
    id: "bolsa",
    name: { es: "Bolsa Gate World", en: "Gate World tote" },
    description: { es: "Bolsa de lona cruda con asas azules, logo y ruta de avión.", en: "Natural canvas tote with blue handles, logo and a flight path." },
    category: "bag",
    price: 449,
    image: "/media/shop/bolsa.png",
    gallery: ["/media/shop/bolsa.png", "/media/shop/bolsa-lado.png"],
    detail: { es: "Lona resistente, base azul y franja cielo. El vuelo va bordado en la cara frontal.", en: "Sturdy canvas, a blue base and a sky stripe. The flight is printed on the front." },
    material: { es: "Lona de algodón", en: "Cotton canvas" },
    size: { es: "38 × 42 cm", en: "38 × 42 cm" },
    care: { es: "Lavado a mano y secado al aire", en: "Hand wash and air dry" },
  },
  {
    id: "gorra",
    name: { es: "Gorra de ruta", en: "Route cap" },
    description: { es: "Gorra crema con visera azul, logo GATE WORLD y avión.", en: "Cream cap with a blue brim, GATE WORLD logo and a plane." },
    category: "wear",
    price: 329,
    image: "/media/shop/gorra.png",
    gallery: ["/media/shop/gorra.png", "/media/shop/gorra-lado.png"],
    detail: { es: "Seis paneles, botón azul y costura de la ruta en el costado.", en: "Six panels, a blue button and the route stitched on the side." },
    material: { es: "Algodón twill", en: "Cotton twill" },
    size: { es: "Ajustable", en: "Adjustable" },
    care: { es: "Limpiar con paño húmedo", en: "Spot clean" },
  },
  {
    id: "playera",
    name: { es: "Playera de corrientes", en: "Current tee" },
    description: { es: "Playera con olas en azul, cielo y arena, y el monograma GW.", en: "A tee of blue, sky and sand waves, with the GW monogram." },
    category: "wear",
    price: 499,
    image: "/media/shop/playera.png",
    gallery: ["/media/shop/playera.png", "/media/shop/playera-puesta.png"],
    detail: { es: "Estampado en toda la prenda. El logo GW va al pecho.", en: "All-over print. The GW mark sits on the chest." },
    material: { es: "Algodón peinado", en: "Combed cotton" },
    size: { es: "CH a XG", en: "XS to XL" },
    care: { es: "Lavar al revés, agua fría", en: "Wash inside out, cold" },
  },
  {
    id: "sueter",
    name: { es: "Suéter de corrientes", en: "Current sweater" },
    description: { es: "Tejido con el mismo dibujo de olas y el monograma GW.", en: "A knit with the same wave pattern and the GW monogram." },
    category: "wear",
    price: 899,
    image: "/media/shop/sueter.png",
    gallery: ["/media/shop/sueter.png", "/media/shop/sueter-puesta.png"],
    detail: { es: "Cuello, puños y bajo en azul medio. Tejido visible.", en: "Collar, cuffs and hem in mid blue. The knit is visible." },
    material: { es: "Mezcla de algodón y acrílico", en: "Cotton and acrylic blend" },
    size: { es: "CH a XG", en: "XS to XL" },
    care: { es: "Lavado delicado y secado en plano", en: "Gentle wash, dry flat" },
  },
  {
    id: "nuvira",
    name: { es: "Peluche Nuvira", en: "Nuvira plush" },
    description: { es: "Nuvira de peluche, con clipboard y playera Gate World.", en: "A Nuvira plush with a clipboard and a Gate World shirt." },
    category: "trip",
    price: 549,
    image: "/media/shop/nuvira-peluche.png",
    gallery: ["/media/shop/nuvira-peluche.png", "/media/shop/nuvira-lado.png"],
    detail: { es: "Ave guía de Gateworld. Pico y patas naranjas, alas blancas.", en: "Gateworld's guide bird. Orange beak and feet, white wings." },
    material: { es: "Peluche suave", en: "Soft plush" },
    size: { es: "28 cm", en: "28 cm" },
    care: { es: "No lavar en máquina", en: "Do not machine wash" },
  },
  {
    id: "estampa",
    name: { es: "Estampa Bangkok 1960", en: "Bangkok 1960 print" },
    description: { es: "Estampa tipo timbre de Wat Paknam Phasi Charoen.", en: "A stamp-style print of Wat Paknam Phasi Charoen." },
    category: "paper",
    price: 219,
    image: "/media/shop/estampa-bangkok.png",
    gallery: ["/media/shop/estampa-bangkok.png"],
    detail: { es: "Tinta naranja sobre blanco, con el borde dentado del sello.", en: "Orange ink on white, with the stamp's perforated edge." },
    material: { es: "Papel de arte", en: "Art paper" },
    size: { es: "20 × 20 cm", en: "20 × 20 cm" },
    care: { es: "Marco y luz indirecta", en: "Frame it, keep out of direct sun" },
  },
];

export type PlanId = "free" | "premium" | "exclusive";

export type Plan = {
  id: PlanId;
  name: Bi;
  price: number;
  blurb: Bi;
  popular?: boolean;
};

export const plans: Plan[] = [
  {
    id: "free",
    name: { es: "Explorador", en: "Explorer" },
    price: 0,
    blurb: { es: "Para mirar el mundo y guardar los primeros tres viajes.", en: "To look at the world and save your first three trips." },
  },
  {
    id: "premium",
    name: { es: "Viajero", en: "Traveler" },
    price: 199,
    popular: true,
    blurb: { es: "Agenda sin límite local y el mismo asistente automático.", en: "An agenda without the local cap, and the same automated assistant." },
  },
  {
    id: "exclusive",
    name: { es: "Expedición", en: "Expedition" },
    price: 499,
    blurb: { es: "Todo lo de Viajero, más un distintivo visible en tu nombre.", en: "Everything in Traveler, plus a visible badge beside your name." },
  },
];

export type VideoItem = {
  id: string;
  src: string;
  poster: string;
  title: Bi;
  description: Bi;
};

export const videos: VideoItem[] = [
  {
    id: "caldera",
    src: "/media/video/caldera.mp4",
    poster: "/media/posters/caldera.jpg",
    title: { es: "Mirador sobre la caldera", en: "A terrace over the caldera" },
    description: {
      es: "Mesas, mar y cruceros al fondo. Una pieza para imaginar Santorini antes de abrir la ficha.",
      en: "Tables, sea and cruise ships in the distance. A piece to picture Santorini before you open the card.",
    },
  },
  {
    id: "costa",
    src: "/media/video/costa.mp4",
    poster: "/media/posters/costa.jpg",
    title: { es: "Roca y atardecer", en: "Rock and sunset" },
    description: {
      es: "Oleaje corto contra piedra oscura. Sirve para playas de acantilado, no como comercial de un hotel.",
      en: "Short swell against dark stone. Useful for cliff beaches, not as a hotel commercial.",
    },
  },
  {
    id: "olas",
    src: "/media/video/ciudad.mp4",
    poster: "/media/posters/ciudad.jpg",
    title: { es: "Costa desde arriba", en: "Coast from above" },
    description: {
      es: "Vista aérea de espuma y agua verde. Un recorte de mar abierto para la galería.",
      en: "An aerial view of foam and green water. A slice of open sea for the gallery.",
    },
  },
];

export const TERMS_URL = "https://drive.google.com/file/d/17yNy12MSPRBPWSS4Tp0SbyLrC80qfzos/view?usp=drive_link";
export const ETHICS_URL = "https://drive.google.com/file/d/17xlFSVCQV3gbfqhONMmTuHKVCG2aUMTR/view?usp=drive_link";

export const socialLinks = [
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/gateworld_ofc?gwpx=MnUwYWc3OGJ0OHVy" },
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/share/1A5YpLxjx2/?mibextid=wwXIfr" },
  { id: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@nuvira.ofc?_r=1&_t=ZS-9BlCm4OknFH" },
] as const;

export function continentKey(id: Continent | "all") {
  if (id === "america") return "contAmerica" as const;
  if (id === "europe") return "contEurope" as const;
  if (id === "africa") return "contAfrica" as const;
  if (id === "asia") return "contAsia" as const;
  if (id === "oceania") return "contOceania" as const;
  return "contAll" as const;
}

export function categoryKey(id: Category | "all") {
  if (id === "beach") return "catBeach" as const;
  if (id === "culture") return "catCulture" as const;
  if (id === "adventure") return "catAdventure" as const;
  if (id === "city") return "catCity" as const;
  return "catAll" as const;
}

export function productCategoryKey(id: ProductCategory | "all") {
  if (id === "bag") return "catBag" as const;
  if (id === "wear") return "catWear" as const;
  if (id === "home") return "catHome" as const;
  if (id === "paper") return "catPaper" as const;
  if (id === "trip") return "catTrip" as const;
  return "shopAll" as const;
}

export function findDestination(id: string) {
  return destinations.find((d) => d.id === id);
}

export function findAdvisor(id: string) {
  return advisors.find((a) => a.id === id);
}
