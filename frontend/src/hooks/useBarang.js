import { useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { API_BASE_URL } from '../utils/auth';

// Daftar barang dari backend. Dimuat ulang setiap pindah halaman agar barang
// yang baru ditambah, diubah, atau dihapus langsung terlihat di daftar.
export function useBarang() {
  const { pathname } = useLocation();
  const [barang, setBarang] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [percobaan, setPercobaan] = useState(0);
  const perluDaftar = pathname === '/' || pathname === '/barang';

  useEffect(() => {
    if (!perluDaftar) return undefined;
    const controller = new AbortController();

    const ambilDaftar = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/barang`, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Server membalas dengan status ${response.status}`);
        }
        setBarang(await response.json());
        setError('');
      } catch (err) {
        if (controller.signal.aborted) return;
        setError(err instanceof TypeError ? 'Tidak dapat terhubung ke server.' : err.message);
      }
      setLoading(false);
    };

    ambilDaftar();
    return () => controller.abort();
  }, [pathname, perluDaftar, percobaan]);

  const muatUlang = useCallback(() => {
    setLoading(true);
    setPercobaan((n) => n + 1);
  }, []);

  return { barang, loading, error, muatUlang };
}
