import { useCallback, useEffect, useState } from "react";
import { getPersonasMorales } from "../service/arrendador.service";
import type { PersonaMoral } from "../types";

export default function usePersonasMorales() {
  const [personasMorales, setPersonasMorales] = useState<PersonaMoral[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const listaPersonasMorales = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getPersonasMorales();
      setPersonasMorales(response);
    } catch (error: unknown) {
      console.error(error);
      setError("Error al obtener las personas morales");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    listaPersonasMorales();
  }, [getPersonasMorales]);

  return { personasMorales, loading, error, reload: listaPersonasMorales };
}
