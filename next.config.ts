import type { NextConfig } from "next";

// Exportación estática: `npm run build` genera la web completa en /out,
// lista para subir a Cloudflare Pages (o cualquier hosting estático).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
