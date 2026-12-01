import { createClient } from "@supabase/supabase-js";
import { escapadasSeed } from "@/data/escapadas";
import type { Escapada } from "./types";
import { yaPaso } from "./format";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase = url && key ? createClient(url, key) : null;

async function todas(): Promise<Escapada[]> {
  if (!supabase) return escapadasSeed;

  const { data, error } = await supabase
    .from("escapadas")
    .select("*")
    .eq("publicada", true)
    .order("fecha_ida", { ascending: true });

  if (error) {
    console.error("Supabase: no se pudieron leer las escapadas", error.message);
    return escapadasSeed;
  }
  return data as Escapada[];
}

export async function proximasEscapadas() {
  const lista = await todas();
  return lista
    .filter((e) => !yaPaso(e.fecha_vuelta))
    .sort((a, b) => a.fecha_ida.localeCompare(b.fecha_ida));
}

export async function todasLasEscapadas() {
  return (await todas()).sort((a, b) => a.fecha_ida.localeCompare(b.fecha_ida));
}

export async function escapadaPorSlug(slug: string) {
  return (await todas()).find((e) => e.slug === slug) ?? null;
}
