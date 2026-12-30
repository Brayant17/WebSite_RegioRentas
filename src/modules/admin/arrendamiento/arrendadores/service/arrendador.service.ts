import * as repository from "../repositories/arrendador.repository";
import type { Representante, UpdatePersonaMoralDTO } from "../types";

export const getPersonasMorales = repository.findAllPersonasMorales;
export const findPersonaMoral = repository.getPersonaMoralById;

export async function updatePersonaMoral(
  personaMoralAndRepresentante: UpdatePersonaMoralDTO,
  idPersonaMoral: string,
) {
  const personaMoralDTO = {
    ...personaMoralAndRepresentante.personaMoral,
    estatus: personaMoralAndRepresentante.estatus,
  };

  await repository.updatePersonaMoralById(personaMoralDTO, idPersonaMoral);

  if (!personaMoralAndRepresentante.representante) return;

  await repository.updateCaracterRepresentante(
    personaMoralAndRepresentante.representante.caracter,
    personaMoralAndRepresentante.representante.id,
  );
}

export async function getRepresentanteMoral(id: string): Promise<Representante | null> {
  const representante = await repository.findByIdRepresentanteMoral(id);
  
  if(!representante) return null
  
  const representanteDTO = {
    id: representante.persona.id,
    nombre: representante.persona.nombre + " " + representante.persona.apellido_paterno,
    correo: representante.persona.correo,
    telefono: representante.persona.telefono,
    caracter: representante.caracter,
  };

  return representanteDTO;
}
