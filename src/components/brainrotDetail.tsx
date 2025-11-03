import type { Brainrot } from '../utils/brainrot';

interface Props {
  brainrot: Brainrot;
  onBack: () => void;
}

const BrainrotDetail = ({ brainrot, onBack }: Props) => {
  return (
    <div className="container my-5">
      <button 
        onClick={onBack} 
        className="btn btn-link text-decoration-none mb-4"
      >
        ← Volver
      </button>
      <div className="card shadow-lg">
        <div className="row g-0">
          <div className="col-md-6">
            <div 
              className="d-flex align-items-center justify-content-center p-5"
              style={{ 
                backgroundColor: '#f8f9fa',
                minHeight: '400px'
              }}
            >
              <img
                src={brainrot.imagen}
                alt={brainrot.nombre}
                className="img-fluid"
                style={{ maxHeight: '400px' }}
              />
            </div>
          </div>
          <div className="col-md-6">
            <div className="card-body p-5">
              <h1 className="fw-bold mb-4">{brainrot.nombre}</h1>
              <p className="text-muted mb-4">{brainrot.descripcion}</p>
              
              <div className="mb-4">
                <h5 className="fw-bold">Origen:</h5>
                <p className="text-muted">{brainrot.origen}</p>
              </div>
              
              <div className="mb-4">
                <h5 className="fw-bold">Popularidad:</h5>
                <p className="text-muted">{brainrot.popularidad}</p>
              </div>
              
              {brainrot.memes && brainrot.memes.length > 0 && (
                <div>
                  <h5 className="fw-bold mb-3">Memes populares:</h5>
                  <div className="d-flex flex-wrap gap-2">
                    {brainrot.memes.map((meme, idx) => (
                      <span key={idx} className="badge bg-primary fs-6 px-3 py-2">
                        {meme}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrainrotDetail;