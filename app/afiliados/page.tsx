import type { Metadata } from "next";

export const metadata: Metadata = { title: "Cómo nos financiamos" };

export default function Afiliados() {
  return (
    <div className="contenedor legal">
      <h1 className="ancha">Cómo nos financiamos</h1>
      <p>
        Findeando es gratis para ti. Algunos botones de las escapadas son enlaces de afiliado: si reservas a través de
        ellos, la web donde reservas nos paga una pequeña comisión. Tú pagas exactamente lo mismo.
      </p>
      <h2 className="ancha">Qué no cambia</h2>
      <p>
        Elegimos cada escapada por el precio y por el plan, no por la comisión. Si un vuelo o un alojamiento se
        encarece, lo cambiamos o quitamos la escapada.
      </p>
      <h2 className="ancha">Con quién trabajamos</h2>
      <p>
        Plataformas de reserva de alojamiento, vuelos y actividades, como Booking.com y Civitatis, directamente o a
        través de redes de afiliación.
      </p>
      <p>
        ¿Dudas? Escríbenos a <a href="mailto:hola@findeando.es">hola@findeando.es</a>.
      </p>
    </div>
  );
}
