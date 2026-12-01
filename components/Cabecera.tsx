import Link from "next/link";

export function Cabecera() {
  return (
    <header className="cabecera">
      <div className="contenedor">
        <Link href="/" className="logo">
          Findeando
        </Link>
        <nav aria-label="Principal">
          <Link href="/#escapadas">Escapadas</Link>
          <Link href="/afiliados" className="opcional">
            Cómo funciona
          </Link>
          <a href="https://www.instagram.com/findeando.es/" rel="noopener">
            Instagram
          </a>
        </nav>
      </div>
    </header>
  );
}
