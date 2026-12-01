import type { Foto } from "./types";

// Unsplash permite pedir la foto al tamaño justo con parámetros en la URL.
export function urlFoto(f: Foto, ancho: number, alto?: number) {
  const p = new URLSearchParams({ w: String(ancho), q: "75", auto: "format", fit: "crop" });
  if (alto) p.set("h", String(alto));
  return `${f.url}?${p}`;
}
