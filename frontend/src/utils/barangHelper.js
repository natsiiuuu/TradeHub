//filter daftar barang berdasarkan kata kunci nama dan kategori aktif.//
export function filterBarang(daftarBarang, pencarian = '', kategoriAktif = '') {
  if (!Array.isArray(daftarBarang)) {
    return [];
  }

  const kataKunci = String(pencarian ?? '').trim().toLowerCase();
  const kategori = String(kategoriAktif ?? '').trim();

  return daftarBarang.filter((item) => {
    if (!item || typeof item.nama !== 'string') {
      return false;
    }

    const cocokNama = item.nama.toLowerCase().includes(kataKunci);
    const cocokKategori = kategori === '' || item.kategori === kategori;

    return cocokNama && cocokKategori;
  });
}

//format angka menjadi Rupiah.//
export function formatRupiah(nominal) {
  const angka = Number(nominal);

  if (nominal === null || nominal === undefined || nominal === '' || Number.isNaN(angka) || angka <= 0) {
    return 'Rp 0';
  }

  return `Rp ${Math.round(angka).toLocaleString('id-ID')}`;
}

//validasi payload input form tambah barang sebelum dikirim.//
export function validasiFormBarang(data) {
  const errors = {};

  if (!data || typeof data !== 'object') {
    return {
      valid: false,
      errors: { form: 'Data barang tidak valid' },
    };
  }

  if (!data.nama || String(data.nama).trim().length < 3) {
    errors.nama = 'Nama barang minimal 3 karakter';
  }

  const hargaAngka = Number(data.harga);
  if (Number.isNaN(hargaAngka) || hargaAngka <= 0) {
    errors.harga = 'Harga barang harus lebih dari 0';
  }

  if (!data.kategori || String(data.kategori).trim() === '') {
    errors.kategori = 'Kategori wajib dipilih';
  }

  if (!data.lokasi || String(data.lokasi).trim() === '') {
    errors.lokasi = 'Lokasi COD wajib diisi';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}