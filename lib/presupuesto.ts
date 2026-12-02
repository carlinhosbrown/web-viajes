import type { Escapada } from "./types";

const r2 = (n: number) => Math.round(n * 100) / 100;

export function actividadesIncluidas(e: Escapada) {
  return (e.actividades ?? []).filter((a) => a.incluida);
}

function sumaActividades(e: Escapada) {
  return actividadesIncluidas(e).reduce((t, a) => t + a.precio, 0);
}

// Por persona viajando dos y compartiendo habitación. null si no hay precio de habitación doble.
export function precioPareja(e: Escapada) {
  if (!e.alojamiento.precio_doble) return null;
  return r2(e.precio_vuelos + e.alojamiento.precio_doble / 2 + sumaActividades(e));
}

// Viajando solo. null si no se ha consultado la habitación individual.
export function precioSolo(e: Escapada) {
  if (e.alojamiento.precio == null) return null;
  return r2(e.precio_vuelos + e.alojamiento.precio + sumaActividades(e));
}

// Lo que se anuncia en titulares: en pareja si hay dato, si no, viajando solo.
export function precioTitular(e: Escapada) {
  const pareja = precioPareja(e);
  if (pareja != null) return { importe: pareja, enPareja: true };
  return { importe: precioSolo(e) ?? e.precio_total ?? 0, enPareja: false };
}

export function totalParaDos(e: Escapada) {
  const p = precioPareja(e);
  return p == null ? null : r2(p * 2);
}

export function sumaActividadesSolo(e: Escapada) {
  return r2(sumaActividades(e));
}
