import { useEffect, useState } from 'react';
import type { Stats } from '../utils/stats';
import { apiService } from '../services/brainrot.service';

const StatsPage = () => {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await apiService.getStats();

        if (!data || data.success === false) {
          throw new Error(data?.message || 'No se pudo obtener la información de estadísticas.');
        }

        setStats(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-3 text-muted">Cargando estadísticas...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger text-center">
          <strong>Error:</strong> {error}
        </div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="container py-5">
        <div className="alert alert-warning text-center">
          No se encontraron estadísticas disponibles.
        </div>
      </div>
    );
  }

  const seriesCount = stats.origenes?.length ?? 0;
  const nivelesCount = stats.nivelesPopularidad?.length ?? 0;
  const promedioPorSerie = seriesCount === 0 ? 0 : stats.totalPersonajes / seriesCount;

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h1 className="display-4 fw-bold mb-3">📊 Estadísticas de Brainrot</h1>
          <p className="lead text-muted">Análisis general de personajes y popularidad</p>
        </div>

        <div className="row g-4">
          <div className="col-12 col-md-6">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body text-center py-5">
                <h5 className="card-title text-muted mb-3">Total de Personajes</h5>
                <p className="display-1 fw-bold text-primary mb-0">{stats.totalPersonajes}</p>
                <p className="text-muted mt-2">personajes registrados</p>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body text-center py-5">
                <h5 className="card-title text-muted mb-3">Total de Memes</h5>
                <p className="display-3 fw-bold text-success mb-0">{stats.totalMemes}</p>
                <p className="text-muted mt-2">memes relacionados</p>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <h5 className="card-title fw-bold mb-4">📺 Orígenes / Series</h5>
                <p className="text-muted mb-3">Total: {seriesCount}</p>
                {stats.origenes?.length ? (
                  stats.origenes.map((origen, i) => (
                    <div key={i} className="d-flex justify-content-between border-bottom py-1">
                      <span>{origen}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-muted">No hay orgenes registrados.</p>
                )}
                <small className="text-muted d-block mt-3">
                  Promedio de personajes por serie: {promedioPorSerie.toFixed(1)}
                </small>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <h5 className="card-title fw-bold mb-4">⭐ Niveles de Popularidad</h5>
                <p className="text-muted mb-3">Total: {nivelesCount}</p>
                {stats.nivelesPopularidad?.length ? (
                  stats.nivelesPopularidad.map((nivel, i) => (
                    <div key={i} className="d-flex justify-content-between border-bottom py-1">
                      <span>{nivel}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-muted">No hay niveles registrados.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsPage;
