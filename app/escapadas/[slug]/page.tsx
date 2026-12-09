import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Tarjeta } from "@/components/Tarjeta";
import { escapadaPorSlug, proximasEscapadas, todasLasEscapadas } from "@/lib/escapadas";
import { diaSemana, fechaLarga, fraseFinde, precio, rangoFechas, yaPaso } from "@/lib/format";
import { urlFoto } from "@/lib/foto";
import {
  enlaceActividad,
  enlaceActividades,
  enlaceAlojamiento,
  enlaceItinerario,
  enlaceVuelos,
  tieneEnlaceAlojamiento,
} from "@/lib/links";
import {
  actividadesIncluidas,
  precioPareja,
  precioSolo,
  precioTitular,
  sumaActividadesSolo,
  totalParaDos,
} from "@/lib/presupuesto";
import type { Actividad, Escapada, Vuelo } from "@/lib/types";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await todasLasEscapadas()).map((e) => ({ slug: e.slug }));
}

function titular(e: Escapada) {
  const t = precioTitular(e);
  return t.enPareja
    ? `Un fin de semana en ${e.ciudad} por ${precio(t.importe)} por persona`
    : `Un fin de semana en ${e.ciudad} por ${precio(t.importe)}`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const e = await escapadaPorSlug(slug);
  if (!e) return {};
  const t = precioTitular(e);
  const titulo = t.enPareja
    ? `Escapada en pareja a ${e.ciudad} desde Madrid por ${precio(t.importe)} por persona`
    : `Escapada a ${e.ciudad} desde Madrid por ${precio(t.importe)}`;
  return {
    title: titulo,
    description: `${e.gancho} Vuelos, ${e.alojamiento.tipo}${e.actividades?.length ? " y excursiones" : ""}, ${rangoFechas(e.fecha_ida, e.fecha_vuelta)}.`,
    alternates: { canonical: `/escapadas/${e.slug}` },
    openGraph: {
      title: titulo,
      description: e.gancho,
      images: e.foto ? [{ url: urlFoto(e.foto, 1200, 630), width: 1200, height: 630 }] : undefined,
    },
  };
}

function LineaVuelo({ tipo, v }: { tipo: string; v: Vuelo }) {
  return (
    <span className="vuelo">
      {tipo}: <b>{v.salida}</b> en {v.origen}, llegada <b>{v.llegada}</b> a {v.destino}. Con {v.aerolinea}.
    </span>
  );
}

function capitalizar(t: string) {
  return t[0].toUpperCase() + t.slice(1);
}

function aerolineas(e: Escapada) {
  return e.ida.aerolinea === e.vuelta.aerolinea ? e.ida.aerolinea : `${e.ida.aerolinea} y ${e.vuelta.aerolinea}`;
}

function FichaActividad({ a, diaTexto }: { a: Actividad; diaTexto: string }) {
  return (
    <div className="actividad">
      <h3>{a.nombre}</h3>
      <p className="actividad__datos">
        <b>{precio(a.precio)}</b> por adulto · {a.duracion} · {diaTexto}
        {a.horario ? `, ${a.horario}` : ""}
      </p>
      {a.detalle && <p>{a.detalle}</p>}
      <a href={enlaceActividad(a)} rel="sponsored noopener" target="_blank">
        Ver la excursión
      </a>
    </div>
  );
}

