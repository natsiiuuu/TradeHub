import { useId, useState } from 'react';
import { TIPE_DIIZINKAN, unggahGambar } from '../utils/unggahGambar';
import GambarBarang from './GambarBarang';

// Penjual memilih foto dari perangkat; foto diunggah ke Cloudinary dan
// alamatnya dikirim ke parent lewat onChange. onSibuk memberi tahu parent
// agar tombol simpan dinonaktifkan selama unggahan berjalan.
export default function UnggahGambar({ value, onChange, onSibuk, alt = 'Foto barang' }) {
  const idInput = useId();
  const [mengunggah, setMengunggah] = useState(false);
  const [error, setError] = useState('');

  const handlePilih = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = ''; // agar file yang sama bisa dipilih lagi
    if (!file) return;

    setError('');
    setMengunggah(true);
    onSibuk?.(true);
    try {
      onChange(await unggahGambar(file));
    } catch (err) {
      setError(err.message);
    } finally {
      setMengunggah(false);
      onSibuk?.(false);
    }
  };

  return (
    <div>
      <label htmlFor={idInput} className="form-label fw-semibold">Foto Barang</label>
      <div className="d-flex gap-3 align-items-start flex-wrap">
        <GambarBarang
          src={value}
          alt={alt}
          className="rounded border"
          style={{ width: '160px', height: '120px', objectFit: 'cover', fontSize: '2rem' }}
        />
        <div className="flex-grow-1">
          <input
            id={idInput}
            type="file"
            accept={TIPE_DIIZINKAN.join(',')}
            onChange={handlePilih}
            disabled={mengunggah}
            className="form-control"
          />
          <div className="form-text">JPG, PNG, atau WEBP, maksimal 5 MB. Opsional.</div>
          {mengunggah && (
            <div className="small text-muted mt-1" role="status">
              <span className="spinner-border spinner-border-sm me-1" aria-hidden="true"></span>
              Mengunggah foto...
            </div>
          )}
          {error && <div className="small text-danger mt-1" role="alert">{error}</div>}
          {value && !mengunggah && (
            <button type="button" className="btn btn-link btn-sm text-danger px-0" onClick={() => onChange('')}>
              Hapus foto
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
