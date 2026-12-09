import { z } from "zod";
import {
  EmploymentStatus,
  EmploymentDuration,
} from "@/modules/arrendamiento/types/rental.enums";

export const EmploymentSchema = z
  .object({
    employmentStatus: z.nativeEnum(EmploymentStatus).nullable(),
    company: z.string(),
    position: z.string(),
    monthlyIncome: z.coerce.number(),
    phoneCompany: z.string(),
    employmentDuration: z.nativeEnum(EmploymentDuration).nullable(),
    supervisorName: z.string(),
  })
  .superRefine((data, ctx) => {
    const addFieldError = (field: keyof typeof data, message: string) => {
      ctx.addIssue({
        code: "custom",
        path: [field],
        message,
      });
    };

    const requireText = (
      value: string,
      field: keyof typeof data,
      message: string,
    ) => {
      if (value.trim().length < 2) {
        addFieldError(field, message);
      }
    };

    const requireIncome = () => {
      if (data.monthlyIncome <= 0 || !Number.isFinite(data.monthlyIncome)) {
        addFieldError("monthlyIncome", "Ingresa un ingreso mensual valido");
      }
    };

    const requireDuration = () => {
      if (!data.employmentDuration) {
        addFieldError(
          "employmentDuration",
          "Selecciona una antigüedad laboral",
        );
      }
    };

    if (!data.employmentStatus) {
      addFieldError("employmentStatus", "Selecciona una situación laboral");
      return;
    }

    switch (data.employmentStatus) {
      case EmploymentStatus.Empleado: // Empleado
        requireText(data.company, "company", "Ingresa el nombre de la empresa");
        requireText(data.position, "position", "Ingresa el puesto");
        requireIncome();
        requireDuration();

        if (!/^\d{10}$/.test(data.phoneCompany)) {
          addFieldError(
            "phoneCompany",
            "El teléfono debe tener exactamente 10 dígitos",
          );
        }
        break;

      case EmploymentStatus.Independiente: // Independiente
        requireText(
          data.position,
          "position",
          "Ingresa la actividad o profesión",
        );
        requireIncome();
        requireDuration();
        break;

      case EmploymentStatus.Empresario: //Empresario
        requireText(data.company, "company", "Ingresa el nombre de la empresa");
        requireText(data.position, "position", "Ingresa el cargo");
        requireIncome();
        requireDuration();

        if (!/^\d{10}$/.test(data.phoneCompany)) {
          addFieldError(
            "phoneCompany",
            "El teléfono debe tener exactamente 10 dígitos",
          );
        }
        break;

      case EmploymentStatus.Pensionado: // Pensionado
        requireIncome();
        break;

      case EmploymentStatus.Estudiante: // Estudiante
      case EmploymentStatus.Otro: // Otro
        break;
    }
  });

export type Employment = z.output<typeof EmploymentSchema>
export type EmploymentFormInput = z.input<typeof EmploymentSchema>;