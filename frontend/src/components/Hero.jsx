import { Link } from 'react-router-dom'

// Ilustrasi sederhana dari ikon kategori, mengisi ruang kosong di kanan hero
const ilustrasi = [
  { ikon: 'bi-book', label: 'Buku' },
  { ikon: 'bi-headset', label: 'Elektronik' },
  { ikon: 'bi-handbag', label: 'Fashion' },
  { ikon: 'bi-house-door', label: 'Perlengkapan kos' },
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
            <div className="hero-ilustrasi d-none d-lg-grid ms-auto mb-3" aria-hidden="true">
              {ilustrasi.map((item) => (
                <div key={item.label} className="hero-ilustrasi-tile">
                  <i className={`bi ${item.ikon}`}></i>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
            <div className="text-lg-end">
              <Link to="/jual" className="btn btn-outline-light btn-lg">
                <i className="bi bi-plus-circle"></i> Jual Barangmu
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
