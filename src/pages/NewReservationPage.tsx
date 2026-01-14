import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { createReservation, fetchSpaces } from "../lib/api";
import { getErrorMessage } from "../lib/apiClient";
import Alert from "../components/Alert";
import type { Space } from "../types";

function pickName(s: Space) {
  return s.nombre ?? s.name ?? `Espacio #${s.id}`;
}

export default function NewReservationPage() {
  const qc = useQueryClient();
  const nav = useNavigate();

  const spacesQ = useQuery({ queryKey: ["spaces"], queryFn: fetchSpaces });

  const [espacioId, setEspacioId] = useState<string>("");
  const [cliente, setCliente] = useState("");
  const [desde, setDesde] = useState("");
  const [hasta, setHasta] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);

  const canSubmit = useMemo(() => {
    return espacioId && cliente.trim() && desde && hasta;
  }, [espacioId, cliente, desde, hasta]);

  const mutation = useMutation({
    mutationFn: () =>
      createReservation({
        espacioId,
        cliente: cliente.trim(),
        // send ISO-like strings
        desde,
        hasta,
      }),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ["reservas"] });
      nav("/reservas");
    },
  });

  function validate(): string | null {
    if (!espacioId) return "Select a space.";
    if (!cliente.trim()) return "Customer name is required.";
    if (!desde) return "Start date/time is required.";
    if (!hasta) return "End date/time is required.";
    if (new Date(hasta).getTime() <= new Date(desde).getTime())
      return "`Hasta` must be after `Desde`.";
    return null;
  }

  return (
    <div className="stack">
      <h1>Nueva reserva</h1>

      {spacesQ.isError && (
        <Alert
          title="Error loading spaces"
          message={getErrorMessage(spacesQ.error)}
        />
      )}
      {mutation.isError && (
        <Alert
          title="Create failed"
          message={getErrorMessage(mutation.error)}
        />
      )}
      {localError && <Alert title="Validation" message={localError} />}

      <div className="card">
        <div className="form">
          <label>
            Espacio
            <select
              value={espacioId}
              onChange={(e) => setEspacioId(e.target.value)}
            >
              <option value="">-- Select --</option>
              {(spacesQ.data ?? []).map((s) => (
                <option key={String(s.id)} value={String(s.id)}>
                  {pickName(s)}
                </option>
              ))}
            </select>
          </label>

          <label>
            Cliente
            <input
              value={cliente}
              onChange={(e) => setCliente(e.target.value)}
              placeholder="Nombre del cliente"
            />
          </label>

          <label>
            Desde
            <input
              type="datetime-local"
              value={desde}
              onChange={(e) => setDesde(e.target.value)}
            />
          </label>

          <label>
            Hasta
            <input
              type="datetime-local"
              value={hasta}
              onChange={(e) => setHasta(e.target.value)}
            />
          </label>

          <div className="row">
            <button
              className="btn primary"
              disabled={!canSubmit || mutation.isPending}
              onClick={() => {
                const err = validate();
                setLocalError(err);
                if (!err) mutation.mutate();
              }}
            >
              {mutation.isPending ? "Saving..." : "Create"}
            </button>
            <button
              className="btn"
              onClick={() => nav(-1)}
              disabled={mutation.isPending}
            >
              Cancel
            </button>
          </div>

          <div className="muted" style={{ marginTop: 8 }}>
            If your backend expects different field names (spaceId/from/to),
            change them in <code>src/lib/api.ts</code>.
          </div>
        </div>
      </div>
    </div>
  );
}
