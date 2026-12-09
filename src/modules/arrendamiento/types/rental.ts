import type { Personal } from "../schemas/personal.schema";
import type { Guarantor } from "../schemas/guarantor.schema";
import type { Employment } from "../schemas/employment.schema";
import type { Reference } from "../schemas/references.schema";
import type { Documents } from "../schemas/documents.schema";

export type { Employment } from "../schemas/employment.schema";
export type { Reference, References } from "../schemas/references.schema";
export type { Documents } from "../schemas/documents.schema";

import { RentalStep } from "./rental.enums";

export {
  RentalStep,
  Gender,
  martialStatus,
  EmploymentStatus,
  EmploymentDuration,
  HasGuarantor,
  Relationship,
} from "./rental.enums";

export interface RentalApplication {
  folio: string;

  propertyId: number;

  personal: Personal;

  ocupationDate: string;

  employment: Employment;

  guarantor: Guarantor;

  references: Reference[];

  documents: Documents;
}

export const RENTAL_STEPS = [
  {
    id: RentalStep.PERSONAL,
    label: "Datos personales",
  },
  {
    id: RentalStep.EMPLOYMENT,
    label: "Información laboral",
  },
  {
    id: RentalStep.GUARANTOR,
    label: "Información Fiador",
  },
  {
    id: RentalStep.REFERENCES,
    label: "Referencias",
  },
  {
    id: RentalStep.DOCUMENTS,
    label: "Documentos",
  },
  {
    id: RentalStep.OCUPATION,
    label: "Fecha de ocupacion",
  },
  {
    id: RentalStep.SUMMARY,
    label: "Resumen",
  },
];
