export interface Product {
  id: number;
  Nombre: string;
  Unidades: string;
  created_at: string;
  calidad: string | null;
  ubicacion: string | null;
}

export interface ProductFormData {
  Nombre: string;
  Unidades: string;
  calidad?: string | null;
  ubicacion?: string | null;
}

export interface DashboardStats {
  totalProducts: number;
}

export type FilterType = 'all';

export interface FilterState {
  type: FilterType;
  search: string;
}
