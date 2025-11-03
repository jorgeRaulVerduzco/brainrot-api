import { useState, useEffect } from 'react';
import type { Brainrot } from '../utils/brainrot';
import { useFetch } from '../hooks/useFetch';
import { apiService } from '../services/brainrot.service';
import SearchBar from '../components/SearchBar';
import BrainrotCard from '../components/BrainrotCard';

const HomePage = () => {
  const { brainrots, loading, error } = useFetch();
  const [filteredBrainrots, setFilteredBrainrots] = useState<Brainrot[]>([]);

  useEffect(() => {
    setFilteredBrainrots(brainrots);
  }, [brainrots]);

  const handleSearch = async (term: string) => {
    if (!term.trim()) {
      setFilteredBrainrots(brainrots);
      return;
    }
    try {
      const results = await apiService.searchPersonajes(term);
      setFilteredBrainrots(results);
    } catch (err) {
      console.error('Error en búsqueda');
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
        <p className="mt-3 text-muted">Cargando personajes...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  return (
    <div className="bg-light min-vh-100 py-4">
      <div className="container">
        <div className="text-center mb-5">
          <h1 className="display-4 fw-bold mb-3">Personajes de Brainrot</h1>
          <p className="lead text-muted">Los personajes más populares de internet</p>
        </div>

        <SearchBar onSearch={handleSearch} />

        <div className="row g-4">
          {filteredBrainrots.map((brainrot) => (
            <div key={brainrot.id} className="col-12 col-md-6 col-lg-4">
              <BrainrotCard brainrot={brainrot} />
            </div>
          ))}
        </div>

        {filteredBrainrots.length === 0 && (
          <div className="text-center py-5">
            <p className="text-muted fs-5">No se encontraron personajes</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;