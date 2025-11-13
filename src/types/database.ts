export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      Materiales: {
        Row: {
          id: number
          Nombre: string
          Unidades: string
          created_at: string
          calidad: string | null
          ubicacion: string | null
        }
        Insert: {
          id?: number
          Nombre: string
          Unidades: string
          created_at?: string
          calidad?: string | null
          ubicacion?: string | null
        }
        Update: {
          id?: number
          Nombre?: string
          Unidades?: string
          created_at?: string
          calidad?: string | null
          ubicacion?: string | null
        }
      }
    }
  }
}
