import { api } from "./apiClient";
import type { Space, Reservation, Paginated } from "../types";

export async function fetchSpaces(): Promise<Space[]> {
  const res = await api.get("/espacios");
  // Accept both {data: [...]} or [...]
  return Array.isArray(res.data) ? res.data : res.data?.data ?? [];
}

export async function fetchSpaceById(id: string): Promise<Space> {
  const res = await api.get(`/espacios/${id}`);
  return res.data?.data ?? res.data;
}

export async function fetchReservations(params: {
  page: number;
  pageSize: number;
}): Promise<Paginated<Reservation>> {
  const res = await api.get("/reservas", { params });
  // If backend returns {data, page, pageSize, total}
  if (res.data?.data && typeof res.data?.page === "number") return res.data;

  // If backend returns array only, fake pagination:
  const list: Reservation[] = Array.isArray(res.data)
    ? res.data
    : res.data?.data ?? [];
  const start = (params.page - 1) * params.pageSize;
  const end = start + params.pageSize;
  return {
    data: list.slice(start, end),
    page: params.page,
    pageSize: params.pageSize,
    total: list.length,
  };
}

export type CreateReservationInput = {
  espacioId: string | number;
  cliente: string;
  desde: string;
  hasta: string;
};

export async function createReservation(
  input: CreateReservationInput
): Promise<Reservation> {
  const res = await api.post("/reservas", input);
  return res.data?.data ?? res.data;
}

export async function deleteReservation(id: string | number): Promise<void> {
  await api.delete(`/reservas/${id}`);
}

// Bonus: telemetry (guessing endpoint; adjust if backend guide differs)
export async function fetchTelemetry(): Promise<any> {
  const res = await api.get("/telemetria");
  return res.data?.data ?? res.data;
}
