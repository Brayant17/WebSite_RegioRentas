export interface PersonaMoral {
  id: string;
  razon_social: string;
  nombre_comercial: string;
  rfc: string;
  domicilio: string;
  ciudad: string;
  estado: string;
  codigo_postal: string;
  telefono: string;
  correo: string;
  estatus: string;
  created_at: string;
  updated_at: string;
}

export type PersonaMoralInsert = Omit<
  PersonaMoral,
  "id" | "created_at" | "updated_at"
>;

export type PersonaMoralUpdated = PersonaMoralInsert;

export type PersonaMoralForm = Omit<
  PersonaMoral,
  "id" | "estatus" | "created_at" | "updated_at"
>;

export type Representante = {
  id: string;
  nombre: string;
  correo: string;
  telefono: string;
  caracter: string;
};

export type RepresentanteUpdate = Omit<Representante, "id">;

export interface UpdatePersonaMoralDTO{
  personaMoral: PersonaMoralForm;
  representante: Representante | null;
  estatus: "ACTIVA" | "INACTIVA";
  // estatus: string;
}

export interface Persona {
  id: string;
  nombre: string;
  apellido_paterno: string;
  correo: string;
  telefono: string;
}

export interface RepresentanteMoral {
  caracter: string;
  persona: Persona;
}