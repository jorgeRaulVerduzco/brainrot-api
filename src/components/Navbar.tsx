import { NavLink } from 'react-router';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm border-bottom">
      <div className="container">
        <NavLink 
          to="/" 
          className="navbar-brand text-decoration-none fw-bold text-dark"
        >
          BrainrotPedia
        </NavLink>
        <div className="navbar-nav ms-auto">
          <NavLink
            to="/"
            className={({ isActive }) => 
              `nav-link text-decoration-none me-3 ${isActive ? 'active fw-semibold' : ''}`
            }
          >
            Inicio
          </NavLink>
          <NavLink
            to="/stats"
            className={({ isActive }) => 
              `nav-link text-decoration-none ${isActive ? 'active fw-semibold' : ''}`
            }
          >
            📊 Estadísticas
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;