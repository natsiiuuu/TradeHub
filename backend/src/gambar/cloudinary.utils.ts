import { createHash } from 'node:crypto';

// Pola alamat gambar yang boleh disimpan di kolom `gambar`:
// kosong, gambar bawaan frontend, atau hasil unggahan ke Cloudinary.
export const POLA_GAMBAR =
  /^$|^\/images\/[\w-]+\.(jpe?g|png|webp)$|^https:\/\/res\.cloudinary\.com\/[\w-]+\/image\/upload\/\S+$/;

/**
 * Tanda tangan unggahan Cloudinary: parameter diurutkan menurut nama,
 * digabung `nama=nilai` dengan `&`, ditambah API secret, lalu di-SHA-1.
 * https://cloudinary.com/documentation/authentication_signatures
 */
export function tandaTanganCloudinary(
  params: Record<string, string | number>,
  apiSecret: string,
): string {
  const teks = Object.keys(params)
    .filter((kunci) => params[kunci] !== '' && params[kunci] !== undefined)
    .sort()
    .map((kunci) => `${kunci}=${params[kunci]}`)
    .join('&');
  return createHash('sha1')
    .update(teks + apiSecret)
    .digest('hex');
}
