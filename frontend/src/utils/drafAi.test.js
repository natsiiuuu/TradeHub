import { describe, expect, it } from 'vitest';
import { terapkanDraf } from './drafAi';

const form = {
  nama: 'Isian lama',
  harga: '5000',
  kategori: 'Fashion',
  kondisi: 'Baik',
  lokasi: 'Buah Batu',
  negosiasi: false,
  deskripsi: '',
  gambar: '/images/jaket.jpg',
};

describe('terapkanDraf', () => {
  it('mengisi field dari draf dan tidak menyentuh field lain', () => {
    const { formData, terisi } = terapkanDraf(form, {
      nama: 'Headset',
      harga: 150000,
      kategori: 'Elektronik',
      kondisi: 'Sangat Baik',
      lokasi: 'Dayeuhkolot',
      negosiasi: true,
      deskripsi: 'Lengkap',
      perluDicek: [],
    });
    expect(formData.nama).toBe('Headset');
    expect(formData.gambar).toBe('/images/jaket.jpg');
    expect(terisi).toHaveLength(7);
  });

  it('mempertahankan isian pengguna untuk field yang memakai fallback', () => {
    const { formData, terisi } = terapkanDraf(form, {
      nama: 'Headset',
      harga: null,
      kategori: 'Lainnya',
      kondisi: '',
      lokasi: '',
      negosiasi: false,
      deskripsi: '',
      perluDicek: ['harga', 'kategori', 'kondisi', 'lokasi', 'negosiasi', 'deskripsi'],
    });
    expect(formData).toEqual({ ...form, nama: 'Headset' });
    expect(terisi).toEqual(['nama']);
  });
});
