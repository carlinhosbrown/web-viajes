import Link from "next/link";
import { fechaCorta, precio } from "@/lib/format";
import { urlFoto } from "@/lib/foto";
import { precioTitular } from "@/lib/presupuesto";
import type { Escapada } from "@/lib/types";

export function Tarjeta({ e }: { e: Escapada }) {
  const t = precioTitular(e);
  const aloj = e.alojamiento.tipo === "hotel" ? "hotel" : "alojamiento";
  const conExcursiones = e.actividades?.some((a) => a.incluida);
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
      <span className="precio">{precio(t.importe)}</span>
      <span className="tarjeta__incluye">{t.enPareja ? "por persona en pareja" : `vuelo y ${aloj}`}</span>
      {t.enPareja && (
        <span className="tarjeta__pareja">
          Vuelo, {aloj}
          {conExcursiones ? " y excursiones" : ""}
        </span>
      )}
    </Link>
  );
}
