import PersonasMoralesTable from "./components/PersonasMoralesTable";
import usePersonasMoreales from "./hooks/usePersonasMorales";

export default function ArrendadorPage() {
  const { personasMorales, loading } = usePersonasMoreales();

  return (
    <>
      <PersonasMoralesTable />
    </>
  );
}
