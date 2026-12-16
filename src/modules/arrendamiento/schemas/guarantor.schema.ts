import { z } from "zod";
import {
  HasGuarantor,
  Relationship,
} from "@/modules/arrendamiento/types/rental.enums";

export const GuarantorSchema = z
  .object({
    hasGuarantor: z.nativeEnum(HasGuarantor).nullable(),
    firstName: z.string(),
    paternalLastName: z.string(),
    maternalLastName: z.string(),
    email: z.string(),
    phone: z.string(),
    relationship: z.nativeEnum(Relationship).nullable(),
    address: z.string(),
  })
  .superRefine((data, ctx) => {
    if (data.hasGuarantor !== HasGuarantor.Si) return;

    if (data.firstName.trim().length < 2) {
      ctx.addIssue({
        code: "custom",
        path: ["firstName"],
        message: "Ingrese el nombre del fiador",
      });
    }

    if (data.paternalLastName.trim().length < 2) {
      ctx.addIssue({
        code: "custom",
        path: ["paternalLastName"],
        message: "Ingrese el apellido paterno del fiador",
      });
    }

    if (data.maternalLastName.trim().length < 2) {
      ctx.addIssue({
        code: "custom",
        path: ["maternalLastName"],
        message: "Ingrese el apellido materno del fiador",
      });
    }

    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)) {
      ctx.addIssue({
        code: "custom",
        path: ["email"],
        message: "Ingrese un correo válido del fiador",
      });
    }

    if (!/^\d{10}$/.test(data.phone)) {
      ctx.addIssue({
        code: "custom",
        path: ["phone"],
        message: "El teléfono del fiador debe tener 10 dígitos",
      });
    }

    if (!data.relationship) {
      ctx.addIssue({
        code: "custom",
        path: ["relationship"],
        message: "Selecciona el parentesco del fiador",
      });
    }

    if (data.address.trim().length < 2){
        ctx.addIssue({
            code: "custom",
            path: ["address"],
            message: "Ingresa la direccion del fiador"
        })
    }
  });

export type Guarantor = z.infer<typeof GuarantorSchema>
export type GuarantorFormInput = z.input<typeof GuarantorSchema>;
export type GuarantorFormOutput = z.output<typeof GuarantorSchema>;