import { z } from "zod";
import { Relationship } from "@/modules/arrendamiento/types/rental";

const ReferenceSchema = z.object({
  fullName: z.string().min(2, "Ingrese el nombre"),
  phone: z.string().regex(/^\d{10}$/, "El teléfono debe tener 10 dígitos"),
  relationship: z.nativeEnum(Relationship).nullable(),
});

export const ReferencesSchema = z.object({
  references: z
    .array(ReferenceSchema)
    .length(2, "Debe ingresar exactamente dos referencias"),
}).superRefine((data, ctx)=>{
    data.references.forEach((reference, index)=>{
        if(reference.relationship === null){
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ["references", index, "relationship"],
                message: "Selecciona el parentesco"
            })
        }
    })
});

export type Reference = z.infer<typeof ReferenceSchema>;
export type References = z.infer<typeof ReferencesSchema>;
