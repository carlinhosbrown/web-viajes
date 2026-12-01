import Link from "next/link";
import { fechaCorta, precio, precioPareja } from "@/lib/format";
import { urlFoto } from "@/lib/foto";
import type { Escapada } from "@/lib/types";

export function Tarjeta({ e }: { e: Escapada }) {
  const pareja = precioPareja(e);
  return (
    <Link href={`/escapadas/${e.slug}`} className="tarjeta">
      {e.foto && (
        <img
          src={urlFoto(e.foto, 640, 427)}
          alt={`${e.foto.pie}, en ${e.ciudad}`}
          width={640}
          height={427}
          loading="lazy"
        />
      )}
      <span className="tarjeta__fecha">
        {fechaCorta(e.fecha_ida)} al {fechaCorta(e.fecha_vuelta)}, {e.pais}
      </span>
      <h3>{e.ciudad}</h3>
      <p>{e.gancho}</p>
      <span className="precio">{precio(e.precio_total)}</span>
      <span className="tarjeta__incluye">
        vuelo y {e.alojamiento.tipo === "hotel" ? "hotel" : "alojamiento"}
      </span>
      {pareja && <span className="tarjeta__pareja">o {precio(pareja)} por persona en pareja</span>}
    </Link>
  );
}
