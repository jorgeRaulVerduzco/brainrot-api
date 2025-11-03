import type { Brainrot } from "../utils/brainrot";
import type { Stats } from "../utils/stats";

const API_BASE = 'https://tralalero-api.vercel.app/api';

interface ApiResponse<T> {
  success: boolean;
  data: T;
  total?: number;
  message: string;
}

export const apiService = {
  getPersonajes: async (): Promise<Brainrot[]> => {
    const res = await fetch(`${API_BASE}/personajes`);
    
    if (!res.ok) {
      console.error('Error al obtener personajes');
      return [];
    }
    
    const apiResponse: ApiResponse<Brainrot[]> = await res.json();
    console.log('Respuesta completa de la API:', apiResponse); // DEBUG
    return apiResponse.data || [];
  },
  
  getPersonajeById: async (id: number): Promise<Brainrot | null> => {
    const res = await fetch(`${API_BASE}/personajes/${id}`);
    
    if (!res.ok) {
      console.error(`Error al obtener personaje ${id}`);
      return null;
    }
    
    const apiResponse: ApiResponse<Brainrot> = await res.json();
    return apiResponse.data || null;
  },
  
  searchPersonajes: async (nombre: string): Promise<Brainrot[]> => {
    const res = await fetch(`${API_BASE}/personajes/search/${nombre}`);
    
    if (!res.ok) {
      console.error('Error en búsqueda');
      return [];
    }
    
    const apiResponse: ApiResponse<Brainrot[]> = await res.json();
    return apiResponse.data || [];
  },


getStats: async (): Promise<Stats | any | null> => {
  try {
    const res = await fetch(`${API_BASE}/stats`);
    const body = await res.json().catch(() => null);
    console.log('[getStats] status:', res.status, 'body:', body);

    if (!res.ok) {
      // la API respondió con error HTTP
      return body ?? null;
    }

    // Si la API usa el formato { success: true, data: {...} }
    if (body && typeof body === 'object' && body.success === true && body.data) {
      return body.data as Stats;
    }

    // si la estructura es distinta, devolvemos lo que haya para debug
    return body ?? null;
  } catch (err) {
    console.error('[getStats] fetch error:', err);
    return null;
  }
}
};