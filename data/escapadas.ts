import type { Escapada } from "@/lib/types";

// Contenido inicial. Se usa cuando Supabase no está configurado
// y también lo carga `npm run seed` en la tabla `escapadas`.
export const escapadasSeed: Escapada[] = [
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

  // Vuelos consultados en Booking.com: https://flights.booking.com/flights/MAD.AIRPORT-MAD.AIRPORT/?type=ROUNDTRIP&adults=2&cabinClass=ECONOMY&from=MAD.AIRPORT&to=TNG.AIRPORT&depart=2027-01-22&return=2027-01-24&sort=CHEAPEST&salesChannel=&aid=2438770&stops=0&travelPurpose=leisure&label=mcp_rid-7bcf0f0ccf9cfa36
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
    precio_vuelos: 47,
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
    consultado: "2026-12-08"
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
