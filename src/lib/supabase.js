import { createClient } from '@supabase/supabase-js';

// Obtener las variables de entorno
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Crear y exportar el cliente de Supabase de forma segura
let supabaseClient = null;

try {
  if (supabaseUrl && supabaseAnonKey && supabaseUrl.trim() !== '' && supabaseAnonKey.trim() !== '') {
    supabaseClient = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: false, // No necesitamos persistir sesiones para solo guardar leads
      },
    });
  } else {
    // En desarrollo, mostrar advertencia
    if (import.meta.env.DEV) {
      console.warn(
        '⚠️ Supabase no está configurado correctamente. ' +
        'Por favor, configura VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en tu archivo .env'
      );
    }
  }
} catch (error) {
  console.error('Error al inicializar Supabase:', error);
  // En caso de error, supabaseClient será null
}

// Exportar el cliente (puede ser null si no está configurado)
export const supabase = supabaseClient;

