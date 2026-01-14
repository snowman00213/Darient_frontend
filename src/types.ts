export type Space = {
  id: string | number;
  nombre?: string;
  name?: string;
  tipo?: string;
  type?: string;
  capacidad?: number;
  capacity?: number;
  descripcion?: string;
  description?: string;
};

export type Reservation = {
  id: string | number;
  espacioId?: string | number;
  spaceId?: string | number;
  cliente?: string;
  customer?: string;
  desde?: string; // ISO date-time or date
  hasta?: string;
  from?: string;
  to?: string;
};

export type Paginated<T> = {
  data: T[];
  page: number;
  pageSize: number;
  total: number;
};
