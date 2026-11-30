import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { API_BASE_URL, simpanAuth } from '../utils/auth';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 429) {
          throw new Error('Terlalu banyak percobaan login. Coba lagi dalam 1 menit.');
        }
        throw new Error(
          Array.isArray(data.message) ? data.message.join(', ') : data.message || 'Login gagal',
        );
      }

      simpanAuth(data.accessToken, data.user);
      navigate('/');
      window.location.reload();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <h3 className="card-title fw-bold mb-1">Masuk ke TradeHub</h3>
              <p className="text-muted small mb-4">
                Login untuk menambah, mengubah, atau menghapus barang jualan.
              </p>

              {error && (
                <div className="alert alert-danger py-2 small" role="alert">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@gmail.com"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan password"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary w-100 fw-semibold"
                >
                  {loading ? 'Memproses...' : 'Masuk'}
                </button>
              </form>

              <p className="text-center small text-muted mt-3 mb-0">
                Belum punya akun? <Link to="/register">Daftar sekarang</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}