import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { fetchSpaces } from "../lib/api";
import { getErrorMessage } from "../lib/apiClient";
import Alert from "../components/Alert";
import type { Space } from "../types";

function pickName(s: Space) {
  return s.nombre ?? s.name ?? `Espacio #${s.id}`;
}

export default function SpacesPage() {
  const q = useQuery({
    queryKey: ["spaces"],
    queryFn: fetchSpaces,
  });

  if (q.isLoading) return <div className="card">Loading spaces...</div>;
  if (q.isError)
    return <Alert title="Error" message={getErrorMessage(q.error)} />;

  return (
    <div className="stack">
      <h1>Espacios</h1>

      <div className="grid">
        {q.data!.map((s) => (
          <Link
            key={String(s.id)}
            to={`/espacios/${s.id}`}
            className="card link-card"
          >
            <div className="card-title">{pickName(s)}</div>
            <div className="muted">
              Tipo: {s.tipo ?? s.type ?? "—"} · Capacidad:{" "}
              {s.capacidad ?? s.capacity ?? "—"}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
