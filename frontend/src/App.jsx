import { useMemo, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Beranda from './pages/Beranda';
import SemuaBarang from './pages/SemuaBarang';
import DetailBarang from './pages/DetailBarang';
import JualBarang from './pages/JualBarang';
import Login from './pages/Login';
import Register from './pages/Register';
import { useBarang } from './hooks/useBarang';
import { useDebounce } from './hooks/useDebounce';
import { filterBarang } from './utils/barangHelper';

function App() {
  const { barang, loading, error, muatUlang } = useBarang();
  const [pencarian, setPencarian] = useState('');
  const [kategoriAktif, setKategoriAktif] = useState('');

  // Debounce 300ms agar proses filter tidak berjalan di setiap ketikan
  const pencarianDebounced = useDebounce(pencarian, 300);

  // Memoize hasil filter menggunakan pure function filterBarang
  const barangTampil = useMemo(
    () => filterBarang(barang, pencarianDebounced, kategoriAktif),
    [barang, pencarianDebounced, kategoriAktif],
  );

  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <Beranda
              pencarian={pencarian}
              onCari={setPencarian}
              kategoriAktif={kategoriAktif}
              onPilihKategori={setKategoriAktif}
              daftar={barangTampil}
              adaData={barang.length > 0}
              loading={loading}
              error={error}
              onCobaLagi={muatUlang}
            />
          }
        />
        <Route
          path="/barang"
          element={
            <SemuaBarang
              pencarian={pencarian}
              onCari={setPencarian}
              daftar={barangTampil}
              adaData={barang.length > 0}
              loading={loading}
              error={error}
              onCobaLagi={muatUlang}
            />
          }
        />
        <Route path="/barang/:id" element={<DetailBarang />} />
        <Route path="/jual" element={<JualBarang />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
      <footer className="bg-tradehub text-white text-center py-3 mt-4">
        <p className="mb-0">&copy; 2026 TradeHub - Forum Jual Beli Mahasiswa</p>
      </footer>
    </>
  );
}

export default App;