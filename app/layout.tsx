import type { Metadata } from "next";
import "@fontsource-variable/newsreader/opsz.css";
import "@fontsource-variable/newsreader/opsz-italic.css";
import "@fontsource-variable/public-sans/wght.css";
import { Cabecera } from "@/components/Cabecera";
import { Pie } from "@/components/Pie";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://findeando.es";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Findeando: escapadas de fin de semana desde Madrid",
    template: "%s | Findeando",
  },
  description:
    "Escapadas de fin de semana desde Madrid con vuelo, alojamiento y un plan para cada día. Precios consultados y enlaces para reservar.",
  openGraph: {
    siteName: "Findeando",
    locale: "es_ES",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
         {/* Travelpayouts: verificación del sitio y conversión de enlaces en afiliados */}
         <script async src="https://emrldtp.cc/NjEwNTMw.js?t=610530" data-cmp-ab="2" />
      </head>
      <body>
        <Cabecera />
        <main>{children}</main>
        <Pie />
      </body>
    </html>
  );
}
