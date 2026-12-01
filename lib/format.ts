const euro = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function precio(n: number) {
  // 137 → "137 €", 177.41 → "177,41 €", 179.8 → "179,80 €"
  const tieneDecimales = Math.round(n * 100) % 100 !== 0;
  return tieneDecimales
    ? new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", minimumFractionDigits: 2 }).format(n)
    : euro.format(n);
}

function fecha(iso: string) {
  // Mediodía UTC para que la zona horaria no cambie el día.
  return new Date(`${iso}T12:00:00Z`);
}

const mes = new Intl.DateTimeFormat("es-ES", { month: "long", timeZone: "UTC" });
const diaMes = new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "long", timeZone: "UTC" });

export function rangoFechas(ida: string, vuelta: string) {
  const a = fecha(ida);
  const b = fecha(vuelta);
  const anio = b.getUTCFullYear();
  if (a.getUTCMonth() === b.getUTCMonth()) {
    return `${a.getUTCDate()}–${b.getUTCDate()} de ${mes.format(b)} de ${anio}`;
  }
  return `${diaMes.format(a)} – ${diaMes.format(b)} de ${anio}`;
}

export function fechaCorta(iso: string) {
  const d = fecha(iso);
  return `${d.getUTCDate()} ${mes.format(d).slice(0, 3)}`;
}

export function fechaLarga(iso: string) {
  return new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    fecha(iso),
  );
}

export function yaPaso(vuelta: string, hoy = new Date()) {
  return fecha(vuelta).getTime() < hoy.getTime();
}

export function fraseFinde(ida: string, vuelta: string) {
  const a = fecha(ida);
  const b = fecha(vuelta);
  const anio = b.getUTCFullYear();
  if (a.getUTCMonth() === b.getUTCMonth()) {
    return `Del viernes ${a.getUTCDate()} al domingo ${b.getUTCDate()} de ${mes.format(b)} de ${anio}`;
  }
  return `Del viernes ${diaMes.format(a)} al domingo ${diaMes.format(b)} de ${anio}`;
}

const mesAnio = new Intl.DateTimeFormat("es-ES", { month: "long", year: "numeric", timeZone: "UTC" });

export function mesDe(iso: string) {
  const t = mesAnio.format(fecha(iso)).replace(" de ", " ");
  return t[0].toUpperCase() + t.slice(1);
}

export function diaSemana(iso: string) {
  return new Intl.DateTimeFormat("es-ES", { weekday: "long", day: "numeric", timeZone: "UTC" }).format(fecha(iso));
}

import type { Escapada } from "./types";

// Precio por persona viajando dos en habitación doble, o null si no hay dato.
export function precioPareja(e: Escapada) {
  if (!e.alojamiento.precio_doble) return null;
  return Math.round((e.precio_vuelos + e.alojamiento.precio_doble / 2) * 100) / 100;
}
