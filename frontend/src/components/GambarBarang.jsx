import { useState } from 'react';

// Menampilkan foto barang. Bila alamat gambar kosong atau gagal dimuat, tampilkan
// kotak pengganti, bukan foto barang lain yang bisa menyesatkan pembeli.
export default function GambarBarang({ src, alt, className = '', style, ...props }) {
  const [gagalSrc, setGagalSrc] = useState(null);

  if (!src || src === gagalSrc) {
    return (
      <div
        role="img"
        aria-label={`${alt} (belum ada foto)`}
        className={`gambar-kosong ${className}`}
        style={style}
      >
        <i className="bi bi-image" aria-hidden="true"></i>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      onError={() => setGagalSrc(src)}
      {...props}
    />
  );
}
