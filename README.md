# Findeando

Web de escapadas de fin de semana desde Madrid. Next.js 16 (App Router) + Supabase, exportada como web estática y publicada en Cloudflare Pages.

## Arrancar en local

```bash
npm install
cp .env.example .env.local   # puedes dejarlo vacío para empezar
npm run dev                  # http://localhost:3000
```

Sin variables de Supabase, la web usa las escapadas de `data/escapadas.ts`. Así puedes publicarla hoy mismo y conectar Supabase después.

## Conectar Supabase

1. Crea un proyecto en Supabase y ejecuta `supabase/schema.sql` en el SQL Editor.
2. Rellena en `.env.local`: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` y `SUPABASE_SERVICE_ROLE_KEY`.
3. `npm run seed` carga las escapadas de `data/escapadas.ts` en la tabla (inserta o actualiza por `slug`).
4. Para añadir escapadas: inserta filas desde el panel de Supabase, o añádelas a `data/escapadas.ts` y vuelve a ejecutar `npm run seed`. Para ocultar una sin borrarla, pon `publicada = false`.

La web es estática: las escapadas se leen al publicar, no en cada visita. Por eso, después de añadir una escapada en Supabase hay que volver a publicar (ver abajo). Las escapadas cuya fecha de vuelta ya pasó salen de la portada en la siguiente publicación; su página sigue existiendo, con un aviso y sin botones de reserva.

## Afiliados

Los enlaces se generan en `lib/links.ts` a partir de los datos de cada escapada:

- `NEXT_PUBLIC_BOOKING_AID`: tu ID de afiliado de Booking (vuelos y alojamiento). Se añade también un `label` por escapada (`findeando-<slug>`) para ver en el panel qué escapada vende.
- `NEXT_PUBLIC_CIVITATIS_AID`: tu ID de Civitatis para el botón de actividades. Comprueba en tu panel de Civitatis el formato exacto del enlace y ajústalo en `enlaceActividades` si es distinto.

Mientras estén vacíos, los botones funcionan pero no generan comisión.

Si en `alojamiento.booking_path` no hay ficha (`null`), el botón abre una búsqueda en Booking con el nombre del hotel y la ciudad.

## Fotos

Cada escapada tiene un campo `foto` con la URL de Unsplash, el autor y un pie de foto. Las fotos se sirven directamente desde Unsplash, que lo permite y pide que se cite al autor (sale debajo de la foto). Para una escapada nueva: busca en unsplash.com con el filtro de licencia gratuita, abre la foto, copia la dirección de la imagen (images.unsplash.com/photo-...) sin los parámetros y apunta el nombre del autor. Si `foto` es `null`, la tarjeta sale sin imagen.

Tus propias fotos siempre funcionarán mejor que las de banco: si viajas a alguno de los destinos, cámbialas.

## Publicar en Cloudflare Pages

`npm run build` genera la web completa en la carpeta `out/`. Cloudflare Pages la publica gratis y permite uso comercial.

1. Sube el proyecto a un repositorio de GitHub (puede ser privado).
2. En Cloudflare: **Workers & Pages → Create → Pages → Connect to Git** y elige el repositorio.
3. Configuración de compilación:
   - Framework preset: **None**
   - Build command: `npm run build`
   - Build output directory: `out`
4. En **Settings → Variables and secrets** añade las variables de `.env.example` que uses (Supabase, afiliados, `NEXT_PUBLIC_SITE_URL`). **No** añadas `SUPABASE_SERVICE_ROLE_KEY`: solo se usa en tu ordenador para el seed. La versión de Node la toma del archivo `.nvmrc` (22).
5. **Custom domains → Set up a domain → findeando.es** (y `www.findeando.es`). Lo más sencillo es pasar el DNS del dominio a Cloudflare: te dará dos servidores de nombres para poner en tu registrador. Si lo haces, copia antes los registros MX y TXT del correo en el DNS de Cloudflare para no quedarte sin email.

Desde ese momento, cada `git push` a la rama principal publica la web sola en un par de minutos.

### Publicar sin tocar código

Si añades escapadas desde el panel de Supabase, hay que volver a publicar para que salgan:

1. En Cloudflare Pages: **Settings → Builds → Deploy hooks → Add deploy hook**. Copia la URL.
2. En GitHub: **Settings → Secrets and variables → Actions → New repository secret**, con nombre `CF_DEPLOY_HOOK` y la URL como valor.

El workflow `.github/workflows/reconstruir.yml` vuelve a publicar la web cada mañana. Si quieres que salga una escapada al momento, ve a la pestaña **Actions** de GitHub → *Reconstruir la web* → **Run workflow**.

## Antes de publicar

- Rellena tus datos (nombre, NIF y domicilio) en `app/aviso-legal/page.tsx` y `app/privacidad/page.tsx`; están marcados en amarillo.
- Revísalo con tu gestor. Son textos base para una web sin formularios ni cookies propias. Si añades analítica o newsletter, hay que actualizar privacidad y cookies y poner un aviso de consentimiento.

## Estructura

```
app/
  page.tsx                  portada y lista de próximas escapadas
  escapadas/[slug]/page.tsx ficha de cada escapada
  aviso-legal, privacidad, cookies, afiliados
  sitemap.ts, robots.ts
components/                 cabecera, pie, tira de la semana
data/escapadas.ts           contenido inicial
lib/                        tipos, acceso a datos, enlaces y formatos
supabase/schema.sql         tabla y permisos
scripts/seed.ts             carga de datos en Supabase
```
