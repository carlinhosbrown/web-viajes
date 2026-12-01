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
  precio: number; // por las dos noches, para una persona
  // Precio de la habitación doble (dos noches). Si existe, se muestra también el precio en pareja.
  precio_doble?: number;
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

export type Escapada = {
  slug: string;
  ciudad: string;
  emoji: string;
  pais: string;
  iata: string; // aeropuerto de destino
  foto: Foto | null;
  precio_total: number;
  gancho: string; // frase corta de la oferta
  fecha_ida: string; // ISO "2027-02-05"
  fecha_vuelta: string;
  ida: Vuelo;
  vuelta: Vuelo;
  precio_vuelos: number;
  alojamiento: Alojamiento;
  plan: { viernes: string; sabado: string; domingo: string };
  pregunta: string; // cierre del post para redes
  hashtags: string[];
  consultado: string; // ISO de la fecha en que se miró el precio
};
