import usePersonasMorales from "../hooks/usePersonasMorales";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import EditPersonaMoralDialog from "./EditPersonaMoralDialog";

const TABLE_COLUMN_COUNT = 7;

export default function PersonasMoralesTable() {
  const { personasMorales, loading, error, reload } = usePersonasMorales();

  return (
    <div className="overflow-hidden rounded-2xl border bg-background/80 p-2">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Razon social</TableHead>
            <TableHead>Nombre comercial</TableHead>
            <TableHead>RFC</TableHead>
            <TableHead>Ciudad</TableHead>
            <TableHead>Estado</TableHead>
            <TableHead>Estatus</TableHead>
            <TableHead>Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading ? (
            <TableRow>
              <TableCell className="text-center" colSpan={TABLE_COLUMN_COUNT}>
                Cargando datos
              </TableCell>
            </TableRow>
          ) : error ? (
            <TableRow>
              <TableCell className="text-center" colSpan={TABLE_COLUMN_COUNT}>
                {error}
              </TableCell>
            </TableRow>
          ) : personasMorales.length === 0 ? (
            <TableRow>
              <TableCell className="text-center" colSpan={TABLE_COLUMN_COUNT}>
                No hay personas morales registradas.
              </TableCell>
            </TableRow>
          ) : (
            personasMorales.map((personaMoral) => (
              <TableRow key={personaMoral.id}>
                <TableCell>{personaMoral.razon_social}</TableCell>
                <TableCell>{personaMoral.nombre_comercial}</TableCell>
                <TableCell>{personaMoral.rfc ?? "Sin dato"}</TableCell>
                <TableCell>{personaMoral.ciudad}</TableCell>
                <TableCell>{personaMoral.estado}</TableCell>
                <TableCell>
                  <Badge
                    className={
                      personaMoral.estatus === "ACTIVA"
                        ? "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300"
                        : "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300"
                    }
                  >
                    {personaMoral.estatus}
                  </Badge>
                </TableCell>
                <TableCell>
                    <EditPersonaMoralDialog
                      personaMoral={personaMoral}
                      onSaved={reload}
                    />
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
