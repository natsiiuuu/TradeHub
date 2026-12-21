import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL, getAuthHeaders } from '../utils/auth';
import { KATEGORI, KONDISI, terapkanDraf } from '../utils/drafAi';
import IsiDenganAi from './IsiDenganAi';

export default function TambahBarang() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nama: '',
    harga: '',
    kategori: 'Elektronik',
    kondisi: '',
    lokasi: '',
    negosiasi: false,
    kontak: '',
    deskripsi: '',
    gambar: '',
  });
  // null = belum ada draf; selain itu berisi field yang diisi dan yang perlu dicek
  const [infoDraf, setInfoDraf] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  // Draf AI hanya mengisi state form. Tidak ada penyimpanan di sini.
  const handleDraf = (draf) => {
    const { formData: formBaru, terisi } = terapkanDraf(formData, draf);
    setFormData(formBaru);
    setInfoDraf({ terisi, perluDicek: draf.perluDicek });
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

  // Tandai field yang gagal dibaca AI agar pengguna memeriksanya
  const kelas = (field, dasar = 'form-control') =>
    infoDraf?.perluDicek.includes(field) ? `${dasar} border-warning border-2` : dasar;

  return (
    <div>
      <IsiDenganAi onDraf={handleDraf} />

      {infoDraf && infoDraf.terisi.length > 0 && (
        <div className="alert alert-info" role="status">
          <strong>Ini draf dari AI dan belum disimpan.</strong> Periksa setiap isian, lalu tekan
          &quot;Pasang Iklan Barang&quot; jika sudah benar.
          {infoDraf.perluDicek.length > 0 && (
            <> Tidak terbaca dan perlu Anda cek sendiri: {infoDraf.perluDicek.join(', ')}.</>
          )}
        </div>
      )}
      {infoDraf && infoDraf.terisi.length === 0 && (
        <div className="alert alert-warning" role="status">
          AI tidak menemukan informasi barang di teks itu. Isian form tidak diubah.
        </div>
      )}

      <form onSubmit={handleSubmit} className="card shadow-sm">
        <div className="card-body row g-3">
          <div className="col-12">
            <label htmlFor="nama" className="form-label fw-semibold">Nama Barang</label>
            <input
              id="nama"
              type="text"
              name="nama"
              required
              minLength={3}
              value={formData.nama}
              onChange={handleChange}
              placeholder="Contoh: Kalkulator Scientific Casio fx-991EX"
              className={kelas('nama')}
            />
          </div>

          <div className="col-md-4">
            <label htmlFor="harga" className="form-label fw-semibold">Harga (Rp)</label>
            <input
              id="harga"
              type="number"
              name="harga"
              required
              min={0}
              value={formData.harga}
              onChange={handleChange}
              placeholder="150000"
              className={kelas('harga')}
            />
            <div className="form-check mt-2">
              <input
                id="negosiasi"
                type="checkbox"
                name="negosiasi"
                checked={formData.negosiasi}
                onChange={handleChange}
                className={kelas('negosiasi', 'form-check-input')}
              />
              <label htmlFor="negosiasi" className="form-check-label">Bisa nego</label>
            </div>
          </div>

          <div className="col-md-4">
            <label htmlFor="kategori" className="form-label fw-semibold">Kategori</label>
            <select
              id="kategori"
              name="kategori"
              value={formData.kategori}
              onChange={handleChange}
              className={kelas('kategori', 'form-select')}
            >
              {KATEGORI.map((k) => (
                <option key={k} value={k}>{k}</option>
              ))}
            </select>
          </div>

          <div className="col-md-4">
            <label htmlFor="kondisi" className="form-label fw-semibold">Kondisi</label>
            <select
              id="kondisi"
              name="kondisi"
              required
              value={formData.kondisi}
              onChange={handleChange}
              className={kelas('kondisi', 'form-select')}
            >
              <option value="">Pilih kondisi</option>
              {KONDISI.map((k) => (
                <option key={k} value={k}>{k}</option>
              ))}
            </select>
          </div>

          <div className="col-md-6">
            <label htmlFor="lokasi" className="form-label fw-semibold">Lokasi COD Kampus</label>
            <input
              id="lokasi"
              type="text"
              name="lokasi"
              required
              value={formData.lokasi}
              onChange={handleChange}
              placeholder="Gedung TULT / Telkom University Landmark Tower"
              className={kelas('lokasi')}
            />
          </div>

          <div className="col-md-6">
            <label htmlFor="kontak" className="form-label fw-semibold">Kontak WhatsApp</label>
            <input
              id="kontak"
              type="text"
              name="kontak"
              required
              maxLength={30}
              value={formData.kontak}
              onChange={handleChange}
              placeholder="081234567890"
              className="form-control"
            />
          </div>

          <div className="col-12">
            <label htmlFor="gambar" className="form-label fw-semibold">URL / Path Gambar</label>
            <input
              id="gambar"
              type="text"
              name="gambar"
              value={formData.gambar}
              onChange={handleChange}
              placeholder="Contoh: /images/kalkulator.jpg (kosongkan bila belum ada foto)"
              className="form-control"
            />
          </div>

          <div className="col-12">
            <label htmlFor="deskripsi" className="form-label fw-semibold">Deskripsi Barang</label>
            <textarea
              id="deskripsi"
              name="deskripsi"
              rows={3}
              required
              maxLength={500}
              value={formData.deskripsi}
              onChange={handleChange}
              placeholder="Jelaskan kelengkapan, minus (jika ada), dan waktu COD..."
              className={kelas('deskripsi')}
            />
          </div>

          <div className="col-12">
            {error && (
              <div className="alert alert-danger py-2" role="alert">{error}</div>
            )}
            <button type="submit" disabled={loading} className="btn btn-primary w-100 fw-semibold">
              {loading ? 'Menyimpan...' : 'Pasang Iklan Barang'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
