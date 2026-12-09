export type Vuelo = {
  origen: string; // texto mostrado, p. ej. "Madrid"
  destino: string;
  salida: string; // "09:55" hora local
  llegada: string;
  aerolinea: string;
};

export type Alojamiento = {
  nombre: string;
  tipo: "hotel" | "alojamiento";
  habitacion: string;
  // Habitación individual, dos noches. null si no se ha consultado.
  precio: number | null;
  // Habitación para dos, dos noches. Si existe, se muestra el precio en pareja.
  precio_doble?: number;
  // Descripción de la habitación para dos, si es distinta (p. ej. "Habitación doble superior").
  habitacion_doble?: string;
  nota?: string; // p. ej. "tarifa no reembolsable"
  // Ruta de la ficha en Booking: "es/picos-de-europa-santander".
  // Si es null, se enlaza a una búsqueda por nombre.
  booking_path: string | null;
};

export type Foto = {
  url: string; // URL de images.unsplash.com sin parámetros
  autor: string;
  pie: string; // qué se ve en la foto
};

export type Actividad = {
  nombre: string;
  precio: number; // por adulto
  duracion: string; // "6 horas", "1 hora y media"
  dia: "viernes" | "sabado" | "domingo";
  horario?: string; // "14:00–20:00 aprox."
  detalle?: string; // recogida, idioma, qué incluye
  url: string; // ficha en Civitatis u otra plataforma
  // true: entra en el presupuesto. false: se propone como alternativa o extra.
  incluida: boolean;
};

export type Escapada = {
  slug: string;
  ciudad: string;
  emoji: string;
  pais: string;
  iata: string; // aeropuerto de destino
  foto: Foto | null;
  // Precio por persona que se anunció. La web calcula los totales a partir del resto de datos.
  precio_total?: number | null;
  gancho: string; // frase corta de la oferta
  fecha_ida: string; // ISO "2027-02-05"
  fecha_vuelta: string;
  ida: Vuelo;
  vuelta: Vuelo;
  precio_vuelos: number;
  // Enlaces públicos comprobados para la oferta de dos adultos; no búsquedas genéricas.
  enlace_vuelos?: string;
  enlace_alojamiento?: string;
  alojamiento: Alojamiento;
  plan: { viernes: string; sabado: string; domingo: string };
  actividades?: Actividad[];
  notas?: string[]; // avisos: recogidas, meteorología, condiciones
  pregunta: string; // cierre del post para redes
  hashtags: string[];
  consultado: string; // ISO de la fecha en que se miró el precio
};
