import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL, getAuthHeaders } from '../utils/auth';

// Hanya meminta draf ke backend lalu menyerahkannya ke form lewat onDraf.
export default function IsiDenganAi({ onDraf }) {
  const navigate = useNavigate();
  const [teks, setTeks] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleBuatDraf = async () => {
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/ai/draf-barang`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ teks }),
      });

      const data = await response.json();

      if (response.status === 401) {
        alert('Unauthorized (401): Anda harus login terlebih dahulu untuk memakai fitur AI.');
        navigate('/login');
        return;
      }

      if (!response.ok) {
        if (response.status === 429) {
          throw new Error('Terlalu sering meminta draf. Coba lagi dalam 1 menit.');
        }
        throw new Error(
          Array.isArray(data.message) ? data.message.join(', ') : data.message || 'Gagal membuat draf',
        );
      }

      onDraf(data);
    } catch (err) {
      setError(
        err instanceof TypeError
          ? 'Tidak dapat terhubung ke server. Silakan isi form secara manual.'
          : err.message,
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card border-primary-subtle mb-4">
      <div className="card-body">
        <h5 className="card-title fw-bold">
          <i className="bi bi-stars me-1"></i> Isi form dengan AI
        </h5>
        <label htmlFor="teks-iklan" className="form-label small text-muted">
          Tempel teks iklanmu, AI akan membuat draf isian form. Teks dikirim ke layanan AI pihak
          ketiga, jadi jangan sertakan data pribadi.
        </label>
        <textarea
          id="teks-iklan"
          className="form-control mb-2"
          rows={3}
          maxLength={1000}
          value={teks}
          onChange={(e) => setTeks(e.target.value)}
          placeholder="Contoh: Dijual headset gaming, masih mulus, lengkap sama dus. 150rb nego, COD Dayeuhkolot."
        />

        {error && (
          <div className="alert alert-danger py-2 small" role="alert">
            {error}
          </div>
        )}

        <button
          type="button"
          className="btn btn-outline-primary fw-semibold"
          onClick={handleBuatDraf}
          disabled={loading || teks.trim().length < 10}
        >
          {loading ? 'Membuat draf...' : 'Buat Draf'}
        </button>
      </div>
    </div>
  );
}
