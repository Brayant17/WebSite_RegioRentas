import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  UserRound,
  BriefcaseBusiness,
  Users,
  Contact,
  Files,
  CalendarDays,
  Mail,
  Phone,
  MapPin,
  Building2,
  Wallet,
  UserRoundCheck,
  FileCheck,
  FileWarning,
  CheckCircle2,
  ArrowLeft,
  Send,
  Pencil,
} from "lucide-react";

import { useState } from "react";
import { Spinner } from "@/components/ui/spinner";
import { useRentalStore } from "@/modules/arrendamiento/stores/rentalStore";
import { RENTAL_DOCUMENTS } from "@/modules/arrendamiento/constants/rentalDocuments";
import { saveSolicitud } from "@/modules/arrendamiento/services/solicitud.service";
import { HasGuarantor } from "@/modules/arrendamiento/types/rental";

function SectionCard({
  title,
  icon: Icon,
  onEdit,
  children,
}: {
  title: string;
  icon: React.ElementType;
  onEdit?: () => void;
  children: React.ReactNode;
}) {
  return (
    <Card className="shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-primary/10 p-2">
            <Icon className="h-5 w-5 text-primary" />
          </div>
          <CardTitle className="text-base font-semibold">{title}</CardTitle>
        </div>

        {onEdit && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onEdit}
            className="gap-2 text-muted-foreground"
          >
            <Pencil className="h-4 w-4" />
            Editar
          </Button>
        )}
      </CardHeader>

      <CardContent>{children}</CardContent>
    </Card>
  );
}

function InfoItem({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value?: string | null;
  icon?: React.ElementType;
}) {
  return (
    <div className="min-w-0 space-y-1">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <div className="flex items-start gap-2">
        {Icon && (
          <Icon className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
        )}
        <p className="break-words text-sm font-medium">
          {value?.trim() || "No especificado"}
        </p>
      </div>
    </div>
  );
}

