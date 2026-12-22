// src/auth/auth.constants.ts
// Nilai cadangan hanya untuk kemudahan di laptop. Konstanta ini dibaca saat file
// di-import, sebelum ConfigModule memuat .env, jadi di lokal yang terpakai adalah
// nilai cadangan kecuali JWT_SECRET diatur langsung di terminal.
export const JWT_SECRET = process.env.JWT_SECRET ?? 'dev-secret-ganti-di-produksi';

// Nilai cadangan terlihat publik di repositori, jadi production tidak boleh memakainya.
if (process.env.NODE_ENV === 'production' && !process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET wajib diisi di production');
}
