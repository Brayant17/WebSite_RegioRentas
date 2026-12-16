import { supabase } from "@/lib/supabaseClient";
import type { CreateApplicationDTO } from "@/modules/arrendamiento/dtos/create-application-dto";
import type { ResultadoConsulta } from "../types/checkFolio.type";

export interface SolicitudResponse {
  message: string,
  data: {
    id: string,
    persona_id: string,
    folio: string
  };
  notification: {
    status: string;
  }
}
export class SolicitudRepository {
  async createApplication(
    application: CreateApplicationDTO,
  ): Promise<SolicitudResponse> {
    const { data, error } = await supabase.functions.invoke("crear-solicitud", {
      body: application,
    });

    if (error) {
      console.log(error);
      throw new Error(error.message);
    }

    return data as SolicitudResponse;
  }
}

export async function checkSatusByFolio(
  folio: string,
): Promise<ResultadoConsulta> {
  const { data, error } = await supabase.rpc("check_status_solicitud", {
    p_folio: folio,
  });

  if (error) {
    throw error;
  }

  return data;
}

export async function emailNotificationAdminsSolicitud(folio: string) {
  const { data, error } = await supabase.functions.invoke(
    "notification-admin",
    {
      body: { folio: folio },
    },
  );

  if (error) {
    console.error("Error:", error);
    console.error("Context:", error.context);

    if (error.context instanceof Response) {
      console.error(
        "Error header:",
        error.context.headers.get("x-supabase-server-error"),
      );

      console.error(
        "Response body:",
        await error.context.clone().text(),
      );
    }

    throw error;
  }

  console.log("Respuesta:", data);

  return data;
}