export default function SummaryStep() {
  const [loading, setLoading] = useState(false);

  const { application, previousStep, goToStep, updateFolio } = useRentalStore();

  const { personal, employment, guarantor } = application;

  const hasGuarantor = guarantor.hasGuarantor === HasGuarantor.Si;

  const visibleDocuments = RENTAL_DOCUMENTS.filter(
    (document) => !document.isGuarantorDocument || hasGuarantor,
  );

  const uploadedDocuments = visibleDocuments.filter(
    (document) => application.documents[document.name]?.name,
  );

  const missingDocuments = visibleDocuments.length - uploadedDocuments.length;

  const formatDate = (date: string) => {
    if (!date) return "No especificada";

    return new Date(`${date}T12:00:00`).toLocaleDateString("es-MX", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
    }).format(amount || 0);

  const handleSubmit = async () => {
    setLoading(true);

    try {
      const response = await saveSolicitud(application);
      updateFolio(response.data.folio);
      goToStep(8);
    } catch (error) {
      goToStep(9);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Solicitud de arrendamiento</span>
          <span>/</span>
          <span className="text-foreground">Revisión final</span>
        </div>

        <h2 className="text-2xl font-bold tracking-tight">
          Revisa tu información
        </h2>

        <p className="max-w-2xl text-sm text-muted-foreground">
          Verifica que todos tus datos sean correctos y que hayas adjuntado los
          documentos necesarios antes de enviar tu solicitud.
        </p>
      </div>

      {/* Datos personales */}
      <SectionCard title="Datos personales" icon={UserRound}>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <InfoItem
            label="Nombre completo"
            value={`${personal.firstName} ${personal.paternalLastName} ${personal.maternalLastName}`}
          />
          <InfoItem
            label="Correo electrónico"
            value={personal.email}
            icon={Mail}
          />
          <InfoItem label="Teléfono" value={personal.phone} icon={Phone} />
          <InfoItem label="Dirección" value={personal.address} icon={MapPin} />
          <InfoItem
            label="Fecha estimada de ocupación"
            value={formatDate(application.ocupationDate)}
            icon={CalendarDays}
          />
        </div>
      </SectionCard>

      {/* Información laboral */}
      <SectionCard title="Información laboral" icon={BriefcaseBusiness}>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <InfoItem
            label="Empresa"
            value={employment.company}
            icon={Building2}
          />
          <InfoItem label="Puesto" value={employment.position} />
          <InfoItem
            label="Ingreso mensual"
            value={formatCurrency(employment.monthlyIncome)}
            icon={Wallet}
          />
          <InfoItem label="Supervisor" value={employment.supervisorName} />
          <InfoItem
            label="Teléfono de la empresa"
            value={employment.phoneCompany}
            icon={Phone}
          />
        </div>
      </SectionCard>

      {/* Fiador */}
      <SectionCard title="Información del fiador" icon={Users}>
        {hasGuarantor ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <InfoItem
              label="Nombre completo"
              value={`${guarantor.firstName} ${guarantor.paternalLastName} ${guarantor.maternalLastName}`}
            />
            <InfoItem
              label="Correo electrónico"
              value={guarantor.email}
              icon={Mail}
            />
            <InfoItem label="Teléfono" value={guarantor.phone} icon={Phone} />
            <InfoItem label="Parentesco" value={guarantor.relationship} />
            <InfoItem
              label="Dirección"
              value={guarantor.address}
              icon={MapPin}
            />
          </div>
        ) : (
          <div className="flex items-center gap-3 rounded-lg bg-muted/50 p-4">
            <UserRoundCheck className="h-5 w-5 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              La solicitud no cuenta con fiador.
            </p>
          </div>
        )}
      </SectionCard>

      {/* Referencias */}
      <SectionCard title="Referencias personales" icon={Contact}>
        {application.references.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {application.references.map((reference, index) => (
              <div key={index} className="rounded-lg border bg-muted/20 p-4">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-sm font-semibold">
                    Referencia {index + 1}
                  </p>
                  <Badge variant="outline">Personal</Badge>
                </div>

                <div className="space-y-3">
                  <InfoItem label="Nombre" value={reference.fullName} />
                  <InfoItem
                    label="Teléfono"
                    value={reference.phone}
                    icon={Phone}
                  />
                  <InfoItem label="Parentesco" value={reference.relationship} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            No hay referencias registradas.
          </p>
        )}
      </SectionCard>

      {/* Documentos */}
      <SectionCard title="Documentación" icon={Files}>
        <div className="space-y-3">
          {visibleDocuments.map((document) => {
            const fileName = application.documents[document.name]?.name;

            return (
              <div
                key={document.name}
                className="flex flex-col gap-3 rounded-lg border p-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-center gap-3">
                  {fileName ? (
                    <FileCheck className="h-5 w-5 shrink-0 text-green-600" />
                  ) : (
                    <FileWarning className="h-5 w-5 shrink-0 text-amber-600" />
                  )}

                  <div className="min-w-0">
                    <p className="text-sm font-medium">{document.label}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {fileName || "No se ha cargado ningún archivo"}
                    </p>
                  </div>
                </div>

                <Badge
                  variant="outline"
                  className={
                    fileName
                      ? "w-fit border-green-200 bg-green-50 text-green-700"
                      : "w-fit border-amber-200 bg-amber-50 text-amber-700"
                  }
                >
                  {fileName ? "Cargado" : "Pendiente"}
                </Badge>
              </div>
            );
          })}
        </div>
      </SectionCard>

      {/* Confirmación */}
      <Card className="border-primary/20 bg-primary/[0.03] shadow-sm">
        <CardContent className="flex gap-3 p-5">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <div className="space-y-1">
            <p className="font-semibold">¿Todo está correcto?</p>
            <p className="text-sm text-muted-foreground">
              Al enviar tu solicitud, la información será remitida para su
              revisión. Una vez enviada, podrás consultar el estado de tu
              solicitud.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Acciones */}
      <div className="flex flex-col-reverse justify-between gap-3 border-t pt-5 sm:flex-row">
        <Button
          variant="outline"
          onClick={previousStep}
          disabled={loading}
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Regresar
        </Button>

        <Button onClick={handleSubmit} disabled={loading} className="gap-2">
          {loading ? (
            <>
              <Spinner data-icon="inline-start" />
              Enviando solicitud...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Enviar solicitud
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
