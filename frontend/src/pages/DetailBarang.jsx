import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { API_BASE_URL, getAuthHeaders } from '../utils/auth';

export default function DetailBarang() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [barang, setBarang] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    nama: '',
    harga: '',
    kondisi: '',
    lokasiCod: '',
    deskripsi: '',
  });

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/barang/${id}`);
        if (!response.ok) {
          throw new Error('Barang tidak ditemukan');
        }
        const data = await response.json();
        setBarang(data);
        setEditForm({
          nama: data.nama || '',
          harga: data.harga || '',
          kondisi: data.kondisi || '',
          lokasiCod: data.lokasiCod || '',
          deskripsi: data.deskripsi || '',
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_BASE_URL}/barang/${id}`, {
        method: 'PATCH',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          ...editForm,
          harga: Number(editForm.harga),
        }),
      });

      if (response.status === 401) {
        alert('Unauthorized (401): Anda harus login untuk mengubah data barang.');
        navigate('/login');
        return;
      }

      const updated = await response.json();
      if (!response.ok) {
        throw new Error(updated.message || 'Gagal memperbarui barang');
      }

      setBarang(updated);
      setIsEditing(false);
      alert('Data barang berhasil diperbarui!');
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async () => {
    const konfirmasi = window.confirm('Yakin ingin menghapus barang ini?');
    if (!konfirmasi) return;

    try {
      const response = await fetch(`${API_BASE_URL}/barang/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });

      if (response.status === 401) {
        alert('Unauthorized (401): Anda harus login untuk menghapus barang.');
        navigate('/login');
        return;
      }

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.message || 'Gagal menghapus barang');
      }

      alert('Barang berhasil dihapus!');
      navigate('/barang');
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) {
    return <p className="text-center text-gray-500 mt-10">Memuat detail barang...</p>;
  }

  if (error || !barang) {
    return (
      <div className="text-center mt-10">
        <p className="text-red-600 mb-4">{error || 'Barang tidak ditemukan'}</p>
        <Link to="/barang" className="text-blue-600 hover:underline">
          &larr; Kembali ke daftar barang
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow-md border border-gray-100">
      <Link to="/barang" className="text-sm text-blue-600 hover:underline inline-block mb-4">
        &larr; Kembali ke Semua Barang
      </Link>

      {!isEditing ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <img
              src={barang.gambar || '/images/headset.jpg'}
              alt={barang.nama}
              className="w-full h-64 object-cover rounded-lg border border-gray-200"
            />
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <span className="inline-block px-2.5 py-1 text-xs font-semibold bg-blue-50 text-blue-600 rounded-full mb-2">
                {barang.kategori}
              </span>
              <h1 className="text-2xl font-bold text-gray-800">{barang.nama}</h1>
              <p className="text-2xl font-bold text-green-600 mt-2">
                Rp {Number(barang.harga).toLocaleString('id-ID')}
              </p>

              <div className="mt-4 space-y-2 text-sm text-gray-600">
                <p>
                  <span className="font-semibold text-gray-800">Kondisi:</span> {barang.kondisi}
                </p>
                <p>
                  <span className="font-semibold text-gray-800">Lokasi COD:</span>{' '}
                  {barang.lokasiCod}
                </p>
                <p>
                  <span className="font-semibold text-gray-800">Kontak Penjual:</span>{' '}
                  {barang.kontak}
                </p>
                <p className="pt-2 text-gray-700 leading-relaxed">{barang.deskripsi}</p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 flex flex-wrap gap-3">
              <button
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 text-sm bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-lg transition"
              >
                Edit Barang (PATCH)
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 text-sm bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition"
              >
                Hapus Barang (DELETE)
              </button>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleUpdate} className="space-y-4">
          <h2 className="text-xl font-bold text-gray-800">Edit Detail Barang</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nama Barang</label>
            <input
              type="text"
              required
              value={editForm.nama}
              onChange={(e) => setEditForm({ ...editForm, nama: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Harga (Rp)</label>
              <input
                type="number"
                required
                value={editForm.harga}
                onChange={(e) => setEditForm({ ...editForm, harga: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Kondisi</label>
              <input
                type="text"
                required
                value={editForm.kondisi}
                onChange={(e) => setEditForm({ ...editForm, kondisi: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Lokasi COD</label>
            <input
              type="text"
              required
              value={editForm.lokasiCod}
              onChange={(e) => setEditForm({ ...editForm, lokasiCod: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
            <textarea
              rows={3}
              required
              value={editForm.deskripsi}
              onChange={(e) => setEditForm({ ...editForm, deskripsi: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg"
            >
              Simpan Perubahan
            </button>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium rounded-lg"
            >
              Batal
            </button>
          </div>
        </form>
      )}
    </div>
  );
}