import { supabase } from "@/lib/supabase";

/**
 * Verifica se a conexão com o Supabase está ativa tentando uma consulta simples.
 * @returns Promise<boolean> true se conectado, false caso contrário.
 */
export const checkSupabaseConnection = async (): Promise<boolean> => {
  try {
    // Tentamos selecionar apenas um ID da tabela children para validar a conexão
    const { error } = await supabase.from('children').select('id').limit(1);
    
    if (error) {
      console.error("Erro na verificação do banco:", error.message);
      return false;
    }
    
    return true;
  } catch (err) {
    console.error("Falha crítica ao conectar no Supabase:", err);
    return false;
  }
};