import { Link } from 'react-router';
import type { Brainrot } from '../utils/brainrot';

interface Props {
  brainrot: Brainrot;
}

const BrainrotCard = ({ brainrot }: Props) => {
  return (
    <div className="card h-100 shadow-sm">
      <div 
        className="d-flex align-items-center justify-content-center p-4"
        style={{ 
          backgroundColor: '#f8f9fa',
          aspectRatio: '1/1'
        }}
      >
        <img 
          src={brainrot.imagen} 
          alt={brainrot.nombre}
          className="img-fluid"
          style={{ 
            maxWidth: '100%',
            maxHeight: '100%',
            objectFit: 'contain'
          }}
        />
      </div>
      <div className="card-body">
        <h5 className="card-title fw-bold">{brainrot.nombre}</h5>
        <p className="card-text text-muted small">{brainrot.descripcion}</p>
        {brainrot.serie && (
          <span className="badge bg-dark mb-3">{brainrot.serie}</span>
        )}
        <div className="d-grid">
          <Link to={`/personaje/${brainrot.id}`} className="btn btn-primary">
            Ver detalles
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BrainrotCard;