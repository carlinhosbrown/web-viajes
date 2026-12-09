import type { Escapada } from "@/lib/types";

// Contenido inicial. Se usa cuando Supabase no está configurado
// y también lo carga `npm run seed` en la tabla `escapadas`.
export const escapadasSeed: Escapada[] = [
  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=ACE&dateOut=2026-12-18&tpOriginIata=MAD&tpDestinationIata=ACE&tpStartDate=2026-12-18&dateIn=2026-12-20&tpEndDate=2026-12-20&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  // Fotografía original y licencia: https://unsplash.com/photos/a-scenic-promenade-with-palm-trees-and-ocean-view-wc2MAjJURXc
  {
    slug: "arrecife-2026-12-18",
    ciudad: "Arrecife",
    emoji: "🇪🇸",
    pais: "España",
    iata: "ACE",
    foto: {
      url: "https://images.unsplash.com/photo-1761316869159-15cfb5886380",
      autor: "Linda Gerbec",
      pie: "Paseo marítimo de Arrecife bordeado de palmeras"
    },
    gancho: "Un fin de semana en Arrecife entre el Charco de San Ginés, el paseo marítimo y los castillos de la costa.",
    fecha_ida: "2026-12-18",
    fecha_vuelta: "2026-12-20",
    ida: {
      origen: "Madrid",
      destino: "Lanzarote",
      salida: "06:20",
      llegada: "08:05",
      aerolinea: "Ryanair (FR2015)"
    },
    vuelta: {
      origen: "Lanzarote",
      destino: "Madrid",
      salida: "08:35",
      llegada: "12:10",
      aerolinea: "Ryanair (FR2018)"
    },
    precio_vuelos: 36.98,
    alojamiento: {
      nombre: "Hostal San Ginés",
      tipo: "alojamiento",
      habitacion: "Habitación doble o twin con baño privado",
      precio: null,
      precio_doble: 130,
      nota: "Cancelación gratuita hasta el 15 de diciembre.",
      booking_path: "es/pension-san-gines"
    },
    plan: {
      viernes: "Pasea alrededor del Charco de San Ginés y recorre el centro.",
      sabado: "Camina por la avenida marítima hasta el Castillo de San José y vuelve por la costa.",
      domingo: "Sal temprano hacia el aeropuerto de Lanzarote."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Te quedas con el Charco o con el paseo junto al mar?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Kiwi.com: https://kiwi.com/u/hbcvphtm29
  // Fotografía original y licencia: https://unsplash.com/photos/a-view-of-a-city-with-a-body-of-water-in-the-background-5tq-orrVVuI
  {
    slug: "ibiza-2027-01-08",
    ciudad: "Ibiza",
    emoji: "🇪🇸",
    pais: "España",
    iata: "IBZ",
    foto: {
      url: "https://images.unsplash.com/photo-1718999038645-9b18e3da6956",
      autor: "Mihai Dragomirescu",
      pie: "Vista de Sa Penya y del puerto de Ibiza"
    },
    gancho: "Dos noches entre las murallas de Ibiza y la bahía de Sant Antoni.",
    fecha_ida: "2027-01-08",
    fecha_vuelta: "2027-01-10",
    ida: {
      origen: "Madrid",
      destino: "Ibiza",
      salida: "07:10",
      llegada: "08:25",
      aerolinea: "Iberia Express (I21691)"
    },
    vuelta: {
      origen: "Ibiza",
      destino: "Madrid",
      salida: "22:20",
      llegada: "23:40",
      aerolinea: "Ryanair (FR2067)"
    },
    precio_vuelos: 50.5,
    alojamiento: {
      nombre: "AzuLine Hostal Dinamarca",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 92.3,
      nota: "Tarifa no reembolsable. Fianza reembolsable de 100 €.",
      booking_path: "es/hostal-dinamarca"
    },
    plan: {
      viernes: "Pasea por el puerto de Ibiza y recorre Dalt Vila.",
      sabado: "Dedica el día a Sant Antoni de Portmany y a su paseo junto a la bahía.",
      domingo: "Da un último paseo por la isla antes de regresar a Madrid."
    },
    notas: [
      "Tarifa aérea consultada en Kiwi.com para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Dalt Vila o la bahía de Sant Antoni?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=RAK&dateOut=2027-01-15&tpOriginIata=MAD&tpDestinationIata=RAK&tpStartDate=2027-01-15&dateIn=2027-01-17&tpEndDate=2027-01-17&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  // Fotografía original y licencia: https://unsplash.com/photos/a-large-crowd-of-people-in-a-city-square-HcW3qvCaYBc
  {
    slug: "marrakech-2027-01-15",
    ciudad: "Marrakech",
    emoji: "🇲🇦",
    pais: "Marruecos",
    iata: "RAK",
    foto: {
      url: "https://images.unsplash.com/photo-1664346288114-ee72907d2c52",
      autor: "Polina Kocheva",
      pie: "La plaza Jemaa el-Fna, en la medina de Marrakech"
    },
    gancho: "Dos noches cerca de Jemaa el-Fna, con un sábado entero para caminar por la medina.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Marrakech",
      salida: "20:25",
      llegada: "21:30",
      aerolinea: "Ryanair (FR6721)"
    },
    vuelta: {
      origen: "Marrakech",
      destino: "Madrid",
      salida: "05:55",
      llegada: "09:00",
      aerolinea: "Ryanair (FR6722)"
    },
    precio_vuelos: 39.98,
    alojamiento: {
      nombre: "Hotel Atlas",
      tipo: "hotel",
      habitacion: "Habitación doble Deluxe con baño privado",
      precio: null,
      precio_doble: 104.5,
      nota: "Tarifa no reembolsable. Comunica al hotel la hora de llegada.",
      booking_path: "ma/hotel-atlas"
    },
    plan: {
      viernes: "Trasládate al hotel e instala el equipaje antes de dar un paseo por Jemaa el-Fna, si el horario lo permite.",
      sabado: "Recorre la medina, los zocos y el entorno de la Kutubía.",
      domingo: "Sal de madrugada hacia el aeropuerto."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Empezarías por Jemaa el-Fna o por los zocos?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=OPO&dateOut=2027-01-15&tpOriginIata=MAD&tpDestinationIata=OPO&tpStartDate=2027-01-15&dateIn=2027-01-17&tpEndDate=2027-01-17&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  // Fotografía original y licencia: https://unsplash.com/photos/a-view-of-a-city-and-a-harbor-Ts4LdVLNrrQ
  {
    slug: "oporto-2027-01-15",
    ciudad: "Oporto",
    emoji: "🇵🇹",
    pais: "Portugal",
    iata: "OPO",
    foto: {
      url: "https://images.unsplash.com/photo-1709314711411-d547682cc93f",
      autor: "Dmitry Romanoff",
      pie: "Oporto y el río Duero vistos desde lo alto"
    },
    gancho: "Un fin de semana junto al Duero, entre la Ribeira y los miradores de Vila Nova de Gaia.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Oporto",
      salida: "09:05",
      llegada: "09:25",
      aerolinea: "Ryanair (FR5482)"
    },
    vuelta: {
      origen: "Oporto",
      destino: "Madrid",
      salida: "12:20",
      llegada: "14:35",
      aerolinea: "Ryanair (FR573)"
    },
    precio_vuelos: 67.98,
    alojamiento: {
      nombre: "GuestHouse Belo Horizonte",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 87,
      nota: "Cancelación gratuita hasta el 13 de enero.",
      booking_path: "pt/residencial-belo-horizonte"
    },
    plan: {
      viernes: "Baja a la Ribeira y cruza el puente de Don Luis I.",
      sabado: "Recorre el centro histórico, la estación de São Bento y los miradores de Gaia.",
      domingo: "Desayuna cerca del alojamiento y deja margen para el traslado al aeropuerto."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Prefieres ver el Duero desde Oporto o desde Gaia?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=PMI&dateOut=2027-01-15&tpOriginIata=MAD&tpDestinationIata=PMI&tpStartDate=2027-01-15&dateIn=2027-01-17&tpEndDate=2027-01-17&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  // Fotografía original y licencia: https://unsplash.com/photos/cathedral-of-santa-maria-in-palma-JbgVvN7fiUI
  {
    slug: "palma-de-mallorca-2027-01-15",
    ciudad: "Palma de Mallorca",
    emoji: "🇪🇸",
    pais: "España",
    iata: "PMI",
    foto: {
      url: "https://images.unsplash.com/photo-1793013776525-dc2679c3cb34",
      autor: "Jeffrey Eisen",
      pie: "La catedral gótica de Santa María de Palma"
    },
    gancho: "Dos noches en Palma entre La Seu, el casco antiguo y el paseo marítimo.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Palma de Mallorca",
      salida: "12:55",
      llegada: "14:25",
      aerolinea: "Ryanair (FR2775)"
    },
    vuelta: {
      origen: "Palma de Mallorca",
      destino: "Madrid",
      salida: "11:25",
      llegada: "12:55",
      aerolinea: "Ryanair (FR2054)"
    },
    precio_vuelos: 36.98,
    alojamiento: {
      nombre: "Hotel Amic Horizonte",
      tipo: "hotel",
      habitacion: "Habitación doble pequeña con dos camas",
      precio: null,
      precio_doble: 130.04,
      nota: "Tarifa no reembolsable.",
      booking_path: "es/horizonte"
    },
    plan: {
      viernes: "Pasea por Santa Catalina y el paseo marítimo.",
      sabado: "Recorre La Seu, el Parc de la Mar y las calles del casco antiguo.",
      domingo: "Según la hora de vuelta, pasea por el centro antes de salir hacia el aeropuerto."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Empezarías por La Seu o por Santa Catalina?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Booking.com: https://flights.booking.com/flights/MAD.AIRPORT-MAD.AIRPORT/?type=ROUNDTRIP&adults=2&cabinClass=ECONOMY&from=MAD.AIRPORT&to=BIO.AIRPORT&depart=2027-01-15&return=2027-01-17&sort=CHEAPEST&salesChannel=&aid=2438770&stops=0&travelPurpose=leisure&label=mcp_rid-46125bf9f4531e7c
  // Fotografía original y licencia: https://unsplash.com/photos/guggenheim-museum-bilbao-and-la-salve-bridge-kdkqA1313Es
  {
    slug: "bilbao-2027-01-15",
    ciudad: "Bilbao",
    emoji: "🇪🇸",
    pais: "España",
    iata: "BIO",
    foto: {
      url: "https://images.unsplash.com/photo-1793964323757-644550c56db6",
      autor: "Ludovic Delot",
      pie: "El Museo Guggenheim Bilbao junto al puente de La Salve"
    },
    gancho: "Un fin de semana en Bilbao para caminar junto a la ría y recorrer el Casco Viejo.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Bilbao",
      salida: "22:10",
      llegada: "23:15",
      aerolinea: "Iberia (IB441)"
    },
    vuelta: {
      origen: "Bilbao",
      destino: "Madrid",
      salida: "13:15",
      llegada: "14:25",
      aerolinea: "Iberia (IB434)"
    },
    precio_vuelos: 60,
    alojamiento: {
      nombre: "Zubia Urban Rooms",
      tipo: "alojamiento",
      habitacion: "Habitación privada con dos camas y baño compartido",
      precio: null,
      precio_doble: 120,
      nota: "Cancelación gratuita hasta el 8 de enero. Coordina el registro automático con el alojamiento al menos cinco días antes de llegar.",
      booking_path: "es/pension-zubia"
    },
    plan: {
      viernes: "Tras llegar, pasea por el centro si el horario lo permite.",
      sabado: "Recorre el Casco Viejo y sigue la ría hasta el Guggenheim y el puente de La Salve.",
      domingo: "Pasea por el Arenal o desayuna en el centro antes del traslado al aeropuerto."
    },
    pregunta: "¿Casco Viejo o paseo por la ría?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=FCO&dateOut=2027-01-15&tpOriginIata=MAD&tpDestinationIata=FCO&tpStartDate=2027-01-15&dateIn=2027-01-17&tpEndDate=2027-01-17&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  // Fotografía original y licencia: https://unsplash.com/photos/coliseum-italy-s87bBFZviAU
  {
    slug: "roma-2027-01-15",
    ciudad: "Roma",
    emoji: "🇮🇹",
    pais: "Italia",
    iata: "FCO",
    foto: {
      url: "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b",
      autor: "Mathew Schwartz",
      pie: "El Coliseo de Roma"
    },
    gancho: "Dos noches en Roma y un sábado para caminar entre plazas y ruinas antiguas.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Roma-Fiumicino",
      salida: "10:25",
      llegada: "12:50",
      aerolinea: "Ryanair (FR9674)"
    },
    vuelta: {
      origen: "Roma-Fiumicino",
      destino: "Madrid",
      salida: "06:25",
      llegada: "09:00",
      aerolinea: "Ryanair (FR2437)"
    },
    precio_vuelos: 67.33,
    alojamiento: {
      nombre: "Domus Conte by Local Domus",
      tipo: "alojamiento",
      habitacion: "Habitación triple superior para dos",
      precio: null,
      precio_doble: 124.98,
      nota: "Promoción pública para principios de 2027. Tarifa no reembolsable.",
      booking_path: "it/domus-conte"
    },
    plan: {
      viernes: "Trasládate al alojamiento. Si llegas de día, pasea por el barrio antes de cenar.",
      sabado: "Recorre el entorno del Coliseo, el Foro y las plazas del centro histórico.",
      domingo: "Sal de madrugada hacia Fiumicino para el vuelo de regreso."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Empezarías por el Coliseo o por las plazas del centro?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=VCE&dateOut=2027-01-15&tpOriginIata=MAD&tpDestinationIata=VCE&tpStartDate=2027-01-15&dateIn=2027-01-17&tpEndDate=2027-01-17&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  // Fotografía original y licencia: https://unsplash.com/photos/venice-grand-canal-KDXVBpPkRxA
  {
    slug: "venecia-2027-01-15",
    ciudad: "Venecia",
    emoji: "🇮🇹",
    pais: "Italia",
    iata: "VCE",
    foto: {
      url: "https://images.unsplash.com/photo-1537211269814-6b059ef72fbb",
      autor: "Kym Ellis",
      pie: "Edificios junto al Gran Canal de Venecia"
    },
    gancho: "Dos noches en Venecia con alojamiento en el barrio de Castello.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Venecia-Marco Polo",
      salida: "09:30",
      llegada: "12:00",
      aerolinea: "Ryanair (FR1206)"
    },
    vuelta: {
      origen: "Venecia-Marco Polo",
      destino: "Madrid",
      salida: "06:25",
      llegada: "09:05",
      aerolinea: "Ryanair (FR1207)"
    },
    precio_vuelos: 56.9,
    alojamiento: {
      nombre: "Venice Rainbow Apartments BIENNALE",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 138.18,
      nota: "Tarifa no reembolsable. Coordina con el alojamiento la salida de madrugada.",
      booking_path: "it/venice-rainbow-apartments-biennale"
    },
    plan: {
      viernes: "Tras llegar, recorre la zona de la Biennale y la Via Garibaldi.",
      sabado: "Camina del puente de Rialto a San Marcos y sigue por los canales de Castello.",
      domingo: "Coordina la salida de madrugada y toma el traslado al aeropuerto Marco Polo."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Rialto, San Marcos o los canales de Castello?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Kiwi.com: https://kiwi.com/u/93p7muv7c5
  // Fotografía original y licencia: https://unsplash.com/photos/a-beautiful-cityscape-of-lisbon-portugal-under-a-blue-sky-M0ywxxUOIkE
  {
    slug: "lisboa-2027-01-15",
    ciudad: "Lisboa",
    emoji: "🇵🇹",
    pais: "Portugal",
    iata: "LIS",
    foto: {
      url: "https://images.unsplash.com/photo-1744580162134-b9b64645f7c8",
      autor: "Get Golden Visa",
      pie: "Tejados de Alfama y el Panteón Nacional de Lisboa"
    },
    gancho: "Dos noches en Lisboa para subir a los miradores y recorrer Alfama a pie.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Lisboa",
      salida: "10:20",
      llegada: "10:45",
      aerolinea: "TAP Portugal (TP1011)"
    },
    vuelta: {
      origen: "Lisboa",
      destino: "Madrid",
      salida: "08:00",
      llegada: "10:15",
      aerolinea: "Air Europa (UX1152)"
    },
    precio_vuelos: 70.5,
    alojamiento: {
      nombre: "R & Freud Guest House",
      tipo: "alojamiento",
      habitacion: "Habitación doble con dos camas y baño privado",
      precio: null,
      precio_doble: 106,
      nota: "Promoción pública de duración limitada. Cancelación gratuita hasta el 12 de enero.",
      booking_path: "pt/ritz-amp-freud-b-amp-b"
    },
    plan: {
      viernes: "Pasea por Estrela y baja hacia el centro cuando dejes el equipaje.",
      sabado: "Recorre Alfama, la Baixa y la Praça do Comércio.",
      domingo: "Deja margen para el traslado al aeropuerto antes del vuelo de la mañana."
    },
    notas: [
      "Tarifa aérea consultada en Kiwi.com para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Alfama o los miradores?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Booking.com: https://flights.booking.com/flights/MAD.AIRPORT-MAD.AIRPORT/?type=ROUNDTRIP&adults=2&cabinClass=ECONOMY&from=MAD.AIRPORT&to=OVD.AIRPORT&depart=2027-01-22&return=2027-01-24&sort=CHEAPEST&salesChannel=&aid=2438770&stops=0&travelPurpose=leisure&label=mcp_rid-e5ddc078c1092df9
  // Fotografía original y licencia: https://unsplash.com/photos/wet-street-lined-with-trees-and-shops-after-rain-ImwipaeWZcA
  {
    slug: "oviedo-2027-01-22",
    ciudad: "Oviedo",
    emoji: "🇪🇸",
    pais: "España",
    iata: "OVD",
    foto: {
      url: "https://images.unsplash.com/photo-1765100214419-5cf92d9bb647",
      autor: "Vitalii Kyktov",
      pie: "Una calle peatonal arbolada de Oviedo tras la lluvia"
    },
    gancho: "Un fin de semana para recorrer Oviedo, cenar en una sidrería y subir al Naranco.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "Asturias",
      salida: "17:30",
      llegada: "18:35",
      aerolinea: "Volotea (V73593)"
    },
    vuelta: {
      origen: "Asturias",
      destino: "Madrid",
      salida: "11:50",
      llegada: "13:00",
      aerolinea: "Wizz Air Malta (W47471)"
    },
    precio_vuelos: 47.5,
    alojamiento: {
      nombre: "Uría 25 rooms",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 117,
      nota: "Tarifa no reembolsable.",
      booking_path: "es/habitaciones-con-bano-incorporado-uria-25"
    },
    plan: {
      viernes: "Pasea por la calle Uría y cena en el casco antiguo.",
      sabado: "Recorre el entorno de la catedral, el Campo de San Francisco y el monte Naranco.",
      domingo: "Desayuna en el centro y sal hacia el aeropuerto de Asturias."
    },
    pregunta: "¿Con qué empezarías en Oviedo?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=AGP&dateOut=2027-01-22&tpOriginIata=MAD&tpDestinationIata=AGP&tpStartDate=2027-01-22&dateIn=2027-01-24&tpEndDate=2027-01-24&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  // Fotografía original y licencia: https://unsplash.com/photos/aerial-view-of-city-buildings-during-daytime-obKiLN1PNy4
  {
    slug: "malaga-2027-01-22",
    ciudad: "Málaga",
    emoji: "🇪🇸",
    pais: "España",
    iata: "AGP",
    foto: {
      url: "https://images.unsplash.com/photo-1615839130954-b17c99090b17",
      autor: "Fernando Távora",
      pie: "Vista de Málaga y su puerto desde la Alcazaba"
    },
    gancho: "Un fin de semana de paseos entre el centro de Málaga, la Alcazaba y el puerto.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "Málaga",
      salida: "08:00",
      llegada: "09:05",
      aerolinea: "Ryanair (FR4716)"
    },
    vuelta: {
      origen: "Málaga",
      destino: "Madrid",
      salida: "20:20",
      llegada: "21:25",
      aerolinea: "Ryanair (FR4723)"
    },
    precio_vuelos: 59.29,
    alojamiento: {
      nombre: "Málaga Lodge Guesthouse",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño compartido",
      precio: null,
      precio_doble: 100,
      nota: "Cancelación gratuita hasta el 19 de enero. Fianza reembolsable de 50 €.",
      booking_path: "es/malaga-lodge"
    },
    plan: {
      viernes: "Recorre el centro y pasea por el puerto.",
      sabado: "Sube hacia Gibralfaro y baja por el entorno de la Alcazaba y el teatro romano.",
      domingo: "Pasea por la Malagueta antes de salir hacia el aeropuerto."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Prefieres el mirador de Gibralfaro o el paseo marítimo?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Kiwi.com: https://kiwi.com/u/rrfkyzvbpm
  // Fotografía original y licencia: https://unsplash.com/photos/guggenheim-museum-bilbao-and-la-salve-bridge-kdkqA1313Es
  {
    slug: "bilbao-2027-01-22",
    ciudad: "Bilbao",
    emoji: "🇪🇸",
    pais: "España",
    iata: "BIO",
    foto: {
      url: "https://images.unsplash.com/photo-1793964323757-644550c56db6",
      autor: "Ludovic Delot",
      pie: "El Museo Guggenheim Bilbao junto al puente de La Salve"
    },
    gancho: "Un fin de semana en Bilbao para caminar junto a la ría y recorrer el Casco Viejo.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "Bilbao",
      salida: "07:25",
      llegada: "08:30",
      aerolinea: "Iberia (IB429)"
    },
    vuelta: {
      origen: "Bilbao",
      destino: "Madrid",
      salida: "21:35",
      llegada: "22:45",
      aerolinea: "Iberia (IB440)"
    },
    precio_vuelos: 66.5,
    alojamiento: {
      nombre: "Zubia Urban Rooms",
      tipo: "alojamiento",
      habitacion: "Habitación privada con dos camas y baño compartido",
      precio: null,
      precio_doble: 120,
      nota: "Cancelación gratuita hasta el 15 de enero.",
      booking_path: "es/pension-zubia"
    },
    plan: {
      viernes: "Tras llegar, pasea por el centro si el horario lo permite.",
      sabado: "Recorre el Casco Viejo y sigue la ría hasta el Guggenheim y el puente de La Salve.",
      domingo: "Pasea por el Arenal o desayuna en el centro antes del traslado al aeropuerto."
    },
    notas: [
      "Tarifa aérea consultada en Kiwi.com para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Casco Viejo o paseo por la ría?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=PMI&dateOut=2027-01-22&tpOriginIata=MAD&tpDestinationIata=PMI&tpStartDate=2027-01-22&dateIn=2027-01-24&tpEndDate=2027-01-24&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  // Fotografía original y licencia: https://unsplash.com/photos/cathedral-of-santa-maria-in-palma-JbgVvN7fiUI
  {
    slug: "palma-de-mallorca-2027-01-22",
    ciudad: "Palma de Mallorca",
    emoji: "🇪🇸",
    pais: "España",
    iata: "PMI",
    foto: {
      url: "https://images.unsplash.com/photo-1793013776525-dc2679c3cb34",
      autor: "Jeffrey Eisen",
      pie: "La catedral gótica de Santa María de Palma"
    },
    gancho: "Dos noches en Palma entre La Seu, el casco antiguo y el paseo marítimo.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "Palma de Mallorca",
      salida: "12:55",
      llegada: "14:25",
      aerolinea: "Ryanair (FR2775)"
    },
    vuelta: {
      origen: "Palma de Mallorca",
      destino: "Madrid",
      salida: "22:05",
      llegada: "23:35",
      aerolinea: "Ryanair (FR403)"
    },
    precio_vuelos: 36.98,
    alojamiento: {
      nombre: "Eurostars Marivent",
      tipo: "hotel",
      habitacion: "Habitación doble con dos camas y balcón",
      precio: null,
      precio_doble: 174.32,
      nota: "Tarifa pública promocional y no reembolsable.",
      booking_path: "es/mirablau-palma"
    },
    plan: {
      viernes: "Pasea por Santa Catalina y el paseo marítimo.",
      sabado: "Recorre La Seu, el Parc de la Mar y las calles del casco antiguo.",
      domingo: "Según la hora de vuelta, pasea por el centro antes de salir hacia el aeropuerto."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Empezarías por La Seu o por Santa Catalina?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=VCE&dateOut=2027-01-22&tpOriginIata=MAD&tpDestinationIata=VCE&tpStartDate=2027-01-22&dateIn=2027-01-24&tpEndDate=2027-01-24&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  // Fotografía original y licencia: https://unsplash.com/photos/venice-grand-canal-KDXVBpPkRxA
  {
    slug: "venecia-2027-01-22",
    ciudad: "Venecia",
    emoji: "🇮🇹",
    pais: "Italia",
    iata: "VCE",
    foto: {
      url: "https://images.unsplash.com/photo-1537211269814-6b059ef72fbb",
      autor: "Kym Ellis",
      pie: "Edificios junto al Gran Canal de Venecia"
    },
    gancho: "Dos noches en Venecia con alojamiento en el barrio de Castello.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "Venecia-Marco Polo",
      salida: "09:30",
      llegada: "12:00",
      aerolinea: "Ryanair (FR1206)"
    },
    vuelta: {
      origen: "Venecia-Marco Polo",
      destino: "Madrid",
      salida: "06:25",
      llegada: "09:05",
      aerolinea: "Ryanair (FR1207)"
    },
    precio_vuelos: 69.65,
    alojamiento: {
      nombre: "Venice Rainbow Apartments BIENNALE",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 138.18,
      nota: "Tarifa no reembolsable. Coordina con el alojamiento la salida de madrugada.",
      booking_path: "it/venice-rainbow-apartments-biennale"
    },
    plan: {
      viernes: "Tras llegar, recorre la zona de la Biennale y la Via Garibaldi.",
      sabado: "Camina del puente de Rialto a San Marcos y sigue por los canales de Castello.",
      domingo: "Coordina la salida de madrugada y toma el traslado al aeropuerto Marco Polo."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Rialto, San Marcos o los canales de Castello?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=TRN&dateOut=2027-01-22&tpOriginIata=MAD&tpDestinationIata=TRN&tpStartDate=2027-01-22&dateIn=2027-01-24&tpEndDate=2027-01-24&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  // Fotografía original y licencia: https://unsplash.com/photos/mole-antonelliana-skyline-in-turin-Mhd3lzFRWzc
  {
    slug: "turin-2027-01-22",
    ciudad: "Turín",
    emoji: "🇮🇹",
    pais: "Italia",
    iata: "TRN",
    foto: {
      url: "https://images.unsplash.com/photo-1789899113014-0c022526a0de",
      autor: "Tim Altmann",
      pie: "La Mole Antonelliana sobre los tejados de Turín al atardecer"
    },
    gancho: "Dos noches en Turín entre soportales, plazas y vistas de la Mole Antonelliana.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "Turín",
      salida: "18:20",
      llegada: "20:25",
      aerolinea: "Ryanair (FR5897)"
    },
    vuelta: {
      origen: "Turín",
      destino: "Madrid",
      salida: "12:55",
      llegada: "15:10",
      aerolinea: "Ryanair (FR5898)"
    },
    precio_vuelos: 64.84,
    alojamiento: {
      nombre: "Hotel Royal Torino Centro Congressi",
      tipo: "hotel",
      habitacion: "Habitación doble económica con baño privado",
      precio: null,
      precio_doble: 184.32,
      nota: "Promoción pública para principios de 2027. Tarifa no reembolsable.",
      booking_path: "it/royal-torino"
    },
    plan: {
      viernes: "Deja el equipaje y cena en Turín.",
      sabado: "Recorre Piazza Castello, Piazza San Carlo y el entorno de la Mole Antonelliana.",
      domingo: "Da un paseo corto por el centro antes de salir al aeropuerto."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Empezarías por los soportales de Via Roma o por la Mole?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=TNG&dateOut=2027-01-29&tpOriginIata=MAD&tpDestinationIata=TNG&tpStartDate=2027-01-29&dateIn=2027-01-31&tpEndDate=2027-01-31&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  // Fotografía original y licencia: https://unsplash.com/photos/black-and-white-cityscape-with-cloudy-sky-NzL_69EXMTg
  {
    slug: "tanger-2027-01-29",
    ciudad: "Tánger",
    emoji: "🇲🇦",
    pais: "Marruecos",
    iata: "TNG",
    foto: {
      url: "https://images.unsplash.com/photo-1757946710793-5c1b2356e2da",
      autor: "Richard Vanlerberghe",
      pie: "Tejados de la medina de Tánger y el mar, en blanco y negro"
    },
    gancho: "Dos noches entre el Gran Zoco, la kasbah y el paseo marítimo de Tánger.",
    fecha_ida: "2027-01-29",
    fecha_vuelta: "2027-01-31",
    ida: {
      origen: "Madrid",
      destino: "Tánger",
      salida: "06:45",
      llegada: "07:15",
      aerolinea: "Ryanair (FR7467)"
    },
    vuelta: {
      origen: "Tánger",
      destino: "Madrid",
      salida: "07:05",
      llegada: "09:30",
      aerolinea: "Ryanair (FR3877)"
    },
    precio_vuelos: 55.56,
    alojamiento: {
      nombre: "Nezha Hotel",
      tipo: "hotel",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 52,
      nota: "Cancelación gratuita hasta el 28 de enero.",
      booking_path: "ma/work-amp-stay"
    },
    plan: {
      viernes: "Pasea por la medina y el Gran Zoco tras dejar el equipaje.",
      sabado: "Sube a la kasbah y recorre la bahía.",
      domingo: "Sal temprano hacia el aeropuerto para el vuelo de vuelta."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Te quedas con la kasbah o con el Gran Zoco?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=RAK&dateOut=2027-01-29&tpOriginIata=MAD&tpDestinationIata=RAK&tpStartDate=2027-01-29&dateIn=2027-01-31&tpEndDate=2027-01-31&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  // Fotografía original y licencia: https://unsplash.com/photos/a-large-crowd-of-people-in-a-city-square-HcW3qvCaYBc
  {
    slug: "marrakech-2027-01-29",
    ciudad: "Marrakech",
    emoji: "🇲🇦",
    pais: "Marruecos",
    iata: "RAK",
    foto: {
      url: "https://images.unsplash.com/photo-1664346288114-ee72907d2c52",
      autor: "Polina Kocheva",
      pie: "La plaza Jemaa el-Fna, en la medina de Marrakech"
    },
    gancho: "Dos noches cerca de Jemaa el-Fna, con un sábado entero para caminar por la medina.",
    fecha_ida: "2027-01-29",
    fecha_vuelta: "2027-01-31",
    ida: {
      origen: "Madrid",
      destino: "Marrakech",
      salida: "20:25",
      llegada: "21:30",
      aerolinea: "Ryanair (FR6721)"
    },
    vuelta: {
      origen: "Marrakech",
      destino: "Madrid",
      salida: "05:55",
      llegada: "09:00",
      aerolinea: "Ryanair (FR6722)"
    },
    precio_vuelos: 52.08,
    alojamiento: {
      nombre: "Hotel Atlas",
      tipo: "hotel",
      habitacion: "Habitación doble estándar con baño compartido",
      precio: null,
      precio_doble: 61.38,
      nota: "Tarifa no reembolsable. Comunica al hotel la hora de llegada.",
      booking_path: "ma/hotel-atlas"
    },
    plan: {
      viernes: "Trasládate al hotel e instala el equipaje antes de dar un paseo por Jemaa el-Fna, si el horario lo permite.",
      sabado: "Recorre la medina, los zocos y el entorno de la Kutubía.",
      domingo: "Sal de madrugada hacia el aeropuerto."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Empezarías por Jemaa el-Fna o por los zocos?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=PMI&dateOut=2027-01-29&tpOriginIata=MAD&tpDestinationIata=PMI&tpStartDate=2027-01-29&dateIn=2027-01-31&tpEndDate=2027-01-31&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  // Fotografía original y licencia: https://unsplash.com/photos/cathedral-of-santa-maria-in-palma-JbgVvN7fiUI
  {
    slug: "palma-de-mallorca-2027-01-29",
    ciudad: "Palma de Mallorca",
    emoji: "🇪🇸",
    pais: "España",
    iata: "PMI",
    foto: {
      url: "https://images.unsplash.com/photo-1793013776525-dc2679c3cb34",
      autor: "Jeffrey Eisen",
      pie: "La catedral gótica de Santa María de Palma"
    },
    gancho: "Dos noches en Palma entre La Seu, el casco antiguo y el paseo marítimo.",
    fecha_ida: "2027-01-29",
    fecha_vuelta: "2027-01-31",
    ida: {
      origen: "Madrid",
      destino: "Palma de Mallorca",
      salida: "12:55",
      llegada: "14:25",
      aerolinea: "Ryanair (FR2775)"
    },
    vuelta: {
      origen: "Palma de Mallorca",
      destino: "Madrid",
      salida: "22:05",
      llegada: "23:35",
      aerolinea: "Ryanair (FR403)"
    },
    precio_vuelos: 36.98,
    alojamiento: {
      nombre: "Hotel Amic Horizonte",
      tipo: "hotel",
      habitacion: "Habitación doble con dos camas",
      precio: null,
      precio_doble: 177.6,
      nota: "Tarifa no reembolsable.",
      booking_path: "es/horizonte"
    },
    plan: {
      viernes: "Pasea por Santa Catalina y el paseo marítimo.",
      sabado: "Recorre La Seu, el Parc de la Mar y las calles del casco antiguo.",
      domingo: "Según la hora de vuelta, pasea por el centro antes de salir hacia el aeropuerto."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Empezarías por La Seu o por Santa Catalina?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Kiwi.com: https://kiwi.com/u/px3g8n5rug
  // Fotografía original y licencia: https://unsplash.com/photos/guggenheim-museum-bilbao-and-la-salve-bridge-kdkqA1313Es
  {
    slug: "bilbao-2027-01-29",
    ciudad: "Bilbao",
    emoji: "🇪🇸",
    pais: "España",
    iata: "BIO",
    foto: {
      url: "https://images.unsplash.com/photo-1793964323757-644550c56db6",
      autor: "Ludovic Delot",
      pie: "El Museo Guggenheim Bilbao junto al puente de La Salve"
    },
    gancho: "Un fin de semana en Bilbao para caminar junto a la ría y recorrer el Casco Viejo.",
    fecha_ida: "2027-01-29",
    fecha_vuelta: "2027-01-31",
    ida: {
      origen: "Madrid",
      destino: "Bilbao",
      salida: "07:25",
      llegada: "08:30",
      aerolinea: "Iberia (IB429)"
    },
    vuelta: {
      origen: "Bilbao",
      destino: "Madrid",
      salida: "13:15",
      llegada: "14:25",
      aerolinea: "Iberia (IB434)"
    },
    precio_vuelos: 66.5,
    alojamiento: {
      nombre: "Zubia Urban Rooms",
      tipo: "alojamiento",
      habitacion: "Habitación privada con dos camas y baño compartido",
      precio: null,
      precio_doble: 120,
      nota: "Cancelación gratuita hasta el 22 de enero.",
      booking_path: "es/pension-zubia"
    },
    plan: {
      viernes: "Tras llegar, pasea por el centro si el horario lo permite.",
      sabado: "Recorre el Casco Viejo y sigue la ría hasta el Guggenheim y el puente de La Salve.",
      domingo: "Pasea por el Arenal o desayuna en el centro antes del traslado al aeropuerto."
    },
    notas: [
      "Tarifa aérea consultada en Kiwi.com para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Casco Viejo o paseo por la ría?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=DUB&dateOut=2027-01-29&tpOriginIata=MAD&tpDestinationIata=DUB&tpStartDate=2027-01-29&dateIn=2027-01-31&tpEndDate=2027-01-31&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  // Fotografía original y licencia: https://unsplash.com/photos/hapenny-bridge-over-river-liffey-dublin-5snAYPZo8oQ
  {
    slug: "dublin-2027-01-29",
    ciudad: "Dublín",
    emoji: "🇮🇪",
    pais: "Irlanda",
    iata: "DUB",
    foto: {
      url: "https://images.unsplash.com/photo-1792523214654-1595b93fca49",
      autor: "Dimitry Anikin",
      pie: "El Ha’penny Bridge sobre el río Liffey al atardecer"
    },
    gancho: "Un fin de semana en Dublín entre las dos orillas del Liffey y el centro georgiano.",
    fecha_ida: "2027-01-29",
    fecha_vuelta: "2027-01-31",
    ida: {
      origen: "Madrid",
      destino: "Dublín",
      salida: "07:50",
      llegada: "09:35",
      aerolinea: "Ryanair (FR11)"
    },
    vuelta: {
      origen: "Dublín",
      destino: "Madrid",
      salida: "09:10",
      llegada: "12:45",
      aerolinea: "Ryanair (FR7156)"
    },
    precio_vuelos: 65.42,
    alojamiento: {
      nombre: "ABC House",
      tipo: "hotel",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 171,
      nota: "Tarifa no reembolsable.",
      booking_path: "ie/abc-house"
    },
    plan: {
      viernes: "Pasea por el Liffey y cruza el Ha’penny Bridge.",
      sabado: "Recorre los alrededores de Trinity College, Merrion Square y St Stephen’s Green.",
      domingo: "Sal temprano hacia el aeropuerto de Dublín."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Empezarías por el río o por el Dublín georgiano?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Kiwi.com: https://kiwi.com/u/zsjkf4yrpq
  // Fotografía original y licencia: https://unsplash.com/photos/coliseum-italy-s87bBFZviAU
  {
    slug: "roma-2027-01-29",
    ciudad: "Roma",
    emoji: "🇮🇹",
    pais: "Italia",
    iata: "FCO",
    foto: {
      url: "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b",
      autor: "Mathew Schwartz",
      pie: "El Coliseo de Roma"
    },
    gancho: "Dos noches en Roma y un sábado para caminar entre plazas y ruinas antiguas.",
    fecha_ida: "2027-01-29",
    fecha_vuelta: "2027-01-31",
    ida: {
      origen: "Madrid",
      destino: "Roma-Fiumicino",
      salida: "21:55",
      llegada: "00:20",
      aerolinea: "Ryanair (FR9602)"
    },
    vuelta: {
      origen: "Roma-Fiumicino",
      destino: "Madrid",
      salida: "06:00",
      llegada: "08:40",
      aerolinea: "Wizz Air Malta (W46011)"
    },
    precio_vuelos: 66.5,
    alojamiento: {
      nombre: "Hotel Planet",
      tipo: "hotel",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 141.5,
      nota: "Cancelación gratuita hasta el 15 de enero. Recepción 24 horas. Avisa de que llegarás de madrugada el sábado.",
      booking_path: "it/hotelplanet"
    },
    plan: {
      viernes: "Trasládate al alojamiento. Si llegas de día, pasea por el barrio antes de cenar.",
      sabado: "Recorre el entorno del Coliseo, el Foro y las plazas del centro histórico.",
      domingo: "Sal de madrugada hacia Fiumicino para el vuelo de regreso."
    },
    notas: [
      "Tarifa aérea consultada en Kiwi.com para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas.",
      "La ida despega el viernes y aterriza el sábado a las 00:20."
    ],
    pregunta: "¿Empezarías por el Coliseo o por las plazas del centro?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=PMI&dateOut=2026-12-11&tpOriginIata=MAD&tpDestinationIata=PMI&tpStartDate=2026-12-11&dateIn=2026-12-13&tpEndDate=2026-12-13&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  {
    slug: "palma-de-mallorca-2026-12-11",
    ciudad: "Palma de Mallorca",
    emoji: "🇪🇸",
    pais: "España",
    iata: "PMI",
    foto: {
      url: "https://images.unsplash.com/photo-1779377751167-edcb6217a362",
      autor: "Lucas Klein",
      pie: "La catedral de Palma vista desde el paseo entre palmeras",
    },
    gancho: "Dos noches en Palma para recorrer el casco antiguo, la bahía y los patios de la ciudad.",
    fecha_ida: "2026-12-11",
    fecha_vuelta: "2026-12-13",
    ida: {
      origen: "Madrid",
      destino: "Palma de Mallorca",
      salida: "09:25",
      llegada: "10:55",
      aerolinea: "Ryanair (FR2051)"
    },
    vuelta: {
      origen: "Palma de Mallorca",
      destino: "Madrid",
      salida: "22:05",
      llegada: "23:35",
      aerolinea: "Ryanair (FR403)"
    },
    precio_vuelos: 46.07,
    alojamiento: {
      nombre: "Hesperia Mallorca",
      tipo: "hotel",
      habitacion: "Habitación doble Confort",
      precio: null,
      precio_doble: 192.82,
      nota: "Tarifa no reembolsable.",
      booking_path: "es/hesperiaciutatdemallorca"
    },
    plan: {
      viernes: "Pasea por el paseo marítimo y el barrio de Santa Catalina.",
      sabado: "Recorre el casco antiguo, La Seu, el Parc de la Mar y el paseo del Born.",
      domingo: "Según el horario del vuelo, da un último paseo por el centro antes de salir hacia el aeropuerto."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Empezarías por La Seu o por Santa Catalina?",
    hashtags: [
      "Findeando",
      "palmademallorca",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-08"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=IBZ&dateOut=2026-12-18&tpOriginIata=MAD&tpDestinationIata=IBZ&tpStartDate=2026-12-18&dateIn=2026-12-20&tpEndDate=2026-12-20&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  {
    slug: "ibiza-2026-12-18",
    ciudad: "Ibiza",
    emoji: "🇪🇸",
    pais: "España",
    iata: "IBZ",
    foto: {
      url: "https://images.unsplash.com/photo-1718999038645-9b18e3da6956",
      autor: "Mihai Dragomirescu",
      pie: "Vista de Sa Penya y del puerto de Ibiza",
    },
    gancho: "Un fin de semana para recorrer las murallas de Dalt Vila y caminar junto al mar.",
    fecha_ida: "2026-12-18",
    fecha_vuelta: "2026-12-20",
    ida: {
      origen: "Madrid",
      destino: "Ibiza",
      salida: "06:25",
      llegada: "07:45",
      aerolinea: "Ryanair (FR394)"
    },
    vuelta: {
      origen: "Ibiza",
      destino: "Madrid",
      salida: "22:20",
      llegada: "23:40",
      aerolinea: "Ryanair (FR2067)"
    },
    precio_vuelos: 60.33,
    alojamiento: {
      nombre: "La Bartola Guesthouse",
      tipo: "alojamiento",
      habitacion: "Habitación doble con litera y baño compartido",
      precio: null,
      precio_doble: 101.12,
      nota: "Cancelación gratuita hasta el 13 de diciembre, según Booking.com.",
      booking_path: "es/colours-ibiza"
    },
    plan: {
      viernes: "Pasea por el puerto y sube a Dalt Vila si llegas con luz.",
      sabado: "Recorre el casco histórico y las murallas de Ibiza. Acércate a la bahía de Sant Antoni si te apetece cambiar de costa.",
      domingo: "Pasea por el litoral antes de la vuelta a Madrid."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Te quedas con Dalt Vila o con el paseo junto al mar?",
    hashtags: [
      "Findeando",
      "ibiza",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-08"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=PMI&dateOut=2026-12-18&tpOriginIata=MAD&tpDestinationIata=PMI&tpStartDate=2026-12-18&dateIn=2026-12-20&tpEndDate=2026-12-20&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  {
    slug: "palma-de-mallorca-2026-12-18",
    ciudad: "Palma de Mallorca",
    emoji: "🇪🇸",
    pais: "España",
    iata: "PMI",
    foto: {
      url: "https://images.unsplash.com/photo-1779377751167-edcb6217a362",
      autor: "Lucas Klein",
      pie: "La catedral de Palma vista desde el paseo entre palmeras",
    },
    gancho: "Dos noches en Palma para recorrer el casco antiguo, la bahía y los patios de la ciudad.",
    fecha_ida: "2026-12-18",
    fecha_vuelta: "2026-12-20",
    ida: {
      origen: "Madrid",
      destino: "Palma de Mallorca",
      salida: "09:25",
      llegada: "10:55",
      aerolinea: "Ryanair (FR2051)"
    },
    vuelta: {
      origen: "Palma de Mallorca",
      destino: "Madrid",
      salida: "10:15",
      llegada: "11:45",
      aerolinea: "Ryanair (FR2062)"
    },
    precio_vuelos: 36.98,
    alojamiento: {
      nombre: "Hotel Amic Colon",
      tipo: "hotel",
      habitacion: "Habitación doble o twin con baño privado",
      precio: null,
      precio_doble: 178.78,
      nota: "Tarifa no reembolsable. El alojamiento indica una fianza reembolsable de 100 €.",
      booking_path: "es/colon"
    },
    plan: {
      viernes: "Pasea por el paseo marítimo y el barrio de Santa Catalina.",
      sabado: "Recorre el casco antiguo, La Seu, el Parc de la Mar y el paseo del Born.",
      domingo: "Según el horario del vuelo, da un último paseo por el centro antes de salir hacia el aeropuerto."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Empezarías por La Seu o por Santa Catalina?",
    hashtags: [
      "Findeando",
      "palmademallorca",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-08"
  },

  // Vuelos consultados en Kiwi.com: https://kiwi.com/u/dm9hcmmrj4
  {
    slug: "ibiza-2026-12-25",
    ciudad: "Ibiza",
    emoji: "🇪🇸",
    pais: "España",
    iata: "IBZ",
    foto: {
      url: "https://images.unsplash.com/photo-1718999038645-9b18e3da6956",
      autor: "Mihai Dragomirescu",
      pie: "Vista de Sa Penya y del puerto de Ibiza",
    },
    gancho: "Un fin de semana para recorrer las murallas de Dalt Vila y caminar junto al mar.",
    fecha_ida: "2026-12-25",
    fecha_vuelta: "2026-12-27",
    ida: {
      origen: "Madrid",
      destino: "Ibiza",
      salida: "07:10",
      llegada: "08:25",
      aerolinea: "Iberia Express (I21691)"
    },
    vuelta: {
      origen: "Ibiza",
      destino: "Madrid",
      salida: "22:20",
      llegada: "23:40",
      aerolinea: "Ryanair (FR2067)"
    },
    precio_vuelos: 58,
    alojamiento: {
      nombre: "La Bartola Guesthouse",
      tipo: "alojamiento",
      habitacion: "Habitación doble con litera y baño compartido",
      precio: null,
      precio_doble: 131.12,
      nota: "Cancelación gratuita hasta el 20 de diciembre, según Booking.com.",
      booking_path: "es/colours-ibiza"
    },
    plan: {
      viernes: "Pasea por el puerto y sube a Dalt Vila si llegas con luz.",
      sabado: "Recorre el casco histórico y las murallas de Ibiza. Acércate a la bahía de Sant Antoni si te apetece cambiar de costa.",
      domingo: "Pasea por el litoral antes de la vuelta a Madrid."
    },
    notas: [
      "Tarifa aérea consultada en Kiwi.com para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Te quedas con Dalt Vila o con el paseo junto al mar?",
    hashtags: [
      "Findeando",
      "ibiza",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-08"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=IBZ&dateOut=2027-01-01&tpOriginIata=MAD&tpDestinationIata=IBZ&tpStartDate=2027-01-01&dateIn=2027-01-03&tpEndDate=2027-01-03&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  {
    slug: "ibiza-2027-01-01",
    ciudad: "Ibiza",
    emoji: "🇪🇸",
    pais: "España",
    iata: "IBZ",
    foto: {
      url: "https://images.unsplash.com/photo-1718999038645-9b18e3da6956",
      autor: "Mihai Dragomirescu",
      pie: "Vista de Sa Penya y del puerto de Ibiza",
    },
    gancho: "Un fin de semana para recorrer las murallas de Dalt Vila y caminar junto al mar.",
    fecha_ida: "2027-01-01",
    fecha_vuelta: "2027-01-03",
    ida: {
      origen: "Madrid",
      destino: "Ibiza",
      salida: "06:25",
      llegada: "07:45",
      aerolinea: "Ryanair (FR394)"
    },
    vuelta: {
      origen: "Ibiza",
      destino: "Madrid",
      salida: "22:20",
      llegada: "23:40",
      aerolinea: "Ryanair (FR2067)"
    },
    precio_vuelos: 73.15,
    alojamiento: {
      nombre: "AzuLine Hostal Dinamarca",
      tipo: "alojamiento",
      habitacion: "Habitación triple privada para dos",
      precio: null,
      precio_doble: 180.27,
      nota: "Tarifa no reembolsable. El alojamiento indica una fianza reembolsable de 100 €.",
      booking_path: "es/hostal-dinamarca"
    },
    plan: {
      viernes: "Pasea por el puerto y sube a Dalt Vila si llegas con luz.",
      sabado: "Recorre el casco histórico y las murallas de Ibiza. Acércate a la bahía de Sant Antoni si te apetece cambiar de costa.",
      domingo: "Pasea por el litoral antes de la vuelta a Madrid."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas.",
      "El alojamiento está en Sant Antoni de Portmany. El total exacto comprobado para dos es de 326,57 €."
    ],
    pregunta: "¿Te quedas con Dalt Vila o con el paseo junto al mar?",
    hashtags: [
      "Findeando",
      "ibiza",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-08"
  },

  // Vuelos consultados en Booking.com: https://flights.booking.com/flights/MAD.AIRPORT-MAD.AIRPORT/?type=ROUNDTRIP&adults=2&cabinClass=ECONOMY&from=MAD.AIRPORT&to=OVD.AIRPORT&depart=2027-01-08&return=2027-01-10&sort=CHEAPEST&salesChannel=&aid=2438770&stops=0&travelPurpose=leisure&label=mcp_rid-2d52d94abff674e8
  {
    slug: "oviedo-2027-01-08",
    ciudad: "Oviedo",
    emoji: "🇪🇸",
    pais: "España",
    iata: "OVD",
    foto: {
      url: "https://images.unsplash.com/photo-1732872236888-65ed6653bcfb",
      autor: "David Vives",
      pie: "Panorámica de Oviedo con las montañas al fondo",
    },
    gancho: "Dos noches para recorrer el casco antiguo, sentarte en una sidrería y ver el prerrománico asturiano.",
    fecha_ida: "2027-01-08",
    fecha_vuelta: "2027-01-10",
    ida: {
      origen: "Madrid",
      destino: "Asturias",
      salida: "09:55",
      llegada: "11:10",
      aerolinea: "Wizz Air Malta (W47472)"
    },
    vuelta: {
      origen: "Asturias",
      destino: "Madrid",
      salida: "11:50",
      llegada: "13:00",
      aerolinea: "Wizz Air Malta (W47471)"
    },
    precio_vuelos: 48,
    alojamiento: {
      nombre: "Pensión Romero",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 93.6,
      nota: "Cancelación gratuita hasta el 1 de enero, según Booking.com.",
      booking_path: "es/hostal-romero-oviedo"
    },
    plan: {
      viernes: "Pasea por el centro de Oviedo y cena en una sidrería.",
      sabado: "Visita el casco histórico y el entorno de la catedral. Dedica la tarde al monte Naranco.",
      domingo: "Desayuna cerca del alojamiento y deja margen para el traslado al aeropuerto de Asturias."
    },
    pregunta: "¿Prefieres el casco antiguo o el monte Naranco?",
    hashtags: [
      "Findeando",
      "oviedo",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-08"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=PMI&dateOut=2027-01-08&tpOriginIata=MAD&tpDestinationIata=PMI&tpStartDate=2027-01-08&dateIn=2027-01-10&tpEndDate=2027-01-10&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  {
    slug: "palma-de-mallorca-2027-01-08",
    ciudad: "Palma de Mallorca",
    emoji: "🇪🇸",
    pais: "España",
    iata: "PMI",
    foto: {
      url: "https://images.unsplash.com/photo-1779377751167-edcb6217a362",
      autor: "Lucas Klein",
      pie: "La catedral de Palma vista desde el paseo entre palmeras",
    },
    gancho: "Dos noches en Palma para recorrer el casco antiguo, la bahía y los patios de la ciudad.",
    fecha_ida: "2027-01-08",
    fecha_vuelta: "2027-01-10",
    ida: {
      origen: "Madrid",
      destino: "Palma de Mallorca",
      salida: "12:55",
      llegada: "14:25",
      aerolinea: "Ryanair (FR2775)"
    },
    vuelta: {
      origen: "Palma de Mallorca",
      destino: "Madrid",
      salida: "08:05",
      llegada: "09:35",
      aerolinea: "Ryanair (FR2064)"
    },
    precio_vuelos: 36.98,
    alojamiento: {
      nombre: "Hotel Amic Colon",
      tipo: "hotel",
      habitacion: "Habitación doble o twin con baño privado",
      precio: null,
      precio_doble: 172.96,
      nota: "Tarifa no reembolsable. El alojamiento indica una fianza reembolsable de 100 €.",
      booking_path: "es/colon"
    },
    plan: {
      viernes: "Pasea por el paseo marítimo y el barrio de Santa Catalina.",
      sabado: "Recorre el casco antiguo, La Seu, el Parc de la Mar y el paseo del Born.",
      domingo: "Según el horario del vuelo, da un último paseo por el centro antes de salir hacia el aeropuerto."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Empezarías por La Seu o por Santa Catalina?",
    hashtags: [
      "Findeando",
      "palmademallorca",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-08"
  },

  // Vuelos consultados en Booking.com: https://flights.booking.com/flights/MAD.AIRPORT-MAD.AIRPORT/?type=ROUNDTRIP&adults=2&cabinClass=ECONOMY&from=MAD.AIRPORT&to=TNG.AIRPORT&depart=2027-01-15&return=2027-01-17&sort=CHEAPEST&salesChannel=&aid=2438770&stops=0&travelPurpose=leisure&label=mcp_rid-0812b13435e6f435
  {
    slug: "tanger-2027-01-15",
    ciudad: "Tánger",
    emoji: "🇲🇦",
    pais: "Marruecos",
    iata: "TNG",
    foto: {
      url: "https://images.unsplash.com/photo-1772411534614-9d98c03d4624",
      autor: "Youssef Mubarak",
      pie: "Murallas de piedra y faroles sobre la ciudad de Tánger",
    },
    gancho: "Un fin de semana entre la medina, la kasbah y el paseo marítimo de Tánger.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Tánger",
      salida: "13:15",
      llegada: "13:45",
      aerolinea: "Ryanair (FR3876)"
    },
    vuelta: {
      origen: "Tánger",
      destino: "Madrid",
      salida: "07:05",
      llegada: "09:30",
      aerolinea: "Ryanair (FR3877)"
    },
    precio_vuelos: 47.5,
    alojamiento: {
      nombre: "Nezha Hotel",
      tipo: "hotel",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 52,
      nota: "Cancelación gratuita hasta el 14 de enero, según Booking.com.",
      booking_path: "ma/work-amp-stay"
    },
    plan: {
      viernes: "Pasea por la medina y el Gran Zoco tras dejar el equipaje.",
      sabado: "Recorre la kasbah y baja hacia la bahía para pasear junto al mar.",
      domingo: "Sal temprano hacia el aeropuerto para el vuelo de regreso."
    },
    pregunta: "¿Empezarías por el Gran Zoco o por la kasbah?",
    hashtags: [
      "Findeando",
      "tanger",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-08"
  },

  // Vuelos consultados en Booking.com: https://flights.booking.com/flights/MAD.AIRPORT-MAD.AIRPORT/?type=ROUNDTRIP&adults=2&cabinClass=ECONOMY&from=MAD.AIRPORT&to=OVD.AIRPORT&depart=2027-01-15&return=2027-01-17&sort=CHEAPEST&salesChannel=&aid=2438770&stops=0&travelPurpose=leisure&label=mcp_rid-b455abb3c28b3ced
  {
    slug: "oviedo-2027-01-15",
    ciudad: "Oviedo",
    emoji: "🇪🇸",
    pais: "España",
    iata: "OVD",
    foto: {
      url: "https://images.unsplash.com/photo-1732872236888-65ed6653bcfb",
      autor: "David Vives",
      pie: "Panorámica de Oviedo con las montañas al fondo",
    },
    gancho: "Dos noches para recorrer el casco antiguo, sentarte en una sidrería y ver el prerrománico asturiano.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Asturias",
      salida: "09:55",
      llegada: "11:10",
      aerolinea: "Wizz Air Malta (W47472)"
    },
    vuelta: {
      origen: "Asturias",
      destino: "Madrid",
      salida: "11:50",
      llegada: "13:00",
      aerolinea: "Wizz Air Malta (W47471)"
    },
    precio_vuelos: 38.5,
    alojamiento: {
      nombre: "Hostal Álvarez",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 84,
      nota: "Cancelación gratuita hasta el 8 de enero, según Booking.com.",
      booking_path: "es/hostal-alvarez"
    },
    plan: {
      viernes: "Pasea por el centro de Oviedo y cena en una sidrería.",
      sabado: "Visita el casco histórico y el entorno de la catedral. Dedica la tarde al monte Naranco.",
      domingo: "Desayuna cerca del alojamiento y deja margen para el traslado al aeropuerto de Asturias."
    },
    pregunta: "¿Prefieres el casco antiguo o el monte Naranco?",
    hashtags: [
      "Findeando",
      "oviedo",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-08"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=IBZ&dateOut=2027-01-15&tpOriginIata=MAD&tpDestinationIata=IBZ&tpStartDate=2027-01-15&dateIn=2027-01-17&tpEndDate=2027-01-17&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  {
    slug: "ibiza-2027-01-15",
    ciudad: "Ibiza",
    emoji: "🇪🇸",
    pais: "España",
    iata: "IBZ",
    foto: {
      url: "https://images.unsplash.com/photo-1718999038645-9b18e3da6956",
      autor: "Mihai Dragomirescu",
      pie: "Vista de Sa Penya y del puerto de Ibiza",
    },
    gancho: "Un fin de semana para recorrer las murallas de Dalt Vila y caminar junto al mar.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Ibiza",
      salida: "13:45",
      llegada: "15:05",
      aerolinea: "Ryanair (FR2066)"
    },
    vuelta: {
      origen: "Ibiza",
      destino: "Madrid",
      salida: "22:20",
      llegada: "23:40",
      aerolinea: "Ryanair (FR2067)"
    },
    precio_vuelos: 38.61,
    alojamiento: {
      nombre: "La Bartola Guesthouse",
      tipo: "alojamiento",
      habitacion: "Habitación doble con litera y baño compartido",
      precio: null,
      precio_doble: 131.12,
      nota: "Cancelación gratuita hasta el 10 de enero, según Booking.com.",
      booking_path: "es/colours-ibiza"
    },
    plan: {
      viernes: "Pasea por el puerto y sube a Dalt Vila si llegas con luz.",
      sabado: "Recorre el casco histórico y las murallas de Ibiza. Acércate a la bahía de Sant Antoni si te apetece cambiar de costa.",
      domingo: "Pasea por el litoral antes de la vuelta a Madrid."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Te quedas con Dalt Vila o con el paseo junto al mar?",
    hashtags: [
      "Findeando",
      "ibiza",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-08"
  },

  // Vuelos consultados en Booking.com: https://flights.booking.com/flights/MAD.AIRPORT-MAD.AIRPORT/?type=ROUNDTRIP&adults=2&cabinClass=ECONOMY&from=MAD.AIRPORT&to=TNG.AIRPORT&depart=2027-01-22&return=2027-01-24&sort=CHEAPEST&salesChannel=&aid=2438770&stops=0&travelPurpose=leisure&label=mcp_rid-a7398a1458ca4b56
  {
    slug: "tanger-2027-01-22",
    ciudad: "Tánger",
    emoji: "🇲🇦",
    pais: "Marruecos",
    iata: "TNG",
    foto: {
      url: "https://images.unsplash.com/photo-1772411534614-9d98c03d4624",
      autor: "Youssef Mubarak",
      pie: "Murallas de piedra y faroles sobre la ciudad de Tánger",
    },
    gancho: "Un fin de semana entre la medina, la kasbah y el paseo marítimo de Tánger.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "Tánger",
      salida: "06:45",
      llegada: "07:15",
      aerolinea: "Ryanair (FR7467)"
    },
    vuelta: {
      origen: "Tánger",
      destino: "Madrid",
      salida: "07:05",
      llegada: "09:30",
      aerolinea: "Ryanair (FR3877)"
    },
    precio_vuelos: 40,
    alojamiento: {
      nombre: "Nezha Hotel",
      tipo: "hotel",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 52,
      nota: "Cancelación gratuita hasta el 21 de enero, según Booking.com.",
      booking_path: "ma/work-amp-stay"
    },
    plan: {
      viernes: "Pasea por la medina y el Gran Zoco tras dejar el equipaje.",
      sabado: "Recorre la kasbah y baja hacia la bahía para pasear junto al mar.",
      domingo: "Sal temprano hacia el aeropuerto para el vuelo de regreso."
    },
    pregunta: "¿Empezarías por el Gran Zoco o por la kasbah?",
    hashtags: [
      "Findeando",
      "tanger",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=IBZ&dateOut=2027-01-22&tpOriginIata=MAD&tpDestinationIata=IBZ&tpStartDate=2027-01-22&dateIn=2027-01-24&tpEndDate=2027-01-24&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  {
    slug: "ibiza-2027-01-22",
    ciudad: "Ibiza",
    emoji: "🇪🇸",
    pais: "España",
    iata: "IBZ",
    foto: {
      url: "https://images.unsplash.com/photo-1718999038645-9b18e3da6956",
      autor: "Mihai Dragomirescu",
      pie: "Vista de Sa Penya y del puerto de Ibiza",
    },
    gancho: "Un fin de semana para recorrer las murallas de Dalt Vila y caminar junto al mar.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "Ibiza",
      salida: "13:45",
      llegada: "15:05",
      aerolinea: "Ryanair (FR2066)"
    },
    vuelta: {
      origen: "Ibiza",
      destino: "Madrid",
      salida: "22:20",
      llegada: "23:40",
      aerolinea: "Ryanair (FR2067)"
    },
    precio_vuelos: 38.61,
    alojamiento: {
      nombre: "Hostal Marí",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 123.76,
      nota: "Promoción pública de principios de 2027. Cancelación gratuita hasta el 19 de enero, según Booking.com.",
      booking_path: "es/hostal-mari"
    },
    plan: {
      viernes: "Pasea por el puerto y sube a Dalt Vila si llegas con luz.",
      sabado: "Recorre el casco histórico y las murallas de Ibiza. Acércate a la bahía de Sant Antoni si te apetece cambiar de costa.",
      domingo: "Pasea por el litoral antes de la vuelta a Madrid."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas.",
      "El alojamiento está en Sant Antoni de Portmany. Ten en cuenta el traslado desde el aeropuerto de Ibiza."
    ],
    pregunta: "¿Te quedas con Dalt Vila o con el paseo junto al mar?",
    hashtags: [
      "Findeando",
      "ibiza",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-08"
  },

  // Vuelos consultados en Booking.com: https://flights.booking.com/flights/MAD.AIRPORT-MAD.AIRPORT/?type=ROUNDTRIP&adults=2&cabinClass=ECONOMY&from=MAD.AIRPORT&to=OVD.AIRPORT&depart=2027-01-29&return=2027-01-31&sort=CHEAPEST&salesChannel=&aid=2438770&stops=0&travelPurpose=leisure&label=mcp_rid-fa1d54a3116d5539
  {
    slug: "oviedo-2027-01-29",
    ciudad: "Oviedo",
    emoji: "🇪🇸",
    pais: "España",
    iata: "OVD",
    foto: {
      url: "https://images.unsplash.com/photo-1732872236888-65ed6653bcfb",
      autor: "David Vives",
      pie: "Panorámica de Oviedo con las montañas al fondo",
    },
    gancho: "Dos noches para recorrer el casco antiguo, sentarte en una sidrería y ver el prerrománico asturiano.",
    fecha_ida: "2027-01-29",
    fecha_vuelta: "2027-01-31",
    ida: {
      origen: "Madrid",
      destino: "Asturias",
      salida: "17:30",
      llegada: "18:35",
      aerolinea: "Volotea (V73593)"
    },
    vuelta: {
      origen: "Asturias",
      destino: "Madrid",
      salida: "11:50",
      llegada: "13:00",
      aerolinea: "Wizz Air Malta (W47471)"
    },
    precio_vuelos: 42.5,
    alojamiento: {
      nombre: "Hostal Álvarez",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 82,
      nota: "Cancelación gratuita hasta el 22 de enero, según Booking.com.",
      booking_path: "es/hostal-alvarez"
    },
    plan: {
      viernes: "Pasea por el centro de Oviedo y cena en una sidrería.",
      sabado: "Visita el casco histórico y el entorno de la catedral. Dedica la tarde al monte Naranco.",
      domingo: "Desayuna cerca del alojamiento y deja margen para el traslado al aeropuerto de Asturias."
    },
    pregunta: "¿Prefieres el casco antiguo o el monte Naranco?",
    hashtags: [
      "Findeando",
      "oviedo",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-08"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=IBZ&dateOut=2027-01-29&tpOriginIata=MAD&tpDestinationIata=IBZ&tpStartDate=2027-01-29&dateIn=2027-01-31&tpEndDate=2027-01-31&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  {
    slug: "ibiza-2027-01-29",
    ciudad: "Ibiza",
    emoji: "🇪🇸",
    pais: "España",
    iata: "IBZ",
    foto: {
      url: "https://images.unsplash.com/photo-1718999038645-9b18e3da6956",
      autor: "Mihai Dragomirescu",
      pie: "Vista de Sa Penya y del puerto de Ibiza",
    },
    gancho: "Un fin de semana para recorrer las murallas de Dalt Vila y caminar junto al mar.",
    fecha_ida: "2027-01-29",
    fecha_vuelta: "2027-01-31",
    ida: {
      origen: "Madrid",
      destino: "Ibiza",
      salida: "13:45",
      llegada: "15:05",
      aerolinea: "Ryanair (FR2066)"
    },
    vuelta: {
      origen: "Ibiza",
      destino: "Madrid",
      salida: "22:20",
      llegada: "23:40",
      aerolinea: "Ryanair (FR2067)"
    },
    precio_vuelos: 38.61,
    alojamiento: {
      nombre: "La Bartola Guesthouse",
      tipo: "alojamiento",
      habitacion: "Habitación doble con litera y baño compartido",
      precio: null,
      precio_doble: 131.12,
      nota: "Cancelación gratuita hasta el 24 de enero, según Booking.com.",
      booking_path: "es/colours-ibiza"
    },
    plan: {
      viernes: "Pasea por el puerto y sube a Dalt Vila si llegas con luz.",
      sabado: "Recorre el casco histórico y las murallas de Ibiza. Acércate a la bahía de Sant Antoni si te apetece cambiar de costa.",
      domingo: "Pasea por el litoral antes de la vuelta a Madrid."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Te quedas con Dalt Vila o con el paseo junto al mar?",
    hashtags: [
      "Findeando",
      "ibiza",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-08"
  },

  {
    slug: "bolonia-enero-2027",
    ciudad: "Bolonia",
    emoji: "🇮🇹",
    pais: "Italia",
    iata: "BLQ",
    foto: {
      url: "https://images.unsplash.com/photo-1666200094966-52254d810577",
      autor: "Oleksandr",
      pie: "Piazza Maggiore y el Palazzo del Podestà",
    },
    precio_total: 223,
    gancho:
      "Aterrizas el viernes a tiempo para comer pasta fresca y vuelves el domingo después de merendar.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: { origen: "Madrid", destino: "Bolonia", salida: "07:50", llegada: "10:10", aerolinea: "Ryanair" },
    vuelta: { origen: "Bolonia", destino: "Madrid", salida: "18:10", llegada: "20:40", aerolinea: "Ryanair" },
    precio_vuelos: 92,
    alojamiento: {
      nombre: "Suite Hotel Elite",
      tipo: "hotel",
      habitacion: "Habitación individual",
      precio: 131,
      precio_doble: 142,
      booking_path: null,
    },
    plan: {
      viernes: "Piazza Maggiore, mercado del Quadrilatero y tagliatelle al ragù.",
      sabado: "Visita el Archiginnasio y Santo Stefano, y para a tomar un aperitivo bajo los pórticos.",
      domingo: "Sube al santuario de San Luca a pie o en el tren turístico, según las ganas de caminar.",
    },
    pregunta: "¿Qué pedirías primero, tagliatelle al ragù o tortellini in brodo?",
    hashtags: ["Findeando", "Bolonia", "EscapadasDesdeMadrid", "ViajesGastronómicos"],
    consultado: "2026-12-01",
  },

  {
    slug: "agadir-febrero-2027",
    ciudad: "Agadir",
    emoji: "🏜️",
    pais: "Marruecos",
    iata: "AGA",
    foto: {
      url: "https://images.unsplash.com/photo-1538053367502-742497073841",
      autor: "Louis Hansel",
      pie: "Playa en la costa de Agadir",
    },
    precio_total: 148.78,
    gancho: "Un fin de semana entre el Atlántico, las dunas de Timlalin y los paisajes de Paradise Valley.",
    fecha_ida: "2027-02-05",
    fecha_vuelta: "2027-02-07",
    ida: { origen: "Madrid", destino: "Agadir", salida: "09:55", llegada: "11:15", aerolinea: "Ryanair (FR3430)" },
    vuelta: { origen: "Agadir", destino: "Madrid", salida: "17:35", llegada: "20:50", aerolinea: "Ryanair (FR3429)" },
    precio_vuelos: 48.98,
    alojamiento: {
      nombre: "Hôtel Lynx",
      tipo: "hotel",
      habitacion: "Habitación individual",
      precio: null,
      precio_doble: 104,
      habitacion_doble: "Habitación triple de uso compartido",
      booking_path: "ma/lynx",
    },
    plan: {
      viernes: "Llegada y traslado al hotel. Salida a las dunas de Timlalin a las 14:00, con regreso hacia las 20:00.",
      sabado: "Paradise Valley de 08:35 a 13:35. Por la tarde, comida, zoco El Had o paseo junto al mar.",
      domingo: "Desayuno tranquilo y paseo por Agadir antes del traslado al aeropuerto.",
    },
    actividades: [
      {
        nombre: "Dunas de Timlalin con quad o camello y sandboarding",
        precio: 29.56,
        duracion: "6 horas",
        dia: "viernes",
        horario: "14:00 a 20:00, aproximadamente",
        detalle: "Recogida y regreso al alojamiento. Acompañamiento en inglés. Quad o camello se elige al reservar.",
        url: "https://www.civitatis.com/es/agadir/excursion-timlaline-quad-sandboarding/",
        incluida: true,
      },
      {
        nombre: "Paradise Valley",
        precio: 18.24,
        duracion: "5 horas",
        dia: "sabado",
        horario: "08:35 a 13:35, aproximadamente",
        detalle: "Recogida y regreso al alojamiento. Salida en español.",
        url: "https://www.civitatis.com/es/agadir/excursion-paradise-valley/",
        incluida: true,
      },
    ],
    notas: [
      "Antes de reservar Timlalin, confirma con el operador que la recogida del viernes encaja con la llegada del vuelo (11:15).",
    ],
    pregunta: "Guarda el plan o envíaselo a quien se apuntaría a deslizarse por las dunas.",
    hashtags: ["Findeando", "Agadir", "ParadiseValley", "EscapadasDesdeMadrid"],
    consultado: "2026-12-02",
  },
  {
    slug: "oviedo-febrero-2027",
    ciudad: "Oviedo",
    emoji: "🍏",
    pais: "España",
    iata: "OVD",
    foto: {
      url: "https://images.unsplash.com/photo-1732817539280-a88fc63fd3bd",
      autor: "David Vives",
      pie: "El Ayuntamiento, en la plaza de la Constitución",
    },
    precio_total: 121,
    gancho: "Una cena de sidrería, el casco antiguo y una visita para descubrir la Cámara Santa.",
    fecha_ida: "2027-02-26",
    fecha_vuelta: "2027-02-28",
    ida: { origen: "Madrid", destino: "Asturias", salida: "17:30", llegada: "18:35", aerolinea: "Volotea" },
    vuelta: { origen: "Asturias", destino: "Madrid", salida: "15:40", llegada: "16:45", aerolinea: "Volotea" },
    precio_vuelos: 56,
    alojamiento: {
      nombre: "Hotel Clarín",
      tipo: "hotel",
      habitacion: "Habitación individual",
      precio: null,
      precio_doble: 110,
      habitacion_doble: "Habitación doble",
      // El enlace recibido apuntaba a otro hotel (Room Mate Marcos). Se busca por nombre hasta confirmarlo.
      booking_path: null,
    },
    plan: {
      viernes: "Traslado del aeropuerto a Oviedo, alojamiento y cena en una sidrería de Gascona.",
      sabado: "Visita a la catedral de 10:00 a 11:30. Después, paseo por el Fontán, comida asturiana y tarde por el casco antiguo y el Campo de San Francisco.",
      domingo: "Desayuno y una última vuelta por el centro, dejando margen para llegar al aeropuerto.",
    },
    actividades: [
      {
        nombre: "Visita guiada por la catedral de Oviedo",
        precio: 10,
        duracion: "1 hora y media",
        dia: "sabado",
        horario: "10:00 a 11:30",
        detalle: "En español: interior de la catedral, claustro y Cámara Santa.",
        url: "https://www.civitatis.com/es/oviedo/visita-guiada-catedral-oviedo/",
        incluida: true,
      },
      {
        nombre: "Lagos de Covadonga, Cangas de Onís y Lastres",
        precio: 39,
        duracion: "12 horas, aproximadamente",
        dia: "sabado",
        horario: "Salida a las 08:00",
        detalle: "Alternativa a la catedral para dedicar el sábado a los paisajes de Asturias.",
        url: "https://www.civitatis.com/es/oviedo/excursion-covadonga/",
        incluida: false,
      },
    ],
    notas: [
      "El acceso a los lagos depende de las condiciones meteorológicas y de las restricciones del parque.",
    ],
    pregunta: "¿Tu sábado sería de catedral y fabada o de paisajes de Asturias?",
    hashtags: ["Findeando", "Oviedo", "Asturias", "EscapadasDesdeMadrid"],
    consultado: "2026-12-02",
  },
  {
    slug: "santander-marzo-2027",
    ciudad: "Santander",
    emoji: "🌊",
    pais: "España",
    iata: "SDR",
    foto: {
      url: "https://images.unsplash.com/photo-1622883446490-38c6741121f4",
      autor: "Patricia Beeck",
      pie: "El Centro Botín sobre la bahía",
    },
    precio_total: 139,
    gancho: "Paseos frente al Cantábrico, rabas para compartir y una visita al palacio que mira a la bahía.",
    fecha_ida: "2027-03-05",
    fecha_vuelta: "2027-03-07",
    ida: { origen: "Madrid", destino: "Santander", salida: "17:45", llegada: "18:55", aerolinea: "Volotea" },
    vuelta: { origen: "Santander", destino: "Madrid", salida: "20:15", llegada: "21:25", aerolinea: "Volotea" },
    precio_vuelos: 46,
    alojamiento: {
      nombre: "Hotel Picos de Europa",
      tipo: "hotel",
      habitacion: "Habitación individual",
      precio: null,
      precio_doble: 150,
      habitacion_doble: "Habitación doble superior",
      booking_path: "es/picos-de-europa-santander",
    },
    plan: {
      viernes: "Llegada, alojamiento y cena por el centro.",
      sabado: "Visita a la Magdalena de 10:00 a 12:00. Después, comida y paseo por El Sardinero.",
      domingo: "Centro Botín, jardines de Pereda y comida en Puertochico antes del traslado al aeropuerto.",
    },
    actividades: [
      {
        nombre: "Visita guiada por el Parque y el Palacio de la Magdalena",
        precio: 18,
        duracion: "2 horas",
        dia: "sabado",
        horario: "10:00 a 12:00",
        detalle: "En español: interior del palacio y paseo por la península.",
        url: "https://www.civitatis.com/es/santander/visita-guiada-palacio-magdalena/",
        incluida: true,
      },
      {
        nombre: "Altamira y Santillana del Mar",
        precio: 62,
        duracion: "4 horas y media",
        dia: "sabado",
        horario: "Salida a las 15:00",
        detalle: "Museo y neocueva de Altamira y paseo por la villa medieval, desde Santander con guía. Se puede añadir después de la Magdalena.",
        url: "https://www.civitatis.com/es/santander/excursion-altamira-santillana-del-mar/",
        incluida: false,
      },
    ],
    pregunta: "Guarda esta idea para tu próxima escapada al norte.",
    hashtags: ["Findeando", "Santander", "Cantabria", "EscapadasDesdeMadrid"],
    consultado: "2026-12-02",
  },
  {
    slug: "nantes-febrero-2027",
    ciudad: "Nantes",
    emoji: "🇫🇷",
    pais: "Francia",
    iata: "NTE",
    foto: {
      url: "https://images.unsplash.com/photo-1675255667597-4e6efcd93db1",
      autor: "Pascal Bernardon",
      pie: "Place Royale, con la aguja de Saint-Nicolas al fondo",
    },
    precio_total: 177.41,
    gancho: "Un castillo en pleno centro, galerías del siglo XIX y una cena de galettes.",
    fecha_ida: "2027-02-12",
    fecha_vuelta: "2027-02-14",
    ida: { origen: "Madrid", destino: "Nantes", salida: "12:10", llegada: "13:50", aerolinea: "Volotea" },
    vuelta: { origen: "Nantes", destino: "Madrid", salida: "18:30", llegada: "20:15", aerolinea: "Volotea" },
    precio_vuelos: 71,
    alojamiento: {
      nombre: "Odalys City Nantes Cité des Congrès",
      tipo: "alojamiento",
      habitacion: "Estudio privado",
      precio: 106.41,
      nota: "Tarifa no reembolsable",
      booking_path: "fr/odalys-city-nantes-cite-des-congres",
    },
    plan: {
      viernes: "Recorre el Passage Pommeraye y cena en una crêperie del barrio de Bouffay.",
      sabado: "Visita el Castillo de los Duques de Bretaña y dedica la tarde a pasear junto al Loira.",
      domingo: "Desayuna con calma y recorre el Jardin des Plantes antes de ir al aeropuerto.",
    },
    pregunta: "Guarda esta escapada para tu próximo fin de semana en Francia.",
    hashtags: ["Findeando", "Nantes", "EscapadasDesdeMadrid"],
    consultado: "2026-11-30",
  },


  {
    slug: "bergamo-abril-2027",
    ciudad: "Bérgamo",
    emoji: "🇮🇹",
    pais: "Italia",
    iata: "BGY",
    foto: {
      url: "https://images.unsplash.com/photo-1767733402830-1e002f6c3930",
      autor: "Isaac Maffeis",
      pie: "La Città Alta al atardecer",
    },
    precio_total: 202.4,
    gancho: "Subir en funicular, comer casoncelli y ver cómo se ilumina la Città Alta.",
    fecha_ida: "2027-04-02",
    fecha_vuelta: "2027-04-04",
    ida: { origen: "Madrid", destino: "Bérgamo", salida: "10:15", llegada: "12:30", aerolinea: "Ryanair" },
    vuelta: { origen: "Bérgamo", destino: "Madrid", salida: "18:20", llegada: "20:40", aerolinea: "Ryanair" },
    precio_vuelos: 58,
    alojamiento: {
      nombre: "Hotel Città dei Mille",
      tipo: "hotel",
      habitacion: "Habitación individual",
      precio: 144.4,
      booking_path: "it/citta-dei-mille",
    },
    plan: {
      viernes: "Primera vuelta por la ciudad baja y subida a la Città Alta para cenar.",
      sabado: "Piazza Vecchia, Santa Maria Maggiore y paseo junto a las murallas venecianas.",
      domingo: "Sube a San Vigilio si el tiempo acompaña y come antes de ir al aeropuerto.",
    },
    pregunta: "Envíale este plan a quien siempre se apunta a Italia.",
    hashtags: ["Findeando", "Bérgamo", "EscapadasAItalia"],
    consultado: "2026-11-30",
  },
  {
    slug: "lisboa-abril-2027",
    ciudad: "Lisboa",
    emoji: "🇵🇹",
    pais: "Portugal",
    iata: "LIS",
    foto: {
      url: "https://images.unsplash.com/photo-1616862890964-fd20e9dd106d",
      autor: "João Reguengos",
      pie: "Los tejados de Alfama, con el Tajo detrás",
    },
    precio_total: 178,
    gancho: "Cena el viernes en Lisboa, pasea por Alfama el sábado y despídete con un pastel de nata.",
    fecha_ida: "2027-04-16",
    fecha_vuelta: "2027-04-18",
    ida: { origen: "Madrid", destino: "Lisboa", salida: "16:20", llegada: "16:45", aerolinea: "TAP Air Portugal" },
    vuelta: { origen: "Lisboa", destino: "Madrid", salida: "14:40", llegada: "17:00", aerolinea: "TAP Air Portugal" },
    precio_vuelos: 60,
    alojamiento: {
      nombre: "Estrela de Arganil",
      tipo: "alojamiento",
      habitacion: "Habitación doble para uso individual",
      precio: 118,
      booking_path: "pt/estrela-de-arganil",
    },
    plan: {
      viernes: "Paseo por la Baixa y cena cerca de la Praça do Comércio.",
      sabado: "Belém por la mañana, con parada para probar sus pasteles. Por la tarde, Alfama y el mirador de Santa Luzia.",
      domingo: "Desayuno y una última vuelta por el centro antes del aeropuerto.",
    },
    pregunta: "¿Pastel de nata para desayunar o para merendar?",
    hashtags: ["Findeando", "Lisboa", "EscapadasDesdeMadrid"],
    consultado: "2026-11-30",
  },
  {
    slug: "valencia-abril-2027",
    ciudad: "Valencia",
    emoji: "🍊",
    pais: "España",
    iata: "VLC",
    foto: {
      url: "https://images.unsplash.com/photo-1725208179317-c5e56702816a",
      autor: "Tom Podmore",
      pie: "La fuente de la plaza del Ayuntamiento",
    },
    precio_total: 248.8,
    gancho:
      "Llegas el viernes por la mañana y vuelves el domingo por la noche. Tiempo para el casco antiguo, una paella y un paseo junto al Mediterráneo.",
    fecha_ida: "2027-04-23",
    fecha_vuelta: "2027-04-25",
    ida: { origen: "Madrid", destino: "Valencia", salida: "07:00", llegada: "08:05", aerolinea: "Air Europa" },
    vuelta: { origen: "Valencia", destino: "Madrid", salida: "20:45", llegada: "21:55", aerolinea: "Air Europa" },
    precio_vuelos: 78,
    alojamiento: {
      nombre: "ibis budget Valencia Centro Puerto",
      tipo: "hotel",
      habitacion: "Habitación individual",
      precio: 170.8,
      booking_path: "es/ibis-budget-valencia-centro-puerto",
    },
    plan: {
      viernes: "Recorre el centro histórico, el Mercado Central y el barrio del Carmen.",
      sabado: "Pasea por el Jardín del Turia hasta la Ciudad de las Artes y las Ciencias. Elige una visita al Oceanogràfic o al Museo de las Ciencias.",
      domingo: "Marina, paseo por la playa y un arroz para comer antes de volver.",
    },
    pregunta: "Guarda este plan para una escapada de primavera.",
    hashtags: ["Findeando", "Valencia", "EscapadasDesdeMadrid"],
    consultado: "2026-11-30",
  },
  {
    slug: "oporto-mayo-2027",
    ciudad: "Oporto",
    emoji: "🇵🇹",
    pais: "Portugal",
    iata: "OPO",
    foto: {
      url: "https://images.unsplash.com/photo-1591040973846-61888c2de010",
      autor: "Ekin-Fidel Tanriverdi",
      pie: "Las casas de colores de la Ribeira",
    },
    precio_total: 172.83,
    gancho: "Un viernes que empieza en Portugal y un domingo para despedirte del Duero al atardecer.",
    fecha_ida: "2027-05-14",
    fecha_vuelta: "2027-05-16",
    ida: { origen: "Madrid", destino: "Oporto", salida: "06:30", llegada: "06:45", aerolinea: "Air Europa" },
    vuelta: { origen: "Oporto", destino: "Madrid", salida: "20:10", llegada: "22:20", aerolinea: "Air Europa" },
    precio_vuelos: 80,
    alojamiento: {
      nombre: "Sonetos Guest House",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado para uso individual",
      precio: 92.83,
      booking_path: "pt/sonetos-guest-house-porto1",
    },
    plan: {
      viernes: "Desayuna en Oporto, recorre São Bento y baja hasta la Ribeira.",
      sabado: "Cruza el puente Dom Luís I hasta Gaia, visita una bodega y contempla el atardecer desde el Jardim do Morro.",
      domingo: "Pasea por los jardines del Palácio de Cristal y come con calma antes del vuelo.",
    },
    pregunta: "¿Con quién brindarías frente al Duero?",
    hashtags: ["Findeando", "Oporto", "EscapadasDesdeMadrid"],
    consultado: "2026-11-30",
  },
];
