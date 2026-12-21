import { POLA_GAMBAR, tandaTanganCloudinary } from './cloudinary.utils';

describe('tandaTanganCloudinary', () => {
  it('sama dengan contoh di dokumentasi Cloudinary', () => {
    const params = {
      eager: 'w_400,h_300,c_pad|w_260,h_200,c_crop',
      public_id: 'sample_image',
      timestamp: 1315060510,
    };
    expect(tandaTanganCloudinary(params, 'abcd')).toBe(
      'bfd09f95f331f558cbd1320e67aa8d488770583e',
    );
  });

  it('tidak bergantung pada urutan parameter', () => {
    const a = tandaTanganCloudinary({ timestamp: 1, folder: 'x' }, 's');
    const b = tandaTanganCloudinary({ folder: 'x', timestamp: 1 }, 's');
    expect(a).toBe(b);
  });
});

describe('POLA_GAMBAR', () => {
  it.each([
    '',
    '/images/kalkulator.jpg',
    'https://res.cloudinary.com/demo/image/upload/v1/tradehub/abc.jpg',
  ])('menerima %s', (nilai) => {
    expect(POLA_GAMBAR.test(nilai)).toBe(true);
  });

  it.each([
    'javascript:alert(1)',
    'http://res.cloudinary.com/demo/image/upload/a.jpg',
    'https://contoh.com/foto.jpg',
    '/images/../rahasia.jpg',
  ])('menolak %s', (nilai) => {
    expect(POLA_GAMBAR.test(nilai)).toBe(false);
  });
});
