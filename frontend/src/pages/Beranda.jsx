import Hero from '../components/Hero'
import KategoriList from '../components/KategoriList'
import DaftarBarang from '../components/DaftarBarang'
import BarangDariApi from '../components/BarangDariApi'

function Beranda({ pencarian, onCari, kategoriAktif, onPilihKategori, daftar, adaData, loading, error, onCobaLagi }) {
  return (
    <>
      <Hero pencarian={pencarian} onCari={onCari} />
      <main className="container my-4">
        <h4 className="text-tradehub fw-bold mb-3">Kategori</h4>
        <KategoriList aktif={kategoriAktif} onPilih={onPilihKategori} />

        <h4 className="text-tradehub fw-bold mb-3">Barang Terbaru</h4>
        <DaftarBarang daftar={daftar} adaData={adaData} loading={loading} error={error} onCobaLagi={onCobaLagi} />

        <h4 className="text-tradehub fw-bold mt-5 mb-3">Rekomendasi Barang dari Katalog Luar</h4>
        <BarangDariApi />
      </main>
    </>
  )
}

export default Beranda