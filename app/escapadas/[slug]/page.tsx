import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Tarjeta } from "@/components/Tarjeta";
import { escapadaPorSlug, proximasEscapadas, todasLasEscapadas } from "@/lib/escapadas";
import { diaSemana, fechaLarga, fraseFinde, precio, precioPareja, rangoFechas, yaPaso } from "@/lib/format";
import { urlFoto } from "@/lib/foto";
import { enlaceActividades, enlaceAlojamiento, enlaceVuelos } from "@/lib/links";
import type { Vuelo } from "@/lib/types";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await todasLasEscapadas()).map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const e = await escapadaPorSlug(slug);
  if (!e) return {};
  const pareja = precioPareja(e);
  const titulo = pareja
    ? `Escapada en pareja a ${e.ciudad} desde Madrid por ${precio(pareja)} por persona`
    : `Escapada a ${e.ciudad} desde Madrid por ${precio(e.precio_total)}`;
  return {
    title: titulo,
    description: `${e.gancho} Vuelos y ${e.alojamiento.tipo}, ${rangoFechas(e.fecha_ida, e.fecha_vuelta)}.`,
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

export default async function PaginaEscapada({ params }: Props) {
  const { slug } = await params;
  const e = await escapadaPorSlug(slug);
  if (!e) notFound();

  const pasada = yaPaso(e.fecha_vuelta);
  const aloj = e.alojamiento;
  const palabraAloj = aloj.tipo === "hotel" ? "hotel" : "alojamiento";
  const pareja = precioPareja(e);
  const sabado = new Date(`${e.fecha_ida}T12:00:00Z`);
  sabado.setUTCDate(sabado.getUTCDate() + 1);
  const otras = (await proximasEscapadas()).filter((o) => o.slug !== e.slug).slice(0, 3);

  return (
    <>
      <div className="contenedor">
        <p className="migas">
          <Link href="/#escapadas">Escapadas</Link> / {e.ciudad}
        </p>

        <header className="ficha-titulo">
          <h1>
            {pareja
              ? `Un fin de semana en ${e.ciudad} por ${precio(pareja)} por persona`
              : `Un fin de semana en ${e.ciudad} por ${precio(e.precio_total)}`}
          </h1>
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
            <img
              src={urlFoto(e.foto, 1600, 686)}
              alt={`${e.foto.pie}, en ${e.ciudad}`}
              width={1600}
              height={686}
            />
            <figcaption>
              {e.foto.pie}. Foto de {e.foto.autor} en Unsplash.
            </figcaption>
          </figure>
        )}

        <div className="ficha">
          <div className="texto">
            <h2>El plan</h2>
            <div className="dia">
              <h3>{capitalizar(diaSemana(e.fecha_ida))}</h3>
              <p>{e.plan.viernes}</p>
              <LineaVuelo tipo="Ida" v={e.ida} />
            </div>
            <div className="dia">
              <h3>{capitalizar(diaSemana(sabado.toISOString().slice(0, 10)))}</h3>
              <p>{e.plan.sabado}</p>
            </div>
            <div className="dia">
              <h3>{capitalizar(diaSemana(e.fecha_vuelta))}</h3>
              <p>{e.plan.domingo}</p>
              <LineaVuelo tipo="Vuelta" v={e.vuelta} />
            </div>

            <h2>Dónde dormir</h2>
            <p>
              En el {aloj.tipo === "hotel" ? "" : "alojamiento "}
              <strong>{aloj.nombre}</strong>: {aloj.habitacion.toLowerCase()} por {precio(aloj.precio)} las dos
              noches{aloj.precio_doble ? `, o ${precio(aloj.precio_doble)} la doble` : ""}.{aloj.nota ? ` Ojo: ${aloj.nota.toLowerCase()}.` : ""}
            </p>
          </div>

          <aside className="caja" aria-labelledby="titulo-cuenta">
            <h2 id="titulo-cuenta">Lo que cuesta</h2>
            {pareja && aloj.precio_doble && (
              <>
                <h3>En pareja</h3>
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
                        {capitalizar(palabraAloj)}, habitación doble
                        <small>Dos noches</small>
                      </td>
                      <td>{precio(aloj.precio_doble)}</td>
                    </tr>
                    <tr className="total">
                      <td>Por persona</td>
                      <td>
                        <span className="precio">{precio(pareja)}</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h3>Si vas solo</h3>
              </>
            )}
            <table className="cuenta">
              <tbody>
                <tr>
                  <td>
                    Vuelos de ida y vuelta
                    <small>{e.ida.aerolinea === e.vuelta.aerolinea ? e.ida.aerolinea : `${e.ida.aerolinea} y ${e.vuelta.aerolinea}`}</small>
                  </td>
                  <td>{precio(e.precio_vuelos)}</td>
                </tr>
                <tr>
                  <td>
                    {capitalizar(palabraAloj)}, dos noches
                    <small>{aloj.habitacion}</small>
                  </td>
                  <td>{precio(aloj.precio)}</td>
                </tr>
                <tr className="total">
                  <td>Total</td>
                  <td>
                    <span className={pareja ? undefined : "precio"}>{precio(e.precio_total)}</span>
                  </td>
                </tr>
              </tbody>
            </table>
            <p className="nota">
              Precio que vi el {fechaLarga(e.consultado)}. Puede haber cambiado. No incluye comidas, actividades ni
              traslados.
            </p>
            {!pasada && (
              <div className="acciones">
                <a className="boton" href={enlaceVuelos(e)} rel="sponsored noopener" target="_blank">
                  Buscar estos vuelos
                </a>
                <a className="boton" href={enlaceAlojamiento(e)} rel="sponsored noopener" target="_blank">
                  Ver el {palabraAloj}
                </a>
                <a className="boton boton--claro" href={enlaceActividades(e)} rel="sponsored noopener" target="_blank">
                  Qué hacer en {e.ciudad}
                </a>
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
