import { API_BASE_URL, getAuthHeaders } from './auth';

export const TIPE_DIIZINKAN = ['image/jpeg', 'image/png', 'image/webp'];
export const UKURAN_MAKS = 5 * 1024 * 1024; // 5 MB

// Mengembalikan pesan error, atau null bila file boleh diunggah
export function cekFileGambar(file) {
  if (!file) return 'Pilih foto terlebih dahulu.';
  if (!TIPE_DIIZINKAN.includes(file.type)) return 'Foto harus berformat JPG, PNG, atau WEBP.';
  if (file.size > UKURAN_MAKS) return 'Ukuran foto maksimal 5 MB.';
  return null;
}

const ambilPesan = (data, cadangan) =>
  (Array.isArray(data?.message) ? data.message.join(', ') : data?.message) ||
  data?.error?.message ||
  cadangan;

// 1. Minta tanda tangan ke backend (perlu login).
// 2. Unggah foto langsung ke Cloudinary memakai tanda tangan itu.
// Mengembalikan alamat https foto di Cloudinary.
export async function unggahGambar(file, fetchFn = fetch) {
  const pesanFile = cekFileGambar(file);
  if (pesanFile) throw new Error(pesanFile);

  const resTtd = await fetchFn(`${API_BASE_URL}/gambar/tanda-tangan`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });
  const ttd = await resTtd.json().catch(() => null);
  if (resTtd.status === 401) throw new Error('Silakan login terlebih dahulu untuk mengunggah foto.');
  if (!resTtd.ok) throw new Error(ambilPesan(ttd, 'Gagal menyiapkan unggahan foto.'));

  const form = new FormData();
  form.append('file', file);
  for (const kunci of ['api_key', 'timestamp', 'signature', 'folder', 'allowed_formats', 'transformation']) {
    const nilai = kunci === 'api_key' ? ttd.apiKey : ttd[kunci];
    if (nilai !== undefined) form.append(kunci, nilai);
  }

  const resUnggah = await fetchFn(ttd.uploadUrl, { method: 'POST', body: form });
  const hasil = await resUnggah.json().catch(() => null);
  if (!resUnggah.ok || !hasil?.secure_url) {
    throw new Error(ambilPesan(hasil, 'Gagal mengunggah foto.'));
  }
  return hasil.secure_url;
}
