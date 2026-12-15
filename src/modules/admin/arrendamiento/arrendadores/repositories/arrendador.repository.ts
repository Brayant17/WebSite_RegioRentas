import { supabase } from "@/lib/supabaseClient";
import type { PersonaMoral, PersonaMoralInsert } from "../types";

export async function findAllPersonasMorales(): Promise<PersonaMoral[]> {
  const { data, error } = await supabase
    .from("personas_morales")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) throw error;

  return data ?? [];
}

export async function getPersonaMoralById(
  id: string | null,
): Promise<PersonaMoral> {
  const { data, error } = await supabase
    .from("personas_morales")
    .select("*")
    .eq("id", id)
    .single();
  if (error) throw error;

  return data;
}

export async function createPersonaMoral(values: PersonaMoralInsert): Promise<PersonaMoral> {
  const { data, error } = await supabase
    .from("personas_morales")
    .insert(values)
    .select()
    .single();

    if(error) throw error

    return data
}
