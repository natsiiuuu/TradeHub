import KartuBarang from './KartuBarang'

function DaftarBarang({ daftar, adaData, loading, error, onCobaLagi }) {
  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-2 mb-0 text-muted">Memuat daftar barang...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="alert alert-danger text-center" role="alert">
        <p className="mb-2">Gagal memuat data: {error}</p>
        <button type="button" className="btn btn-danger btn-sm" onClick={onCobaLagi}>
          <i className="bi bi-arrow-clockwise"></i> Coba Lagi
        </button>
      </div>
    )
  }

  // Conditional rendering: daftar kosong
  if (daftar.length === 0) {
    return (
      <div className="alert alert-secondary text-center">
        {adaData ? 'Barang tidak ditemukan' : 'Belum ada data barang'}
      </div>
    )
  }

  return (
    <div className="row g-3">
      {daftar.map((barang) => (
        <div className="col-12 col-sm-6 col-lg-4" key={barang.id}>
          <KartuBarang barang={barang} />
        </div>
      ))}
    </div>
  )
}

export default DaftarBarang