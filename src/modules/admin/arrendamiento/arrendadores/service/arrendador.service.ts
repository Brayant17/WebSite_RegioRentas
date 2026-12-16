import * as repository from "../repositories/arrendador.repository";
import type { Representante } from "../types";

export const getPersonasMorales = repository.findAllPersonasMorales;
export const findPersonaMoral = repository.getPersonaMoralById;

// export function setPersonaMoral(personaMoral){
//     console.log(personaMoral);
//     return;
// }

export async function getRepresentanteMoral(id: string): Promise<Representante | null> {
  const representante = await repository.findByIdRepresentanteMoral(id);
  
  if(!representante) return null
  
  const representanteDTO = {
    nombre: representante?.persona.nombre + " " + representante.persona.apellido_paterno,
    correo: representante?.persona.correo,
    telefono: representante?.persona.telefono,
    caracter: representante?.caracter,
  };

  return representanteDTO;
}
