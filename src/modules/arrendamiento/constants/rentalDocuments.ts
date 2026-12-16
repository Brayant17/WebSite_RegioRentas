export const RENTAL_DOCUMENTS = [
    {
        name: "guarantorOfficialId",
        label: "Identificación oficial del fiador",
        description: "Documento del obligado solidario",
        required: false,
        isGuarantorDocument: true,
    },
    {
        name: "guarantorProofOfAddress",
        label: "Comprobante de domicilio del fiador",
        description: "Documento del obligado solidario",
        required: false,
        isGuarantorDocument: true,
    },
    {
        name: "officialId",
        label: "Identificación oficial",
        description: "INE, pasaporte o identificación vigente",
        required: true,
        isGuarantorDocument: false
    },
    {
        name: "proofOfAddress",
        label: "Comprobante de domicilio",
        description: "Recibo de agua, luz, gas o teléfono",
        required: true,
        isGuarantorDocument: false
    },
    {
        name: "proofOfIncome",
        label: "Comprobante de ingresos / Comprobante pago escuela",
        description: "Recibos de nómina o estados de ingresos / comprobante de pago de colegiatura",
        required: true,
        isGuarantorDocument: false
    },
    {
        name: "taxCertificate",
        label: "Constancia de situación fiscal",
        description: "Cuando aplique",
        required: false,
        isGuarantorDocument: false
    },
    {
        name: "bankStatements",
        label: "Estados de cuenta",
        description: "Cuando sean solicitados",
        required: false,
        isGuarantorDocument: false
    },
    
] as const;