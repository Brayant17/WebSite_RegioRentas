import { useState } from "react";
import {
  ArrowLeft,
  Building2,
  CalendarRange,
  CircleDollarSign,
  Download,
  Eye,
  FileSignature,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { DataItem } from "../components/DataItem";
import ContractForm from "./components/ContractForm";
import {
  ContractQueryError,
  contractPath,
  contractsPath,
  dateLabel,
  money,
  personName,
} from "./components/ContractShared";
import { useContract, useContractMutation } from "./hooks/useContracts";
import ContractDocuments from "./documentos/components/ContractDocuments";
import { contractPartiesEnabled } from "./partes/model";
import { DraftLandlordEditor } from "./partes/DraftLandlordEditor";
import {
  SignatureProcessPanel,
  type SignaturePdfLinks,
} from "./firmas/components/SignatureProcessPanel";
import type { ContractDetail, ContractRole, ContractStatus } from "./types";

const CONTRACT_STATUS_STYLES: Record<ContractStatus, string> = {
  BORRADOR: "border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200",
  PENDIENTE_FIRMA: "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-200",
  FIRMADO: "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-200",
  ACTIVO: "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-200",
  FINALIZADO: "border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200",
  CANCELADO: "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900 dark:bg-rose-950 dark:text-rose-200",
  TERMINADO_ANTICIPADAMENTE: "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900 dark:bg-rose-950 dark:text-rose-200",
};

function ContractMetric({
  icon: Icon,
  label,
  value,
  detail,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="flex min-h-28 items-start justify-between gap-3 rounded-xl border bg-card p-4 shadow-sm">
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {label}
        </p>
        <p className="mt-2 break-words text-lg font-semibold leading-tight">
          {value}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">{detail}</p>
      </div>
      <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
    </div>
  );
}

function contractualAddress(role: ContractRole, contract: ContractDetail) {
  if (role === "ARRENDADOR") return contract.domicilio_arrendador;
  if (role === "ARRENDATARIO") return contract.domicilio_arrendatario;
  if (role === "FIADOR" || role === "OBLIGADO_SOLIDARIO") {
    return contract.domicilio_fiador;
  }
  return null;
}

function ContractParties({ contract }: { contract: ContractDetail }) {
  return (
    <section className="space-y-3" aria-labelledby="contract-parties-title">
      <div>
        <h2 id="contract-parties-title" className="text-lg font-semibold">
          Partes del contrato
        </h2>
        <p className="text-sm text-muted-foreground">
          Contactos y domicilios registrados para este contrato.
        </p>
      </div>

      {!contract.partes.length ? (
        <div className="space-y-4">
          <p className="rounded-xl border bg-card p-5 text-sm text-muted-foreground">
            No hay partes disponibles para este contrato.
          </p>
          {(contract.domicilio_arrendador ||
            contract.domicilio_arrendatario ||
            contract.domicilio_fiador) && (
            <div className="rounded-xl border bg-card p-5 shadow-sm">
              <h3 className="mb-4 font-semibold">Domicilios contractuales</h3>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                <DataItem
                  label="Arrendador"
                  value={contract.domicilio_arrendador ?? "Sin dato"}
                />
                <DataItem
                  label="Arrendatario"
                  value={contract.domicilio_arrendatario ?? "Sin dato"}
                />
                <DataItem
                  label="Fiador"
                  value={contract.domicilio_fiador ?? "Sin dato"}
                />
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {contract.partes.map((part) => {
            const name =
              part.persona_moral?.razon_social ?? personName(part.persona);
            const address = contractualAddress(part.rol, contract);

            return (
              <article
                key={part.id}
                className="space-y-4 rounded-xl border bg-card p-5 shadow-sm"
              >
                <div className="space-y-2">
                  <Badge variant="secondary" className="font-normal">
                    {part.rol.replaceAll("_", " ")}
                  </Badge>
                  <h3 className="font-semibold leading-snug">{name}</h3>
                  {part.persona_moral && (
                    <p className="text-xs text-muted-foreground">Persona moral</p>
                  )}
                </div>

                <div className="grid gap-3 border-t pt-3">
                  <DataItem
                    label="Teléfono"
                    value={
                      part.persona_moral?.telefono ??
                      part.persona?.telefono ??
                      "Sin dato"
                    }
                  />
                  <DataItem
                    label="Correo"
                    value={
                      part.persona_moral?.correo ??
                      part.persona?.correo ??
                      "Sin dato"
                    }
                  />
                  <DataItem label="Domicilio contractual" value={address ?? "Sin dato"} />
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default function ContractDetailPage({
  contractId,
}: {
  contractId: string;
}) {
  const { data: contract, loading, error, reload } = useContract(contractId);
  const mutation = useContractMutation();
  const [editing, setEditing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [finalPdfLinks, setFinalPdfLinks] = useState<SignaturePdfLinks | null>(null);

  return (
    <div className="mx-auto w-full max-w-screen-2xl space-y-6">
      <Button variant="outline" size="sm" asChild>
        <a href={contractsPath}>
          <ArrowLeft aria-hidden="true" />
          Volver a contratos
        </a>
      </Button>

      {success && (
        <p
          role="status"
          className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
        >
          Los cambios del contrato se guardaron correctamente.
        </p>
      )}

      {loading ? (
        <p role="status" className="py-8 text-sm text-muted-foreground">
          Cargando contrato…
        </p>
      ) : error ? (
        <ContractQueryError message={error} onRetry={reload} />
      ) : !contract ? (
        <p className="py-8 text-sm text-muted-foreground">
          No se encontró el contrato o no está disponible para tu cuenta.
        </p>
      ) : (
        <>
          <header className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-semibold tracking-tight">
                  Contrato {contract.folio}
                </h1>
                <Badge
                  variant="outline"
                  className={CONTRACT_STATUS_STYLES[contract.estado]}
                >
                  {contract.estado.replaceAll("_", " ")}
                </Badge>
              </div>
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
                <Building2 aria-hidden="true" className="size-4 shrink-0" />
                <span>{contract.unidad?.nombre ?? "Unidad sin dato"}</span>
                {contract.unidad?.edificio?.nombre && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{contract.unidad.edificio.nombre}</span>
                  </>
                )}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 items-center">
              {finalPdfLinks && (
                <>
                  <Button size="sm" variant="outline" asChild>
                    <a href={finalPdfLinks.viewUrl} target="_blank" rel="noreferrer">
                      <Eye aria-hidden="true" />
                      Ver PDF final
                    </a>
                  </Button>
                  <Button size="sm" asChild>
                    <a href={finalPdfLinks.downloadUrl}>
                      <Download aria-hidden="true" />
                      Descargar PDF final
                    </a>
                  </Button>
                </>
              )}
              {contract.estado === "BORRADOR" && (
                <Button size="sm" variant="outline" asChild>
                  <a href={`${contractPath(contract.id)}/vista-previa`}>
                    Ver vista previa
                  </a>
                </Button>
              )}
            </div>
          </header>

          <section
            aria-label="Resumen del contrato"
            className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
          >
            <ContractMetric
              icon={CircleDollarSign}
              label="Renta mensual"
              value={money(contract.renta)}
              detail="Importe mensual en MXN"
            />
            <ContractMetric
              icon={CircleDollarSign}
              label="Depósito"
              value={money(contract.deposito)}
              detail="Garantía en MXN"
            />
            <ContractMetric
              icon={CalendarRange}
              label="Vigencia"
              value={`${dateLabel(contract.fecha_inicio)} – ${dateLabel(contract.fecha_fin)}`}
              detail="Periodo del contrato"
            />
            <ContractMetric
              icon={FileSignature}
              label="Firma del contrato"
              value={dateLabel(contract.fecha_firma)}
              detail={contract.lugar_firma ?? "Lugar sin dato"}
            />
          </section>

          {contract.estado === "BORRADOR" && (
            <Dialog
              open={editing}
              onOpenChange={(open) => {
                if (!open && mutation.saving) return;
                setEditing(open);
              }}
            >
              <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-4xl">
                <DialogHeader>
                  <DialogTitle>Editar condiciones del borrador</DialogTitle>
                  <DialogDescription>
                    Actualiza las condiciones, domicilios contractuales y datos
                    de firma del borrador.
                  </DialogDescription>
                </DialogHeader>
                <ContractForm
                  key={contract.id}
                  editDraftVariables
                  initialValues={{
                    fecha_inicio: contract.fecha_inicio ?? "",
                    fecha_fin: contract.fecha_fin ?? "",
                    renta: String(contract.renta ?? ""),
                    deposito: String(contract.deposito ?? ""),
                    dia_pago: String(contract.dia_pago ?? ""),
                    costo_lavanderia: String(contract.costo_lavanderia ?? ""),
                    domicilio_arrendador: contract.domicilio_arrendador ?? "",
                    domicilio_arrendatario:
                      contract.domicilio_arrendatario ?? "",
                    domicilio_fiador: contract.domicilio_fiador ?? "",
                    fecha_firma: contract.fecha_firma ?? "",
                    lugar_firma: contract.lugar_firma ?? "",
                  }}
                  saving={mutation.saving}
                  error={mutation.error}
                  submitLabel="Guardar cambios"
                  onCancel={() => setEditing(false)}
                  onSubmit={async (values) => {
                    const updated = await mutation.update(contract.id, values);
                    if (updated) {
                      setEditing(false);
                      setSuccess(true);
                      reload();
                    }
                  }}
                />
                {mutation.error && (
                  <Button
                    variant="outline"
                    disabled={mutation.saving}
                    onClick={() => {
                      setEditing(false);
                      reload();
                    }}
                  >
                    Actualizar detalle
                  </Button>
                )}
              </DialogContent>
            </Dialog>
          )}

          <div className="grid items-start gap-5 xl:grid-cols-[1.15fr_0.85fr]">
            <SignatureProcessPanel
              contractId={contract.id}
              onChanged={reload}
              onFinalPdfLinks={setFinalPdfLinks}
            />

            <section
              aria-labelledby="contract-conditions-title"
              className="space-y-4 rounded-xl border bg-card p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2
                    id="contract-conditions-title"
                    className="text-lg font-semibold"
                  >
                    Condiciones del contrato
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Datos principales y fechas acordadas.
                  </p>
                </div>
                {contract.estado === "BORRADOR" && (
                  <Button
                    size="sm"
                    onClick={() => {
                      setEditing(true);
                      setSuccess(false);
                    }}
                  >
                    Editar borrador
                  </Button>
                )}
              </div>

              <div className="grid gap-x-5 gap-y-4 border-t pt-4 sm:grid-cols-2">
                <DataItem
                  label="Unidad"
                  value={contract.unidad?.nombre ?? "Sin dato"}
                />
                <DataItem
                  label="Edificio"
                  value={contract.unidad?.edificio?.nombre ?? "Sin dato"}
                />
                <DataItem
                  label="Fecha de inicio"
                  value={dateLabel(contract.fecha_inicio)}
                />
                <DataItem
                  label="Fecha de fin"
                  value={dateLabel(contract.fecha_fin)}
                />
                <DataItem
                  label="Costo de lavandería (MXN)"
                  value={money(contract.costo_lavanderia)}
                />
                <DataItem
                  label="Día de pago"
                  value={
                    contract.dia_pago === null
                      ? "Sin dato"
                      : String(contract.dia_pago)
                  }
                />
                <DataItem
                  label="Fecha de firma"
                  value={dateLabel(contract.fecha_firma)}
                />
                <DataItem
                  label="Lugar de firma"
                  value={contract.lugar_firma ?? "Sin dato"}
                />
              </div>
            </section>
          </div>

          <ContractParties contract={contract} />

          {contractPartiesEnabled && contract.estado === "BORRADOR" && (
            <DraftLandlordEditor
              contractId={contract.id}
              parts={contract.partes}
              onSaved={() => {
                setSuccess(true);
                reload();
              }}
            />
          )}

          <ContractDocuments
            contractId={contract.id}
            contractStatus={contract.estado}
            onSignatureStarted={reload}
          />
        </>
      )}
    </div>
  );
}
