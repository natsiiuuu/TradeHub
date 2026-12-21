import { Link } from 'react-router-dom'

// Cara kerja TradeHub, ditampilkan sebagai kartu langkah di sisi kanan hero
const langkah = [
  { judul: 'Cari Barang', deskripsi: 'Filter sesuai kategori & lokasi kos/kampus' },
  { judul: 'Sepakati Harga & Titik Temu', deskripsi: 'Hubungi penjual langsung tanpa perantara' },
  { judul: 'Terima & Bayar dengan Aman', deskripsi: 'Selesaikan transaksi via COD atau transfer sesuai kesepakatan' },
]

function Hero({ pencarian, onCari }) {
  return (
    <section className="hero text-white py-5">
      <div className="container">
        <div className="row align-items-center g-4">
          <div className="col-12 col-lg-7">
            <span className="badge bg-warning text-dark mb-2">Khusus Mahasiswa</span>
            <h1 className="display-5 fw-bold">Marketplace Mahasiswa: Hemat, Cepat, Dekat</h1>
            <p className="lead mb-4">
              Cari buku, elektronik, hingga perlengkapan kos dengan harga bersahabat.
            </p>
            <div className="input-group input-group-lg hero-cari">
              <input type="search" className="form-control"
                placeholder="Cari barang..." aria-label="Cari barang" value={pencarian}
                onChange={(e) => onCari(e.target.value)} />
              <Link to="/barang" className="btn btn-warning fw-bold px-4">
                <i className="bi bi-search" aria-hidden="true"></i> Cari
              </Link>
            </div>
          </div>

          <div className="col-12 col-lg-5">
            <div className="hero-langkah ms-lg-auto">
              <h2 className="h5 fw-bold mb-3">Transaksi Aman dalam 3 Langkah</h2>

              <ol className="list-unstyled d-flex flex-column gap-2 mb-0">
                {langkah.map((item, i) => (
                  <li key={item.judul} className="hero-langkah-item d-flex align-items-center gap-3">
                    <span className="hero-langkah-nomor" aria-hidden="true">{i + 1}</span>
                    <div>
                      <div className="fw-bold">{item.judul}</div>
                      <div className="small hero-langkah-deskripsi">{item.deskripsi}</div>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="hero-langkah-cta d-flex flex-wrap justify-content-between align-items-center gap-2 mt-3 pt-3">
                <span className="small fw-semibold">Punya barang nganggur?</span>
                <Link to="/jual" className="btn btn-outline-light btn-sm fw-semibold">
                  <i className="bi bi-plus-circle" aria-hidden="true"></i> Jual Barangmu
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
