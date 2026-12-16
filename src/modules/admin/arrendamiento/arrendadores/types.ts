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

export interface PersonaMoralInsert {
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
}

export type Representante = {
  nombre: string;
  correo: string;
  telefono: string;
  caracter: string;
};