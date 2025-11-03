import { useEffect, useState } from "react";
import type { Brainrot } from "../utils/brainrot";
import { apiService } from "../services/brainrot.service";

export const useFetch = () => {
  const [brainrots, setBrainrot] = useState<Brainrot[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPersonajes = async () => {
      try {
        const data = await apiService.getPersonajes();
        console.log('Datos recibidos de la API:', data); // DEBUG
        setBrainrot(data);
      } catch (err) {
        console.error('Error completo:', err); // DEBUG
        setError('Error al cargar personajes');
      } finally {
        setLoading(false);
      }
    };
    fetchPersonajes();
  }, []);

  console.log('Estado de brainrots:', brainrots); // DEBUG
  console.log('Estado de loading:', loading); // DEBUG
  console.log('Estado de error:', error); // DEBUG

  return { brainrots, loading, error };
};