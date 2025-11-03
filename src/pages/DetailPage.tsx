import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import type { Brainrot } from '../utils/brainrot';
import { apiService } from '../services/brainrot.service';
import BrainrotDetail from '../components/brainrotDetail';

const DetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [brainrot, setBrainrot] = useState<Brainrot | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBrainrot = async () => {
      if (!id) return;
      
      try {
        const data = await apiService.getPersonajeById(Number(id));
        if (data) {
          setBrainrot(data);
        } else {
          navigate('/');
        }
      } catch (err) {
        console.error('Error al cargar personaje');
        navigate('/');
      } finally {
        setLoading(false);
      }
    };

    fetchBrainrot();
  }, [id, navigate]);

  const handleBack = () => {
    navigate('/');
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
        <p className="mt-3 text-muted">Cargando personaje...</p>
      </div>
    );
  }

  if (!brainrot) {
    return null;
  }

  return <BrainrotDetail brainrot={brainrot} onBack={handleBack} />;
};

export default DetailPage;