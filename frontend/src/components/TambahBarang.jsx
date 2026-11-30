import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL, getAuthHeaders } from '../utils/auth';

export default function TambahBarang() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nama: '',
    harga: '',
    kategori: 'Elektronik',
    kondisi: 'Bekas - Mulus',
    lokasiCod: '',
    kontak: '',
    deskripsi: '',
    gambar: '/images/headset.jpg',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const payload = {
        ...formData,
        harga: Number(formData.harga),
      };

      const response = await fetch(`${API_BASE_URL}/barang`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.status === 401) {
        alert('Unauthorized (401): Anda harus login terlebih dahulu untuk menambah barang.');
        navigate('/login');
        return;
      }

      if (!response.ok) {
        throw new Error(
          Array.isArray(data.message) ? data.message.join(', ') : data.message || 'Gagal menambah barang',
        );
      }

      alert('Barang berhasil ditambahkan!');
      navigate('/barang');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow-md border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-800 mb-1">Tambah Barang Jualan</h2>
      <p className="text-sm text-gray-500 mb-6">
        Endpoint privat (<code className="text-blue-600">POST /barang</code>) &mdash; memerlukan token JWT.
      </p>

      {error && (
        <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-600 text-sm border border-red-200">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nama Barang</label>
          <input
            type="text"
            name="nama"
            required
            value={formData.nama}
            onChange={handleChange}
            placeholder="Contoh: Kalkulator Scientific Casio fx-991EX"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Harga (Rp)</label>
            <input
              type="number"
              name="harga"
              required
              min={0}
              value={formData.harga}
              onChange={handleChange}
              placeholder="150000"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
            <select
              name="kategori"
              value={formData.kategori}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Elektronik">Elektronik</option>
              <option value="Buku & Alat Tulis">Buku & Alat Tulis</option>
              <option value="Fashion">Fashion</option>
              <option value="Perlengkapan Kos">Perlengkapan Kos</option>
              <option value="Lainnya">Lainnya</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Kondisi</label>
            <input
              type="text"
              name="kondisi"
              required
              value={formData.kondisi}
              onChange={handleChange}
              placeholder="Bekas - Mulus"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Lokasi COD Kampus</label>
            <input
              type="text"
              name="lokasiCod"
              required
              value={formData.lokasiCod}
              onChange={handleChange}
              placeholder="Gedung TULT / Telkom University Landmark Tower"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Kontak WhatsApp</label>
            <input
              type="text"
              name="kontak"
              required
              value={formData.kontak}
              onChange={handleChange}
              placeholder="081234567890"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">URL / Path Gambar</label>
            <input
              type="text"
              name="gambar"
              value={formData.gambar}
              onChange={handleChange}
              placeholder="/images/kalkulator.jpg"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi Barang</label>
          <textarea
            name="deskripsi"
            rows={3}
            required
            value={formData.deskripsi}
            onChange={handleChange}
            placeholder="Jelaskan kelengkapan, minus (jika ada), dan waktu COD..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50"
        >
          {loading ? 'Menyimpan...' : 'Pasang Iklan Barang'}
        </button>
      </form>
    </div>
  );
}