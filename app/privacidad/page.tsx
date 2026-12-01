import type { Metadata } from "next";

export const metadata: Metadata = { title: "Política de privacidad" };

export default function Privacidad() {
  return (
    <div className="contenedor legal">
      <h1 className="ancha">Política de privacidad</h1>

      <h2 className="ancha">Responsable</h2>
      <p>
        <span className="pendiente">[Tu nombre y apellidos]</span>, NIF{" "}
        <span className="pendiente">[Tu NIF]</span>. Contacto:{" "}
        <a href="mailto:hola@findeando.es">hola@findeando.es</a>.
      </p>

      <h2 className="ancha">Qué datos tratamos</h2>
      <p>
        Esta web no tiene formularios ni registro, así que no recoge datos personales. Si nos escribes por correo,
        usaremos tu dirección y tu mensaje solo para responderte, y los borraremos cuando ya no hagan falta.
      </p>

      <h2 className="ancha">Alojamiento de la web</h2>
      <p>
        La web está alojada en Cloudflare, Inc., que puede registrar datos técnicos de las visitas (como la dirección
        IP) para servir la página y por seguridad.
      </p>

      <h2 className="ancha">Webs de terceros</h2>
      <p>
        Cuando pulsas un enlace para reservar, sales de Findeando. La web de destino trata tus datos según su propia
        política de privacidad.
      </p>

      <h2 className="ancha">Tus derechos</h2>
      <p>
        Puedes pedir acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a
        hola@findeando.es. Si crees que no hemos atendido bien tu solicitud, puedes reclamar ante la Agencia Española
        de Protección de Datos (aepd.es).
      </p>
    </div>
  );
}
