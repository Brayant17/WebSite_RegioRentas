import { supabase } from "@/lib/supabaseClient";
import type { PersonaMoral, PersonaMoralInsert } from "../types";

interface Persona {
  id: string;
  nombre: string;
  apellido_paterno: string;
  correo: string;
  telefono: string;
}

interface RepresentanteMoral {
  caracter: string;
  persona: Persona;
}

export async function findAllPersonasMorales(): Promise<PersonaMoral[]> {
  const { data, error } = await supabase
    .from("personas_morales")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) throw error;

  return data ?? [];
}

export async function getPersonaMoralById(
  id: string
): Promise<PersonaMoral> {
  const { data, error } = await supabase
    .from("personas_morales")
    .select("*")
    .eq("id", id)
    .single();
  if (error) throw error;

  return data;
}

export async function createPersonaMoral(
  values: PersonaMoralInsert,
): Promise<PersonaMoral> {
  const { data, error } = await supabase
    .from("personas_morales")
    .insert(values)
    .select()
    .single();

  if (error) throw error;

  return data;
}

export async function findByIdRepresentanteMoral(
  id: string,
): Promise<RepresentanteMoral | null> {
  const { data, error } = await supabase
    .from("representantes_persona_moral")
    .select(
      `
    caracter,
    persona:personas!fk_representante_persona (
      id,
      nombre,
      apellido_paterno,
      telefono,
      correo
    )
  `,
    )
    .eq("persona_moral_id", id)
    .eq("es_principal", true)
    .maybeSingle();

  if (error) throw error;

  if (!data) return null;

  const representante: RepresentanteMoral = {
    caracter: data.caracter,
    persona: data.persona as unknown as Persona
  };

  return representante;
}
