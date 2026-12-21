import Hero from '../components/Hero'
import KategoriList from '../components/KategoriList'
import DaftarBarang from '../components/DaftarBarang'
import RekomendasiBuku from '../components/RekomendasiBuku'

function Beranda({ pencarian, onCari, kategoriAktif, onPilihKategori, daftar, adaData, loading, error, onCobaLagi }) {
  return (
    <>
      <Hero pencarian={pencarian} onCari={onCari} />
      <main className="container my-4">
        <h4 className="text-tradehub fw-bold mb-3">Kategori</h4>
        <KategoriList aktif={kategoriAktif} onPilih={onPilihKategori} />

        <h4 className="text-tradehub fw-bold mb-3">Barang Terbaru</h4>
        <DaftarBarang daftar={daftar} adaData={adaData} loading={loading} error={error} onCobaLagi={onCobaLagi} />

        <h4 className="text-tradehub fw-bold mt-5 mb-1">Rekomendasi Buku Kuliah</h4>
        <p className="text-muted small mb-3">Buku referensi per topik dari katalog Open Library.</p>
        <RekomendasiBuku />
      </main>
    </>
  )
}

export default Beranda