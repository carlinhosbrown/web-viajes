import Link from "next/link";

export function Pie() {
  return (
    <footer className="pie">
      <div className="contenedor">
        <div>
          <p>
            Findeando no es una agencia: no vendemos viajes ni cobramos nada. Cada reserva la haces tú en la web de la
            aerolínea, del alojamiento o de la actividad.
          </p>
          <p>
            Algunos enlaces son de afiliado. Si reservas con ellos nos llevamos una pequeña comisión y tú pagas lo
            mismo. Las fotos son de Unsplash.
          </p>
          <p>
            ¿Has visto un chollo o algo no cuadra? Escríbenos a{" "}
            <a href="mailto:hola@findeando.es">hola@findeando.es</a>.
          </p>
        </div>
        <nav aria-label="Legal">
          <Link href="/afiliados">Cómo funciona</Link>
          <Link href="/aviso-legal">Aviso legal</Link>
          <Link href="/privacidad">Privacidad</Link>
          <Link href="/cookies">Cookies</Link>
        </nav>
      </div>
    </footer>
  );
}
