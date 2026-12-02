import type { Metadata } from "next";

export const metadata: Metadata = { title: "Política de cookies" };

export default function Cookies() {
  return (
    <div className="contenedor legal">
      <h1 className="ancha">Política de cookies</h1>
      <p>
        Findeando no instala cookies propias ni de analítica o publicidad. La web carga un script de Travelpayouts,
        nuestra plataforma de afiliación, que sirve para atribuir las reservas que se hacen desde nuestros enlaces.
      </p>
      <h2 className="ancha">Al salir a otras webs</h2>
      <p>
        Cuando pulsas un enlace para ver vuelos, alojamiento o actividades, la web de destino puede instalar sus
        propias cookies, entre ellas las que registran que llegaste desde Findeando. Esas cookies las gestiona cada
        web y puedes configurarlas allí o desde tu navegador.
      </p>
      <h2 className="ancha">Si esto cambia</h2>
      <p>
        Si en el futuro añadimos analítica o cualquier cookie no necesaria, actualizaremos esta página y te pediremos
        permiso antes de instalarla.
      </p>
    </div>
  );
}
