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
      profiles: {
        Row: {
          id: string
          full_name: string | null
          role: 'ADMIN' | 'GESTOR' | 'PROFISSIONAL' | 'FINANCEIRO'
          unit_id: string | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['profiles']['Row'], 'created_at'>
        Update: Partial<Database['public']['Tables']['profiles']['Insert']>
      }
      children: {
        Row: {
          id: string
          name: string
          birth_date: string
          support_level: '1' | '2' | '3'
          status: 'ATIVO' | 'AGUARDANDO' | 'DESLIGADO'
          unit_id: string
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['children']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['children']['Insert']>
      }
      evolutions: {
        Row: {
          id: string
          child_id: string
          professional_id: string
          type: string
          note: string
          date: string
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['evolutions']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['evolutions']['Insert']>
      }
      transactions: {
        Row: {
          id: string
          description: string
          amount: number
          type: 'IN' | 'OUT'
          category: string
          unit_id: string
          date: string
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['transactions']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['transactions']['Insert']>
      }
    }
  }
}