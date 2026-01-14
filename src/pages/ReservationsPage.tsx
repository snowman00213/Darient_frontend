import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { deleteReservation, fetchReservations } from "../lib/api";
import { getErrorMessage } from "../lib/apiClient";
import Alert from "../components/Alert";
import Pagination from "../components/Pagination";
import type { Reservation } from "../types";

function pickCustomer(r: Reservation) {
  return r.cliente ?? r.customer ?? "—";
}
function pickFrom(r: Reservation) {
  return r.desde ?? r.from ?? "—";
}
function pickTo(r: Reservation) {
  return r.hasta ?? r.to ?? "—";
}

export default function ReservationsPage() {
  const qc = useQueryClient();
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const q = useQuery({
    queryKey: ["reservas", page, pageSize],
    queryFn: () => fetchReservations({ page, pageSize }),
    keepPreviousData: true,
  });

  const del = useMutation({
    mutationFn: (id: string | number) => deleteReservation(id),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ["reservas"] });
    },
  });

  const rows = useMemo(() => q.data?.data ?? [], [q.data]);

  return (
    <div className="stack">
      <div className="row">
        <h1>Reservas</h1>
        <Link to="/reservas/nueva" className="btn primary">
          + Nueva
        </Link>
      </div>

      {q.isLoading && <div className="card">Loading reservations...</div>}
      {q.isError && <Alert title="Error" message={getErrorMessage(q.error)} />}

      {del.isError && (
        <Alert title="Delete failed" message={getErrorMessage(del.error)} />
      )}

      {q.data && (
        <>
          <div className="card">
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Cliente</th>
                  <th>Desde</th>
                  <th>Hasta</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={String(r.id)}>
                    <td>{String(r.id)}</td>
                    <td>{pickCustomer(r)}</td>
                    <td>{pickFrom(r)}</td>
                    <td>{pickTo(r)}</td>
                    <td style={{ textAlign: "right" }}>
                      <button
                        className="btn danger"
                        onClick={() => {
                          if (confirm("Delete this reservation?"))
                            del.mutate(r.id);
                        }}
                        disabled={del.isPending}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {rows.length === 0 && (
                  <tr>
                    <td colSpan={5} className="muted">
                      No reservations found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <Pagination
            page={q.data.page}
            pageSize={q.data.pageSize}
            total={q.data.total}
            onChange={setPage}
          />
        </>
      )}
    </div>
  );
}
