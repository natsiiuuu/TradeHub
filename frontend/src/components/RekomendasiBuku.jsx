import { useEffect, useState } from 'react';
import { TOPIK, ubahKeBuku, urlTopik } from '../utils/rekomendasiBuku';
import GambarBarang from './GambarBarang';

// Rekomendasi buku kuliah dari API eksternal Open Library, dengan tiga
// kondisi: loading, error (bisa coba lagi), dan sukses.
export default function RekomendasiBuku() {
  const [topik, setTopik] = useState(TOPIK[0].slug);
  const [percobaan, setPercobaan] = useState(0);
  // `kunci` menandai permintaan mana yang sudah selesai, jadi loading bisa
  // dihitung tanpa mengubah state di awal effect
  const [hasil, setHasil] = useState({ kunci: null, buku: [], error: '' });
  const kunci = `${topik}#${percobaan}`;
  const loading = hasil.kunci !== kunci;

  useEffect(() => {
    const kunciIni = `${topik}#${percobaan}`;
    const controller = new AbortController();

    fetch(urlTopik(topik), { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Server membalas dengan status ${response.status}`);
        return response.json();
      })
      .then((data) => setHasil({ kunci: kunciIni, buku: ubahKeBuku(data), error: '' }))
      .catch((err) => {
        if (err.name === 'AbortError') return; // topik sudah diganti
        setHasil({
          kunci: kunciIni,
          buku: [],
          error:
            err.message === 'Failed to fetch'
              ? 'Tidak dapat terhubung ke Open Library. Periksa koneksi internet Anda.'
              : err.message,
        });
      });

    return () => controller.abort();
  }, [topik, percobaan]);

  return (
    <div>
      <div className="d-flex flex-wrap gap-2 mb-3" role="group" aria-label="Pilih topik buku">
        {TOPIK.map((t) => (
          <button
            key={t.slug}
            type="button"
            onClick={() => setTopik(t.slug)}
            aria-pressed={topik === t.slug}
            className={`btn btn-sm rounded-pill ${topik === t.slug ? 'btn-primary' : 'btn-outline-primary'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-5" role="status">
          <div className="spinner-border text-primary" aria-hidden="true"></div>
          <p className="mt-2 mb-0 text-muted">Memuat rekomendasi buku...</p>
        </div>
      ) : hasil.error ? (
        <div className="alert alert-danger text-center" role="alert">
          <p className="mb-2">Gagal memuat data: {hasil.error}</p>
          <button type="button" className="btn btn-danger btn-sm" onClick={() => setPercobaan((n) => n + 1)}>
            <i className="bi bi-arrow-clockwise"></i> Coba Lagi
          </button>
        </div>
      ) : hasil.buku.length === 0 ? (
        <p className="text-muted">Belum ada buku untuk topik ini.</p>
      ) : (
        <div className="row g-3">
          {hasil.buku.map((buku) => (
            <div className="col-6 col-lg-3" key={buku.id}>
              <div className="card item-card h-100">
                <GambarBarang
                  src={buku.sampul}
                  alt={`Sampul ${buku.judul}`}
                  loading="lazy"
                  className="card-img-top bg-light"
                  style={{ height: '220px', objectFit: 'contain' }}
                />
                <div className="card-body d-flex flex-column">
                  <h6 className="card-title">{buku.judul}</h6>
                  <small className="text-muted mb-2">{buku.penulis}</small>
                  <a
                    href={buku.tautan}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="small mt-auto"
                  >
                    Lihat di Open Library <i className="bi bi-box-arrow-up-right" aria-hidden="true"></i>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      <p className="small text-muted mt-2 mb-0">
        Sumber data: <a href="https://openlibrary.org" target="_blank" rel="noopener noreferrer">Open Library</a>
      </p>
    </div>
  );
}
