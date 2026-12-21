// Katalog buku nyata dari Open Library (Internet Archive). Publik, tanpa API key,
// dan mengizinkan CORS sehingga bisa dipanggil langsung dari browser.
// Topik dipilih yang hasilnya paling banyak berisi buku kuliah.
export const TOPIK = [
  { slug: 'calculus', label: 'Kalkulus' },
  { slug: 'computer_programming', label: 'Pemrograman' },
  { slug: 'linear_algebra', label: 'Aljabar Linear' },
  { slug: 'physics_textbooks', label: 'Fisika' },
  { slug: 'electrical_engineering', label: 'Teknik Elektro' },
];

export const JUMLAH_BUKU = 8;

// Minta lebih banyak dari yang ditampilkan karena buku tanpa sampul dibuang
export const urlTopik = (slug) =>
  `https://openlibrary.org/subjects/${encodeURIComponent(slug)}.json?limit=${JUMLAH_BUKU * 2}`;

// Ubah respons Open Library menjadi data kartu yang siap ditampilkan
export function ubahKeBuku(respons) {
  const karya = Array.isArray(respons?.works) ? respons.works : [];
  return karya
    .filter((k) => k?.key && k.title && k.cover_id)
    .slice(0, JUMLAH_BUKU)
    .map((k) => ({
      id: k.key,
      judul: k.title,
      penulis: (k.authors ?? []).map((a) => a.name).filter(Boolean).slice(0, 2).join(', ') || 'Penulis tidak diketahui',
      sampul: `https://covers.openlibrary.org/b/id/${k.cover_id}-M.jpg`,
      tautan: `https://openlibrary.org${k.key}`,
    }));
}
