import Link from "next/link";

export default function NoEncontrada() {
  return (
    <div className="contenedor legal">
      <h1 className="ancha">Esta escapada no existe</h1>
      <p>
        Puede que el enlace esté mal escrito o que la hayamos retirado. Mira las{" "}
        <Link href="/#escapadas">próximas escapadas</Link>.
      </p>
    </div>
  );
}