export default async function PaginaEscapada({ params }: Props) {
  const { slug } = await params;
  const e = await escapadaPorSlug(slug);
  if (!e) notFound();

  const pasada = yaPaso(e.fecha_vuelta);
  const aloj = e.alojamiento;
  const palabraAloj = aloj.tipo === "hotel" ? "hotel" : "alojamiento";
  const pareja = precioPareja(e);
  const solo = precioSolo(e);
  const incluidas = actividadesIncluidas(e);
  const opcionales = (e.actividades ?? []).filter((a) => !a.incluida);

  const sabado = new Date(`${e.fecha_ida}T12:00:00Z`);
  sabado.setUTCDate(sabado.getUTCDate() + 1);
  const dias = {
    viernes: capitalizar(diaSemana(e.fecha_ida)),
    sabado: capitalizar(diaSemana(sabado.toISOString().slice(0, 10))),
    domingo: capitalizar(diaSemana(e.fecha_vuelta)),
  };
  const otras = (await proximasEscapadas()).filter((o) => o.slug !== e.slug).slice(0, 3);

  return (
    <>
      <div className="contenedor">
        <p className="migas">
          <Link href="/#escapadas">Escapadas</Link> / {e.ciudad}
        </p>

        <header className="ficha-titulo">
          <h1>{titular(e)}</h1>
          <p>
            {e.gancho} {fraseFinde(e.fecha_ida, e.fecha_vuelta)}.
          </p>
          {pasada && (
            <p className="aviso-pasada">
              Esta escapada ya pasó y los precios ya no valen. Mira las{" "}
              <Link href="/#escapadas">próximas escapadas</Link>.
            </p>
          )}
        </header>

        {e.foto && (
          <figure className="foto-grande">
            <img src={urlFoto(e.foto, 1600, 686)} alt={`${e.foto.pie}, en ${e.ciudad}`} width={1600} height={686} />
            <figcaption>
              {e.foto.pie}. Foto de {e.foto.autor} en Unsplash.
            </figcaption>
          </figure>
        )}

        <div className="ficha">
          <div className="texto">
            <h2>El plan</h2>
            <div className="dia">
              <h3>{dias.viernes}</h3>
              <p>{e.plan.viernes}</p>
              <LineaVuelo tipo="Ida" v={e.ida} />
            </div>
            <div className="dia">
              <h3>{dias.sabado}</h3>
              <p>{e.plan.sabado}</p>
            </div>
            <div className="dia">
              <h3>{dias.domingo}</h3>
              <p>{e.plan.domingo}</p>
              <LineaVuelo tipo="Vuelta" v={e.vuelta} />
            </div>

            {incluidas.length > 0 && (
              <>
                <h2>Las excursiones</h2>
                {incluidas.map((a) => (
                  <FichaActividad key={a.url} a={a} diaTexto={dias[a.dia]} />
                ))}
              </>
            )}

            {opcionales.length > 0 && (
              <>
                <h2>{incluidas.length > 0 ? "Si te apetece otra cosa" : "Excursiones"}</h2>
                <p className="secundario">No están en el presupuesto.</p>
                {opcionales.map((a) => (
                  <FichaActividad key={a.url} a={a} diaTexto={dias[a.dia]} />
                ))}
              </>
            )}

            <h2>Dónde dormir</h2>
            <p>
              En el {aloj.tipo === "hotel" ? "" : "alojamiento "}
              <strong>{aloj.nombre}</strong>.
              {aloj.precio_doble != null &&
                ` Para dos, ${(aloj.habitacion_doble ?? "habitación doble").toLowerCase()} por ${precio(aloj.precio_doble)} las dos noches.`}
              {aloj.precio != null
                ? ` Si vas solo, ${aloj.habitacion.toLowerCase()} por ${precio(aloj.precio)}.`
                : " La tarifa individual está por confirmar."}
              {aloj.nota ? ` Ojo: ${aloj.nota.toLowerCase()}.` : ""}
            </p>

            {e.notas && e.notas.length > 0 && (
              <>
                <h2>Antes de reservar</h2>
                <ul className="notas">
                  {e.notas.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <aside className="caja" aria-labelledby="titulo-cuenta">
            <h2 id="titulo-cuenta">Lo que cuesta</h2>

            {pareja != null && aloj.precio_doble != null && (
              <>
                <h3>Para dos</h3>
                <table className="cuenta">
                  <tbody>
                    <tr>
                      <td>
                        Vuelos de ida y vuelta
                        <small>2 × {precio(e.precio_vuelos)}</small>
                      </td>
                      <td>{precio(e.precio_vuelos * 2)}</td>
                    </tr>
                    <tr>
                      <td>
                        {capitalizar(palabraAloj)}, dos noches
                        <small>{aloj.habitacion_doble ?? "Habitación doble"}</small>
                      </td>
                      <td>{precio(aloj.precio_doble)}</td>
                    </tr>
                    {incluidas.map((a) => (
                      <tr key={a.url}>
                        <td>
                          {a.nombre}
                          <small>2 × {precio(a.precio)}</small>
                        </td>
                        <td>{precio(a.precio * 2)}</td>
                      </tr>
                    ))}
                    <tr>
                      <td>Total para los dos</td>
                      <td>{precio(totalParaDos(e)!)}</td>
                    </tr>
                    <tr className="total">
                      <td>Por persona</td>
                      <td>
                        <span className="precio">{precio(pareja)}</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </>
            )}

            {pareja != null && <h3>Si vas solo</h3>}
            {solo != null ? (
              <table className="cuenta">
                <tbody>
                  <tr>
                    <td>
                      Vuelos de ida y vuelta
                      <small>{aerolineas(e)}</small>
                    </td>
                    <td>{precio(e.precio_vuelos)}</td>
                  </tr>
                  <tr>
                    <td>
                      {capitalizar(palabraAloj)}, dos noches
                      <small>{aloj.habitacion}</small>
                    </td>
                    <td>{precio(aloj.precio!)}</td>
                  </tr>
                  {incluidas.map((a) => (
                    <tr key={a.url}>
                      <td>{a.nombre}</td>
                      <td>{precio(a.precio)}</td>
                    </tr>
                  ))}
                  <tr className="total">
                    <td>Total</td>
                    <td>
                      <span className={pareja != null ? undefined : "precio"}>{precio(solo)}</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            ) : (
              <p className="solo">
                Vuelo de ida y vuelta: {precio(e.precio_vuelos)}.
                {incluidas.length > 0 && ` Excursiones: ${precio(sumaActividadesSolo(e))}.`} La habitación individual
                está por confirmar.
              </p>
            )}

            <p className="nota">
              Precios que vi el {fechaLarga(e.consultado)}. Pueden haber cambiado. Cada cosa se reserva por separado. No
              incluye comidas, traslados al aeropuerto ni equipaje extra.
            </p>
            {!pasada && (
              <div className="acciones">
                {pareja != null ? (
                  <>
                    <a className="boton" href={enlaceVuelos(e, 2)} rel="sponsored noopener" target="_blank">
                      {enlaceItinerario(e, 2) ? "Ver el itinerario de vuelo para dos" : "Buscar vuelos para estas fechas"}
                    </a>
                    <a className="boton" href={enlaceAlojamiento(e, 2)} rel="sponsored noopener" target="_blank">
                      {tieneEnlaceAlojamiento(e, 2) ? `Ver ${aloj.nombre} para dos` : "Buscar alojamiento para dos"}
                    </a>
                    <p className="acciones__solo">
                      Si vas solo:{" "}
                      <a href={enlaceVuelos(e)} rel="sponsored noopener" target="_blank">
                        buscar vuelos
                      </a>{" "}
                      ·{" "}
                      <a href={enlaceAlojamiento(e)} rel="sponsored noopener" target="_blank">
                        {tieneEnlaceAlojamiento(e) ? `ver ${aloj.nombre}` : "buscar alojamiento"}
                      </a>
                    </p>
                  </>
                ) : (
                  <>
                    <a className="boton" href={enlaceVuelos(e)} rel="sponsored noopener" target="_blank">
                      Buscar vuelos para estas fechas
                    </a>
                    <a className="boton" href={enlaceAlojamiento(e)} rel="sponsored noopener" target="_blank">
                      {tieneEnlaceAlojamiento(e) ? `Ver ${aloj.nombre}` : "Buscar alojamiento para estas fechas"}
                    </a>
                  </>
                )}
                {(e.actividades?.length ?? 0) === 0 && (
                  <a className="boton boton--claro" href={enlaceActividades(e)} rel="sponsored noopener" target="_blank">
                    Qué hacer en {e.ciudad}
                  </a>
                )}
              </div>
            )}
            <p className="afiliado">
              Los enlaces son de afiliado: si reservas, nos llevamos una comisión y tú pagas lo mismo.
            </p>
          </aside>
        </div>
      </div>

      {otras.length > 0 && (
        <section className="otras contenedor">
          <h2>Otras escapadas</h2>
          <ul className="rejilla">
            {otras.map((o) => (
              <li key={o.slug}>
                <Tarjeta e={o} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
