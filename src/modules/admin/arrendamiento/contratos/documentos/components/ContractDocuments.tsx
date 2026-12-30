import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ContractQueryError } from "../../components/ContractShared";
import { useContractDocuments } from "../hooks/useContractDocuments";
import { documentGeneratedAt, documentPath } from "./DocumentShared";
import { PdfActions } from "./PdfActions";
import { canStartSignature } from "../../firmas/model";
import { StartSignatureAction } from "../../firmas/components/StartSignatureAction";

const DOCUMENT_TYPE_STYLES = {
  BORRADOR: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200",
  PARA_FIRMA: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200",
  FIRMADO: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200",
} as const;

const DOCUMENT_STATE_STYLES = {
  GENERADO: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200",
  ENVIADO: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200",
  REEMPLAZADO: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200",
  ANULADO: "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200",
} as const;

export default function ContractDocuments({ contractId, contractStatus, onSignatureStarted }: { contractId: string; contractStatus?: string; onSignatureStarted?: () => void }) {
  const { data, loading, error, reload } = useContractDocuments(contractId);
  const signatureStarted = () => { reload(); onSignatureStarted?.(); };
  return <section className="space-y-4" aria-labelledby="contract-documents-title">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h2 id="contract-documents-title" className="text-lg font-semibold">Documentos del contrato</h2>
      <Button variant="outline" size="sm" disabled={loading} onClick={reload}>Actualizar documentos</Button>
    </div>
    {loading ? <p role="status">Cargando documentos…</p> : error ? <ContractQueryError message={error} onRetry={reload} /> : !data?.length ?
      <p className="text-sm text-muted-foreground">Todavía no hay documentos generados para este contrato.</p> : <div className="overflow-x-auto rounded-xl border bg-card">
        <Table className="min-w-[850px]">
          <TableHeader><TableRow>
            <TableHead className="text-xs uppercase tracking-wide">Revisión</TableHead>
            <TableHead className="text-xs uppercase tracking-wide">Tipo</TableHead>
            <TableHead className="text-xs uppercase tracking-wide">Estado</TableHead>
            <TableHead className="text-xs uppercase tracking-wide">Generado</TableHead>
            <TableHead className="text-xs uppercase tracking-wide">Nombre de archivo</TableHead>
            <TableHead className="text-xs uppercase tracking-wide">Acciones</TableHead>
          </TableRow></TableHeader>
          <TableBody>{data.map(document => <TableRow key={document.id}>
            <TableCell className="whitespace-nowrap font-medium">v{document.numero_version}</TableCell>
            <TableCell><Badge variant="secondary" className={DOCUMENT_TYPE_STYLES[document.tipo]}>{document.tipo}</Badge></TableCell>
            <TableCell><Badge variant="secondary" className={DOCUMENT_STATE_STYLES[document.estado]}>{document.estado}</Badge></TableCell>
            <TableCell className="whitespace-nowrap">{documentGeneratedAt(document.generated_at)}</TableCell>
            <TableCell className="max-w-64 break-all">{document.nombre_archivo}</TableCell>
            <TableCell><div className="min-w-[220px] space-y-2">
              <Button asChild size="sm" variant="outline"><a href={documentPath(contractId, document.id)}>Ver documento</a></Button>
              <PdfActions contractId={contractId} documentId={document.id} storagePath={document.storage_path} />
              {canStartSignature(contractStatus, document) && <StartSignatureAction contractId={contractId} documentId={document.id} onStarted={signatureStarted} />}
            </div></TableCell>
          </TableRow>)}</TableBody>
        </Table>
      </div>}
  </section>;
}
