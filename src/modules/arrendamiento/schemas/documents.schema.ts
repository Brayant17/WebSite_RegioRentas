import { z } from "zod";

const fileSchema = z.union([
    z.instanceof(File),
    z.undefined(),
]);

export const DocumentsSchema = z.object({
    officialId: fileSchema,
    proofOfAddress: fileSchema,
    proofOfIncome: fileSchema,
    taxCertificate: fileSchema,
    bankStatements: fileSchema,
    guarantorOfficialId: fileSchema,
    guarantorProofOfAddress: fileSchema,
}).superRefine((data, ctx) => {

    const requiredDocuments = [
        "officialId",
        "proofOfAddress",
        "proofOfIncome",
    ] as const;

    requiredDocuments.forEach((field) => {
        if (!data[field]) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: [field],
                message: "Este documento es obligatorio.",
            });
        }
    });

});

export type Documents = z.infer<typeof DocumentsSchema>;