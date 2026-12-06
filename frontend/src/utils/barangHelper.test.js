import { describe, expect, it } from 'vitest';
import { filterBarang, formatRupiah, validasiFormBarang } from './barangHelper';

describe('filterBarang()', () => {
  const sampleBarang = [
    { id: 1, nama: 'Kalkulator Casio FX-991ES Plus', kategori: 'Akademik', harga: 80000 },
    { id: 2, nama: 'Headset Gaming', kategori: 'Elektronik', harga: 150000 },
    { id: 3, nama: 'Jaket Hoodie', kategori: 'Fashion', harga: 100000 },
  ];

  it('mengembalikan barang yang cocok dengan kata kunci dan kategori (happy path)', () => {
    // Arrange
    const kataKunci = 'kalkulator';
    const kategori = 'Akademik';

    // Act
    const hasil = filterBarang(sampleBarang, kataKunci, kategori);

    // Assert
    expect(hasil).toHaveLength(1);
    expect(hasil[0].nama).toBe('Kalkulator Casio FX-991ES Plus');
  });

  it('tidak peka huruf besar/kecil dan mengabaikan spasi berlebih (edge case)', () => {
    // Arrange
    const kataKunci = '  HEADSET  ';
    const kategori = '';

    // Act
    const hasil = filterBarang(sampleBarang, kataKunci, kategori);

    // Assert
    expect(hasil).toHaveLength(1);
    expect(hasil[0].id).toBe(2);
    expect(sampleBarang).toHaveLength(3); // Array asli tidak termutasi
  });

  it('mengembalikan array kosong jika input daftar barang tidak valid (invalid input)', () => {
    // Arrange
    const inputRusak = null;

    // Act
    const hasil = filterBarang(inputRusak, 'jaket', 'Fashion');

    // Assert
    expect(hasil).toEqual([]);
  });
});

describe('formatRupiah()', () => {
  it('memformat angka positif menjadi format Rupiah Indonesia (happy path)', () => {
    // Arrange
    const harga = 150000;

    // Act
    const hasil = formatRupiah(harga);

    // Assert
    expect(hasil).toBe('Rp 150.000');
  });

  it('mengembalikan "Rp 0" ketika nominal bernilai 0 atau negatif (edge case)', () => {
    // Arrange
    const hargaNol = 0;
    const hargaNegatif = -25000;

    // Act
    const hasilNol = formatRupiah(hargaNol);
    const hasilNegatif = formatRupiah(hargaNegatif);

    // Assert
    expect(hasilNol).toBe('Rp 0');
    expect(hasilNegatif).toBe('Rp 0');
  });

  it('mengembalikan "Rp 0" ketika input bukan angka valid (invalid input)', () => {
    // Arrange
    const inputNull = null;
    const inputTeks = 'gratis';

    // Act
    const hasilNull = formatRupiah(inputNull);
    const hasilTeks = formatRupiah(inputTeks);

    // Assert
    expect(hasilNull).toBe('Rp 0');
    expect(hasilTeks).toBe('Rp 0');
  });
});

describe('validasiFormBarang()', () => {
  it('mengembalikan valid: true untuk data barang yang lengkap dan benar (happy path)', () => {
    // Arrange
    const inputValid = {
      nama: 'Buku Algoritma Pemrograman',
      harga: 45000,
      kategori: 'Akademik',
      lokasi: 'Telkom University',
    };

    // Act
    const hasil = validasiFormBarang(inputValid);

    // Assert
    expect(hasil.valid).toBe(true);
    expect(hasil.errors).toEqual({});
  });

  it('menolak nama yang terlalu pendek atau hanya spasi (edge case)', () => {
    // Arrange
    const inputSpasi = {
      nama: '  ab  ',
      harga: 50000,
      kategori: 'Elektronik',
      lokasi: 'Dayeuhkolot',
    };

    // Act
    const hasil = validasiFormBarang(inputSpasi);

    // Assert
    expect(hasil.valid).toBe(false);
    expect(hasil.errors.nama).toBe('Nama barang minimal 3 karakter');
  });

  it('menolak harga nol/negatif dan field wajib yang kosong (invalid input)', () => {
    // Arrange
    const inputSalah = {
      nama: 'Mouse Wireless',
      harga: 0,
      kategori: '',
      lokasi: '',
    };

    // Act
    const hasil = validasiFormBarang(inputSalah);

    // Assert
    expect(hasil.valid).toBe(false);
    expect(hasil.errors.harga).toBeDefined();
    expect(hasil.errors.kategori).toBeDefined();
    expect(hasil.errors.lokasi).toBeDefined();
  });
});