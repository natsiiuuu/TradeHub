import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ambilUser, hapusAuth } from '../utils/auth';

export default function Navbar() {
  const navigate = useNavigate();
  const user = ambilUser();

  const handleLogout = () => {
    hapusAuth();
    navigate('/login');
    window.location.reload();
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-tradehub sticky-top shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/">
          <i className="bi bi-shop"></i>
          <span>TradeHub</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link" to="/" end>
                Beranda
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/barang">
                Semua Barang
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/jual">
                Jual Barang
              </NavLink>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-2">
            {user ? (
              <>
                <span className="text-white small me-2">
                  <i className="bi bi-person-circle me-1"></i>
                  Halo, <strong>{user.nama}</strong>
                </span>
                <button
                  onClick={handleLogout}
                  className="btn btn-danger btn-sm fw-semibold"
                >
                  <i className="bi bi-box-arrow-right me-1"></i>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline-light btn-sm fw-semibold">
                  Masuk
                </Link>
                <Link to="/register" className="btn btn-light text-primary btn-sm fw-semibold">
                  Daftar
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}