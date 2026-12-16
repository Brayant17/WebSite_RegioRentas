export enum RentalStep {
  WELCOME = 0,
  PERSONAL = 1,
  EMPLOYMENT = 2,
  GUARANTOR = 3,
  REFERENCES = 4,
  DOCUMENTS = 5,
  OCUPATION = 6,
  SUMMARY = 7,
  SUCCESS = 8,
  ERROR = 9,
}

export enum Gender {
  Hombre = "Hombre",
  Mujer = "Mujer",
  NoDefinido = "No_definido",
}

// estado civil
export enum martialStatus {
  Soltero = "Soltero",
  Casado = "Casado",
  UnionLibre = "Union_libre",
  Divorciado = "Divorciado",
  Viudo = "Viudo",
}

export enum EmploymentStatus {
  Empleado = "empleado",
  Independiente = "independiente",
  Empresario = "empresario",
  Pensionado = "pensionado",
  Estudiante = "estudiante",
  Otro = "otro",
}

export enum EmploymentDuration {
  MENOS_6_MESES = "MENOS_6_MESES",
  DE_6_A_12_MESES = "DE_6_A_12_MESES",
  DE_1_A_2_ANIOS = "DE_1_A_2_ANIOS",
  DE_2_A_5_ANIOS = "DE_2_A_5_ANIOS",
  DE_5_A_10_ANIOS = "DE_5_A_10_ANIOS",
  MAS_10_ANIOS = "MAS_10_ANIOS",
}

export enum HasGuarantor {
  Si = "si",
  No = "no",
}

export enum Relationship {
  Padre = "Padre",
  Madre = "Madre",
  Hermano = "Hermano",
  Familiar = "Familiar",
  Amigo = "Amigo",
  Otro = "Otro",
}
