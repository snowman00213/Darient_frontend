import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { fetchSpaceById } from "../lib/api";
import { getErrorMessage } from "../lib/apiClient";
import Alert from "../components/Alert";
import type { Space } from "../types";

function pickName(s: Space) {
  return s.nombre ?? s.name ?? `Espacio #${s.id}`;
}

export default function SpaceDetailsPage() {
  const { id } = useParams();
  const q = useQuery({
    queryKey: ["space", id],
    queryFn: () => fetchSpaceById(id!),
    enabled: !!id,
  });

  if (q.isLoading) return <div className="card">Loading space...</div>;
  if (q.isError)
    return <Alert title="Error" message={getErrorMessage(q.error)} />;

  const s = q.data!;
  return (
    <div className="stack">
      <div className="row">
        <h1>{pickName(s)}</h1>
        <Link to="/espacios" className="btn">
          Back
        </Link>
      </div>

      <div className="card">
        <div>
          <b>ID:</b> {String(s.id)}
        </div>
        <div>
          <b>Tipo:</b> {s.tipo ?? s.type ?? "—"}
        </div>
        <div>
          <b>Capacidad:</b> {s.capacidad ?? s.capacity ?? "—"}
        </div>
        <div style={{ marginTop: 8 }}>
          <b>Descripción:</b> {s.descripcion ?? s.description ?? "—"}
        </div>
      </div>
    </div>
  );
}
