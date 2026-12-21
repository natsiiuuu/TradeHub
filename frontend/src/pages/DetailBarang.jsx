import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { API_BASE_URL, getAuthHeaders } from '../utils/auth';
import { formatRupiah } from '../utils/barangHelper';
import GambarBarang from '../components/GambarBarang';
import UnggahGambar from '../components/UnggahGambar';
import { KONDISI } from '../utils/drafAi';

// Field yang bisa diubah, namanya sama dengan UpdateBarangDto di backend
const keEditForm = (barang) => ({
  nama: barang.nama ?? '',
  harga: barang.harga ?? '',
  kondisi: barang.kondisi ?? '',
  lokasi: barang.lokasi ?? '',
  kontak: barang.kontak ?? '',
  deskripsi: barang.deskripsi ?? '',
  gambar: barang.gambar ?? '',
});

const ambilPesan = (data, cadangan) =>
  Array.isArray(data.message) ? data.message.join(', ') : data.message || cadangan;

export default function DetailBarang() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [barang, setBarang] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState(keEditForm({}));
  const [mengunggah, setMengunggah] = useState(false);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/barang/${id}`);
        if (!response.ok) {
          throw new Error('Barang tidak ditemukan');
        }
        setBarang(await response.json());
      } catch (err) {
        setError(err instanceof TypeError ? 'Tidak dapat terhubung ke server.' : err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  const mulaiEdit = () => {
    setEditForm(keEditForm(barang));
    setIsEditing(true);
  };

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
        throw new Error(ambilPesan(updated, 'Gagal memperbarui barang'));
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
        throw new Error(ambilPesan(await response.json(), 'Gagal menghapus barang'));
      }

      alert('Barang berhasil dihapus!');
      navigate('/barang');
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) {
    return <p className="text-center text-muted my-5">Memuat detail barang...</p>;
  }

  if (error || !barang) {
    return (
      <main className="container my-5 text-center">
        <p className="text-danger">{error || 'Barang tidak ditemukan'}</p>
        <Link to="/barang">&larr; Kembali ke Semua Barang</Link>
      </main>
    );
  }

  return (
    <main className="container my-4">
      <Link to="/barang" className="d-inline-block mb-3">
        &larr; Kembali ke Semua Barang
      </Link>

      {!isEditing ? (
        <div className="card shadow-sm">
          <div className="card-body row g-4">
            <div className="col-md-5">
              <GambarBarang
                src={barang.gambar}
                alt={barang.nama}
                className="w-100 rounded border"
                style={{ maxHeight: '360px', objectFit: 'cover' }}
              />
            </div>

            <div className="col-md-7">
              <span className="badge bg-primary-subtle text-primary me-2">{barang.kategori}</span>
              <span className="badge bg-secondary">{barang.status}</span>
              <h2 className="fw-bold mt-2">{barang.nama}</h2>
              <p className="text-success fw-bold fs-4">
                {formatRupiah(barang.harga)}
                {barang.negosiasi && <small className="text-muted fw-normal fs-6"> (bisa nego)</small>}
              </p>

              <p className="mb-1"><strong>Kondisi:</strong> {barang.kondisi}</p>
              <p className="mb-1"><strong>Lokasi COD:</strong> {barang.lokasi}</p>
              <p className="mb-3">
                <strong>Kontak Penjual:</strong> {barang.kontak || 'Belum diisi'}
              </p>
              <p>{barang.deskripsi}</p>

              <div className="d-flex flex-wrap gap-2 border-top pt-3">
                <button type="button" onClick={mulaiEdit} className="btn btn-warning">
                  Edit Barang
                </button>
                <button type="button" onClick={handleDelete} className="btn btn-danger">
                  Hapus Barang
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleUpdate} className="card shadow-sm">
          <div className="card-body row g-3">
            <h2 className="h4 fw-bold mb-0">Edit Detail Barang</h2>

            <div className="col-12">
              <label htmlFor="nama" className="form-label fw-semibold">Nama Barang</label>
              <input id="nama" name="nama" type="text" required minLength={3}
                className="form-control" value={editForm.nama} onChange={handleChange} />
            </div>

            <div className="col-md-6">
              <label htmlFor="harga" className="form-label fw-semibold">Harga (Rp)</label>
              <input id="harga" name="harga" type="number" required min={0}
                className="form-control" value={editForm.harga} onChange={handleChange} />
            </div>

            <div className="col-md-6">
              <label htmlFor="kondisi" className="form-label fw-semibold">Kondisi</label>
              <select id="kondisi" name="kondisi" required
                className="form-select" value={editForm.kondisi} onChange={handleChange}>
                {KONDISI.map((k) => (
                  <option key={k} value={k}>{k}</option>
                ))}
              </select>
            </div>

            <div className="col-md-6">
              <label htmlFor="lokasi" className="form-label fw-semibold">Lokasi COD</label>
              <input id="lokasi" name="lokasi" type="text" required
                className="form-control" value={editForm.lokasi} onChange={handleChange} />
            </div>

            <div className="col-md-6">
              <label htmlFor="kontak" className="form-label fw-semibold">Kontak WhatsApp</label>
              <input id="kontak" name="kontak" type="text" maxLength={30}
                className="form-control" value={editForm.kontak} onChange={handleChange} />
            </div>

            <div className="col-12">
              <label htmlFor="deskripsi" className="form-label fw-semibold">Deskripsi</label>
              <textarea id="deskripsi" name="deskripsi" rows={3} required maxLength={500}
                className="form-control" value={editForm.deskripsi} onChange={handleChange} />
            </div>

            <div className="col-12">
              <UnggahGambar
                value={editForm.gambar}
                onChange={(url) => setEditForm((prev) => ({ ...prev, gambar: url }))}
                onSibuk={setMengunggah}
                alt={editForm.nama || 'Foto barang'}
              />
            </div>

            <div className="col-12 d-flex gap-2">
              <button type="submit" disabled={mengunggah} className="btn btn-primary">
                {mengunggah ? 'Menunggu foto terunggah...' : 'Simpan Perubahan'}
              </button>
              <button type="button" onClick={() => setIsEditing(false)} className="btn btn-secondary">
                Batal
              </button>
            </div>
          </div>
        </form>
      )}
    </main>
  );
}
