import { supabase } from "@/lib/supabaseClient";
import type {
  PersonaMoral,
  PersonaMoralInsert,
  PersonaMoralUpdated,
  RepresentanteMoral,
  RepresentanteUpdate,
} from "../types";
import type { Persona } from "../types";

export async function findAllPersonasMorales(): Promise<PersonaMoral[]> {
  const { data, error } = await supabase
    .from("personas_morales")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) throw error;

  return data ?? [];
}

export async function getPersonaMoralById(id: string): Promise<PersonaMoral> {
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

export async function updatePersonaMoralById(
  personaMoral: PersonaMoralUpdated,
  idPersonaMoral: string,
) {
  const { data, error } = await supabase
    .from("personas_morales")
    .update(personaMoral)
    .eq("id", idPersonaMoral);

  if(error) throw error

  console.log(data)

  return data
}

export async function updateCaracterRepresentante(caracter: string, idPersonaFisica: string){
  console.log(caracter);
  const {data, error } = await supabase
  .from("representantes_persona_moral")
  .update({caracter: caracter})
  .eq("persona_id", idPersonaFisica)
  .select()

  if(error) throw error

  console.log(data)

  return data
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
    persona: data.persona as unknown as Persona,
  };

  return representante;
}
