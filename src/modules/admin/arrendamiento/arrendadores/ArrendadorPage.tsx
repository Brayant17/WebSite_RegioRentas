import PersonasMoralesTable from "./components/PersonasMoralesTable";
import usePersonasMoreales from "./hooks/usePersonasMorales";
import { Toaster } from "@/components/ui/sonner";

export default function ArrendadorPage() {
  const { personasMorales, loading } = usePersonasMoreales();

  return (
    <div className="flex flex-col gap-4">
      <div>
        <Toaster />
        <h2 className="mb-3">Personas Morales</h2>
        <PersonasMoralesTable />
      </div>
    </div>
  );
}
