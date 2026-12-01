import Link from "next/link";
import { Tarjeta } from "@/components/Tarjeta";
import { proximasEscapadas } from "@/lib/escapadas";
import { fraseFinde, mesDe, precio, precioPareja } from "@/lib/format";
import { urlFoto } from "@/lib/foto";
import type { Escapada } from "@/lib/types";

function porMes(lista: Escapada[]) {
  const grupos = new Map<string, Escapada[]>();
  for (const e of lista) {
    const mes = mesDe(e.fecha_ida);
    grupos.set(mes, [...(grupos.get(mes) ?? []), e]);
  }
  return [...grupos.entries()];
}

export default async function Inicio() {
  const [proxima, ...resto] = await proximasEscapadas();

  return (
    <div className="contenedor">
      <section className="intro">
        <div>
          <h1>Escapadas de fin de semana desde Madrid</h1>
          <p>
            Cada semana miro vuelos y hoteles para salir el viernes y volver el domingo sin gastar mucho. Cuando
            encuentro uno que merece la pena, lo publico aquí con el precio que vi y el plan que haría yo.
          </p>
          <p>Tú reservas directamente en la aerolínea y el hotel. Yo solo te ahorro la búsqueda.</p>
          <p className="firma">Carlos</p>
        </div>

        {proxima && (
          <Link href={`/escapadas/${proxima.slug}`} className="destacada">
            {proxima.foto && (
              <img
                src={urlFoto(proxima.foto, 1200, 900)}
                alt={`${proxima.foto.pie}, en ${proxima.ciudad}`}
                width={1200}
                height={900}
              />
            )}
            <div className="destacada__texto">
              <div>
                <small>La próxima. {fraseFinde(proxima.fecha_ida, proxima.fecha_vuelta)}</small>
                <h2>{proxima.ciudad}</h2>
              </div>
              {precioPareja(proxima) ? (
                <span className="destacada__precio">
                  <span className="precio">{precio(precioPareja(proxima)!)}</span>
                  <small>por persona en pareja</small>
                </span>
              ) : (
                <span className="precio">{precio(proxima.precio_total)}</span>
              )}
            </div>
          </Link>
        )}
      </section>

      <div id="escapadas">
        {!proxima && (
          <p className="vacio">
            Ahora mismo no hay escapadas publicadas. Las nuevas salen primero en{" "}
            <a href="https://www.instagram.com/findeando.es/">Instagram</a>.
          </p>
        )}
        {porMes(resto).map(([mes, lista]) => (
          <section key={mes} className="mes" aria-label={mes}>
            <h2>{mes}</h2>
            <ul className="rejilla">
              {lista.map((e) => (
                <li key={e.slug}>
                  <Tarjeta e={e} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
