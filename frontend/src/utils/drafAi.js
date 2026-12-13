// Harus sama dengan KATEGORI dan KONDISI di backend/src/barang/dto/create-barang.dto.ts
export const KATEGORI = [
  'Akademik',
  'Elektronik',
  'Fashion',
  'Peralatan Kos',
  'Olahraga',
  'Lainnya',
];
export const KONDISI = ['Seperti Baru', 'Sangat Baik', 'Baik', 'Cukup'];

const FIELD_DRAF = ['nama', 'harga', 'kategori', 'kondisi', 'lokasi', 'negosiasi', 'deskripsi'];

// Field yang tidak berhasil dibaca AI (perluDicek) tidak menimpa isian pengguna.
export function terapkanDraf(formData, draf) {
  const hasil = { ...formData };
  const terisi = [];
  for (const field of FIELD_DRAF) {
    if (draf.perluDicek.includes(field)) continue;
    hasil[field] = draf[field];
    terisi.push(field);
  }
  return { formData: hasil, terisi };
}
