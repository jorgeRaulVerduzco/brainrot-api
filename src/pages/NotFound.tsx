import { useNavigate } from "react-router";

const NotFound = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/");
  };

  return (
    <div className="container py-5 text-center">
      <h1 className="display-4 fw-bold">404 - Not Found</h1>
      <p className="lead text-muted">La página que buscas no existe.</p>
      <button className="btn btn-primary" onClick={handleGoHome}>
        Volver al inicio
      </button>
    </div>
  );
};

export default NotFound;
