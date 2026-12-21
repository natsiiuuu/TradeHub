import { describe, expect, it } from 'vitest';
import { JUMLAH_BUKU, TOPIK, ubahKeBuku, urlTopik } from './rekomendasiBuku';

const karya = (n, tambahan = {}) => ({
  key: `/works/OL${n}W`,
  title: `Buku ${n}`,
  cover_id: n,
  authors: [{ name: 'Penulis A' }, { name: 'Penulis B' }, { name: 'Penulis C' }],
  ...tambahan,
});

describe('urlTopik', () => {
  it('memakai endpoint subjects Open Library', () => {
    expect(urlTopik('calculus')).toBe(`https://openlibrary.org/subjects/calculus.json?limit=${JUMLAH_BUKU * 2}`);
  });

  it('semua topik punya slug dan label', () => {
    for (const t of TOPIK) {
      expect(t.slug).toMatch(/^[a-z_]+$/);
      expect(t.label).toBeTruthy();
    }
  });
});

describe('ubahKeBuku', () => {
  it('membentuk data kartu dengan sampul dan tautan Open Library', () => {
    expect(ubahKeBuku({ works: [karya(1)] })).toEqual([
      {
        id: '/works/OL1W',
        judul: 'Buku 1',
        penulis: 'Penulis A, Penulis B',
        sampul: 'https://covers.openlibrary.org/b/id/1-M.jpg',
        tautan: 'https://openlibrary.org/works/OL1W',
      },
    ]);
  });

  it('membuang buku tanpa sampul atau judul', () => {
    const hasil = ubahKeBuku({ works: [karya(1, { cover_id: null }), karya(2, { title: '' }), karya(3)] });
    expect(hasil.map((b) => b.id)).toEqual(['/works/OL3W']);
  });

  it(`menampilkan paling banyak ${JUMLAH_BUKU} buku`, () => {
    const works = Array.from({ length: 20 }, (_, i) => karya(i + 1));
    expect(ubahKeBuku({ works })).toHaveLength(JUMLAH_BUKU);
  });

  it('tahan terhadap respons yang tidak lengkap', () => {
    expect(ubahKeBuku(null)).toEqual([]);
    expect(ubahKeBuku({})).toEqual([]);
    expect(ubahKeBuku({ works: [karya(1, { authors: undefined })] })[0].penulis).toBe('Penulis tidak diketahui');
  });
});
