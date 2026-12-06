import { useEffect, useState } from 'react';

export function useDebounce(nilai, delayMs = 300) {
  const [nilaiDebounce, setNilaiDebounce] = useState(nilai);

  useEffect(() => {
    const timer = setTimeout(() => {
      setNilaiDebounce(nilai);
    }, delayMs);

    return () => clearTimeout(timer);
  }, [nilai, delayMs]);

  return nilaiDebounce;
}