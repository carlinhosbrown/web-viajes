import type { Actividad, Escapada } from "./types";

// Tu ID de afiliado de Booking (el "aid" que te da Booking, Awin o Travelpayouts).
// Mientras esté vacío, los enlaces funcionan pero no generan comisión.
const BOOKING_AID = process.env.NEXT_PUBLIC_BOOKING_AID ?? "";
const BOOKING_LABEL = process.env.NEXT_PUBLIC_BOOKING_LABEL ?? "findeando";

function withAffiliate(params: URLSearchParams, slug: string) {
  if (BOOKING_AID) {
    params.set("aid", BOOKING_AID);
    params.set("label", `${BOOKING_LABEL}-${slug}`);
  }
  return params;
}

export function enlaceVuelos(e: Escapada, adultos = 1) {
  const params = new URLSearchParams({
    type: "ROUNDTRIP",
    adults: String(adultos),
    cabinClass: "ECONOMY",
    from: "MAD.AIRPORT",
    to: `${e.iata}.AIRPORT`,
    depart: e.fecha_ida,
    return: e.fecha_vuelta,
    sort: "CHEAPEST",
    stops: "0",
    travelPurpose: "leisure",
  });
  withAffiliate(params, e.slug);
  return `https://flights.booking.com/flights/MAD.AIRPORT-${e.iata}.AIRPORT/?${params}`;
}

export function enlaceAlojamiento(e: Escapada, adultos = 1) {
  const params = new URLSearchParams({
    checkin: e.fecha_ida,
    checkout: e.fecha_vuelta,
    no_rooms: "1",
    group_adults: String(adultos),
    selected_currency: "EUR",
  });
  withAffiliate(params, e.slug);

  if (e.alojamiento.booking_path) {
    return `https://www.booking.com/hotel/${e.alojamiento.booking_path}.html?${params}`;
  }
  // Sin ficha concreta: búsqueda por nombre del hotel y ciudad.
  params.set("ss", `${e.alojamiento.nombre} ${e.ciudad}`);
  return `https://www.booking.com/searchresults.html?${params}`;
}

// Actividades: Civitatis permite enlazar a la ciudad con tu ID de afiliado.
const CIVITATIS_AID = process.env.NEXT_PUBLIC_CIVITATIS_AID ?? "";

export function enlaceActividades(e: Escapada) {
  const ciudad = e.ciudad
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\s+/g, "-");
  const base = `https://www.civitatis.com/es/${ciudad}/`;
  return CIVITATIS_AID ? `${base}?aid=${CIVITATIS_AID}` : base;
}

// Ficha concreta de una actividad (Civitatis u otra), con el ID de afiliado si es de Civitatis.
export function enlaceActividad(a: Actividad) {
  if (!CIVITATIS_AID || !a.url.includes("civitatis.com")) return a.url;
  const u = new URL(a.url);
  u.searchParams.set("aid", CIVITATIS_AID);
  return u.toString();
}
