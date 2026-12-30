import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogHeader,
  DialogContent,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import type { PersonaMoral, PersonaMoralForm, Representante } from "../types";
import { Field, FieldGroup } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

// service
import {
  getRepresentanteMoral,
  updatePersonaMoral,
  // setPersonaMoral,
} from "../service/arrendador.service";
import { SelectCustom } from "../../propiedades/components/SelectCustom";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const CARACTER_LIST = [
  { label: "Representante legal", value: "REPRESENTANTE_LEGAL" },
  { label: "Apoderado legal", value: "APODERADO_LEGAL" },
  { label: "Administrador", value: "ADMINISTRADOR" },
  { label: "Otro", value: "OTRO" },
];

export default function EditPersonaMoralDialog({
  personaMoral,
  onSaved,
}: {
  personaMoral: PersonaMoral;
  onSaved?: () => void | Promise<void>;
}) {
  const [representante, setRepresentante] = useState<Representante | null>(
    null,
  );
  const [caracter, setCaracter] = useState("");
  const [isActive, setIsActive] = useState(personaMoral.estatus === "ACTIVA");
  const [saving, setSaving] = useState(false);

  const handleCaracter = (value: string) => {
    setCaracter(value);
  };

  useEffect(() => {
    setIsActive(personaMoral.estatus === "ACTIVA");
  }, [personaMoral.estatus]);

  useEffect(() => {
    async function fetchRepre() {
      const repre = await getRepresentanteMoral(personaMoral.id);
      setRepresentante(repre);
      setCaracter(repre?.caracter ?? "");
    }

    fetchRepre();
  }, [personaMoral.id]);

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data: PersonaMoralForm = {
      razon_social: String(formData.get("razon_social") ?? ""),
      nombre_comercial: String(formData.get("nombre_comercial") ?? ""),
      rfc: String(formData.get("rfc") ?? ""),
      estado: String(formData.get("estado") ?? ""),
      ciudad: String(formData.get("ciudad") ?? ""),
      codigo_postal: String(formData.get("codigo_postal") ?? ""),
      correo: String(formData.get("correo") ?? ""),
      domicilio: String(formData.get("domicilio") ?? ""),
      telefono: String(formData.get("telefono") ?? ""),
    };

    const personaMoralIsActive: "ACTIVA" | "INACTIVA" = isActive
      ? "ACTIVA"
      : "INACTIVA";

    const personaMoralAndRepresentante = {
      personaMoral: data,
      representante: representante
        ? {
            ...representante,
            caracter,
          }
        : null,
      estatus: personaMoralIsActive,
    };

    setSaving(true);
    try {
      await updatePersonaMoral(personaMoralAndRepresentante, personaMoral.id);
      toast.success("Información actualizada correctamente.");
      await onSaved?.();
    } catch (error) {
      console.error(error);
      toast.error("No se pudo actualizar la información.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline">
          Editar
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-4xl">
        <form onSubmit={(e) => handleSave(e)} id="FormEditarArrendador">
          <DialogHeader className="mb-4">
            <DialogTitle>
              Editar Persona Moral - {personaMoral.nombre_comercial}
            </DialogTitle>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="razon_social">Razon social</Label>
              <Input
                id="razon_social"
                name="razon_social"
                defaultValue={personaMoral.razon_social}
              />
            </Field>
            <Field>
              <Label htmlFor="nombre_comercial">Nombre comercial</Label>
              <Input
                id="nombre_comercial"
                name="nombre_comercial"
                defaultValue={personaMoral.nombre_comercial}
              />
            </Field>
            <Field>
              <Label htmlFor="rfc">RFC</Label>
              <Input id="rfc" name="rfc" defaultValue={personaMoral.rfc} />
            </Field>
            <Field>
              <Label htmlFor="domicilio">Domicilio</Label>
              <Input
                id="domicilio"
                name="domicilio"
                defaultValue={personaMoral.domicilio}
              />
            </Field>
            <div className="flex gap-4">
              <Field>
                <Label htmlFor="ciudad">Ciudad</Label>
                <Input
                  id="ciudad"
                  name="ciudad"
                  defaultValue={personaMoral.ciudad}
                />
              </Field>
              <Field>
                <Label htmlFor="estado">Estado</Label>
                <Input
                  id="estado"
                  name="estado"
                  defaultValue={personaMoral.estado}
                />
              </Field>
            </div>
            <div className="flex gap-4">
              <Field>
                <Label htmlFor="codigo_postal">Código postal</Label>
                <Input
                  id="codigo_postal"
                  name="codigo_postal"
                  defaultValue={personaMoral.codigo_postal}
                />
              </Field>
              <Field>
                <Label htmlFor="telefono">Teléfono</Label>
                <Input
                  id="telefono"
                  name="telefono"
                  defaultValue={personaMoral.telefono}
                />
              </Field>
            </div>
            <div className="flex gap-4">
              <Field>
                <Label htmlFor="correo">Correo</Label>
                <Input
                  id="correo"
                  name="correo"
                  defaultValue={personaMoral.correo}
                />
              </Field>
              <Field className="flex items-center justify-between">
                <Label htmlFor="estatus">Arrendador activo</Label>
                <div className="flex items-center gap-2">
                  <Switch
                    id="estatus"
                    checked={isActive}
                    onCheckedChange={setIsActive}
                    disabled={saving}
                  />
                  <span>{isActive ? "Activo" : "Inactivo"}</span>
                </div>
              </Field>
            </div>
          </FieldGroup>
          <FieldGroup className="mt-4">
            <section
              aria-labelledby="titulo_representante"
              className="rounded-sm border border-neutral-200"
            >
              <header className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 px-3 py-2">
                <h2 id="titulo_representante" className="font-semibold">
                  Representante principal
                </h2>

                <div className="flex w-full items-center gap-2 sm:w-auto">
                  <label
                    htmlFor="caracter_representante"
                    className="text-sm text-gray-500"
                  >
                    Carácter
                  </label>
                  <div
                    className="flex-1 sm:w-48 sm:flex-none"
                    id="caracter_representante"
                  >
                    <SelectCustom
                      items={CARACTER_LIST}
                      placeholder="Selecciona una opción"
                      value={caracter}
                      onValueChange={handleCaracter}
                    />
                  </div>
                </div>
              </header>

              {representante !== null ? (
                <div className="space-y-3 p-3">
                  <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <dt className="text-sm text-gray-500">Nombre completo</dt>
                      <dd>{representante.nombre}</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-gray-500">Teléfono</dt>
                      <dd>{representante.telefono}</dd>
                    </div>
                    <div className="min-w-0">
                      <dt className="text-sm text-gray-500">Correo</dt>
                      <dd className="break-words">{representante.correo}</dd>
                    </div>
                  </dl>

                  <p className="text-xs text-gray-500">
                    El nombre y los datos de contacto pertenecen al registro de
                    la persona y se muestran únicamente para consulta.
                  </p>
                </div>
              ) : (
                <p className="text-center p-4 text-gray-600">
                  No se ha seleccionado un representante
                </p>
              )}
            </section>
          </FieldGroup>
        </form>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancelar</Button>
          </DialogClose>
          <Button type="submit" form="FormEditarArrendador" disabled={saving}>
            Guardar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
