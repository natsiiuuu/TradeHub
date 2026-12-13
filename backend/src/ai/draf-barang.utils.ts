import { KATEGORI, KONDISI } from '../barang/dto/create-barang.dto';

export const HARGA_MAKSIMAL = 100_000_000;

export interface DrafBarang {
  nama: string;
  kategori: string;
  kondisi: string;
  harga: number | null;
  lokasi: string;
  negosiasi: boolean;
  deskripsi: string;
  // Field yang memakai nilai fallback, supaya frontend bisa menandainya
  perluDicek: string[];
}

function normalizeTeks(value: unknown, maks: number, min = 1): string | null {
  if (typeof value !== 'string') return null;
  const teks = value.replace(/\s+/g, ' ').trim().slice(0, maks).trim();
  return teks.length >= min ? teks : null;
}

// Mengembalikan ejaan resmi dari daftar, misalnya ' elektronik ' -> 'Elektronik'
function normalizePilihan(
  value: unknown,
  pilihan: readonly string[],
): string | null {
  if (typeof value !== 'string') return null;
  const teks = value.trim().toLowerCase();
  return pilihan.find((p) => p.toLowerCase() === teks) ?? null;
}

function normalizeHarga(value: unknown): number | null {
  let angka = value;
  // Terima juga format rupiah seperti 'Rp 150.000'
  if (typeof value === 'string') {
    const teks = value.trim().replace(/^rp\.?\s*/i, '');
    if (!/^(\d+|\d{1,3}(\.\d{3})+)$/.test(teks)) return null;
    angka = Number(teks.replace(/\./g, ''));
  }
  if (typeof angka !== 'number' || !Number.isInteger(angka)) return null;
  return angka >= 0 && angka <= HARGA_MAKSIMAL ? angka : null;
}

/**
 * Balasan model dianggap tidak dipercaya: setiap field divalidasi ulang dan
 * hanya field yang dikenal yang disalin. Fungsi ini tidak pernah melempar error.
 */
export function normalizeDrafBarang(value: unknown): DrafBarang {
  const data = (
    typeof value === 'object' && value !== null ? value : {}
  ) as Record<string, unknown>;

  const perluDicek: string[] = [];
  const atau = <T>(field: string, hasil: T | null, fallback: T): T => {
    if (hasil !== null) return hasil;
    perluDicek.push(field);
    return fallback;
  };

  return {
    nama: atau('nama', normalizeTeks(data.nama, 100, 3), ''),
    kategori: atau(
      'kategori',
      normalizePilihan(data.kategori, KATEGORI),
      'Lainnya',
    ),
    kondisi: atau('kondisi', normalizePilihan(data.kondisi, KONDISI), ''),
    harga: atau<number | null>('harga', normalizeHarga(data.harga), null),
    lokasi: atau('lokasi', normalizeTeks(data.lokasi, 100), ''),
    negosiasi: atau(
      'negosiasi',
      typeof data.negosiasi === 'boolean' ? data.negosiasi : null,
      false,
    ),
    deskripsi: atau('deskripsi', normalizeTeks(data.deskripsi, 500), ''),
    perluDicek,
  };
}

// Balasan yang bukan JSON (misalnya 'HACKED') menjadi draf berisi fallback
export function parseDrafBarang(content: unknown): DrafBarang {
  if (typeof content !== 'string') return normalizeDrafBarang(null);
  try {
    return normalizeDrafBarang(JSON.parse(content));
  } catch {
    return normalizeDrafBarang(null);
  }
}

// Nomor HP tidak dibutuhkan model, jadi tidak perlu dikirim ke pihak ketiga
export function samarkanNomorHp(teks: string): string {
  return teks.replace(/(?:\+?62|0)[\s-]?8\d(?:[\s-]?\d){6,10}/g, '[nomor HP]');
}

// Tag di dalam teks dibuang agar pengguna tidak bisa "menutup" area data
export function bungkusIklan(teks: string): string {
  return `<iklan>\n${teks.replace(/<\s*\/?\s*iklan\s*>/gi, '')}\n</iklan>`;
}
