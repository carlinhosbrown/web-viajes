import type { Metadata } from "next";

export const metadata: Metadata = { title: "Aviso legal" };

export default function AvisoLegal() {
  return (
    <div className="contenedor legal">
      <h1 className="ancha">Aviso legal</h1>
      <p>
        En cumplimiento de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico
        (LSSI-CE), estos son los datos del titular de findeando.es.
      </p>

      <h2 className="ancha">Titular</h2>
      <p>
        Nombre: <span className="pendiente">[Tu nombre y apellidos]</span>
        <br />
        NIF: <span className="pendiente">[Tu NIF]</span>
        <br />
        Domicilio: <span className="pendiente">[Tu domicilio fiscal]</span>
        <br />
        Correo: <a href="mailto:hola@findeando.es">hola@findeando.es</a>
      </p>

      <h2 className="ancha">Qué es Findeando</h2>
      <p>
        Findeando es una web de contenido que propone escapadas de fin de semana desde Madrid. No es una agencia de
        viajes, no organiza ni vende viajes combinados y no cobra ningún importe a los usuarios. Las reservas se hacen
        directamente en las webs de terceros a las que enlazamos, que son las responsables del servicio contratado.
      </p>

      <h2 className="ancha">Precios e información</h2>
      <p>
        Los precios que mostramos se consultaron en la fecha indicada en cada escapada y pueden cambiar en cualquier
        momento. El precio final es siempre el que muestre la web donde reserves.
      </p>

      <h2 className="ancha">Enlaces a terceros</h2>
      <p>
        Algunos enlaces son de afiliado. Findeando no se hace responsable de los contenidos, condiciones ni servicios de
        las webs enlazadas.
      </p>

      <h2 className="ancha">Propiedad intelectual</h2>
      <p>
        Los textos y el diseño de esta web pertenecen a su titular. Puedes compartir los enlaces libremente; para
        reproducir el contenido, escríbenos.
      </p>
    </div>
  );
}
