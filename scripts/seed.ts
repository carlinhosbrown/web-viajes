// Carga las escapadas de data/escapadas.ts en Supabase (insertar o actualizar por slug).
// Uso: npm run seed   (necesita NEXT_PUBLIC_SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY en .env.local)
import { createClient } from "@supabase/supabase-js";
import { escapadasSeed } from "../data/escapadas";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error("Faltan NEXT_PUBLIC_SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY en .env.local");
  process.exit(1);
}

const supabase = createClient(url, serviceKey, { auth: { persistSession: false } });

const { error } = await supabase
  .from("escapadas")
  .upsert(escapadasSeed.map((e) => ({ ...e, publicada: true })), { onConflict: "slug" });

if (error) {
  console.error("No se pudieron cargar las escapadas:", error.message);
  process.exit(1);
}
console.log(`Cargadas ${escapadasSeed.length} escapadas en Supabase.`);
