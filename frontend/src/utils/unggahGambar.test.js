import { beforeEach, describe, expect, it, vi } from 'vitest';
import { cekFileGambar, unggahGambar } from './unggahGambar';

// Vitest berjalan di Node tanpa localStorage, padahal getAuthHeaders membacanya
beforeEach(() => {
  vi.stubGlobal('localStorage', { getItem: () => 'token-uji' });
});

const file = (type, size = 1000) => ({ type, size, name: 'foto' });
const balasan = (status, body) => ({ ok: status < 400, status, json: async () => body });

describe('cekFileGambar', () => {
  it('menerima JPG, PNG, dan WEBP di bawah 5 MB', () => {
    expect(cekFileGambar(file('image/jpeg'))).toBeNull();
    expect(cekFileGambar(file('image/png'))).toBeNull();
    expect(cekFileGambar(file('image/webp'))).toBeNull();
  });

  it('menolak format lain dan file terlalu besar', () => {
    expect(cekFileGambar(file('application/pdf'))).toMatch(/JPG, PNG, atau WEBP/);
    expect(cekFileGambar(file('image/jpeg', 6 * 1024 * 1024))).toMatch(/5 MB/);
    expect(cekFileGambar(null)).toMatch(/Pilih foto/);
  });
});

describe('unggahGambar', () => {
  const ttd = {
    uploadUrl: 'https://api.cloudinary.com/v1_1/demo/image/upload',
    apiKey: '123',
    timestamp: 1,
    signature: 'abc',
    folder: 'tradehub',
    allowed_formats: 'jpg,jpeg,png,webp',
    transformation: 'c_limit,w_1200,h_1200',
  };

  it('meminta tanda tangan lalu mengunggah ke Cloudinary', async () => {
    const fetchFn = vi
      .fn()
      .mockResolvedValueOnce(balasan(200, ttd))
      .mockResolvedValueOnce(balasan(200, { secure_url: 'https://res.cloudinary.com/demo/image/upload/a.jpg' }));

    const url = await unggahGambar(new File(['x'], 'a.jpg', { type: 'image/jpeg' }), fetchFn);

    expect(url).toBe('https://res.cloudinary.com/demo/image/upload/a.jpg');
    expect(fetchFn.mock.calls[0][0]).toMatch(/\/gambar\/tanda-tangan$/);
    const [urlUnggah, opsi] = fetchFn.mock.calls[1];
    expect(urlUnggah).toBe(ttd.uploadUrl);
    expect(opsi.body.get('api_key')).toBe('123');
    expect(opsi.body.get('signature')).toBe('abc');
    expect(opsi.body.get('folder')).toBe('tradehub');
    expect(opsi.body.has('api_secret')).toBe(false);
  });

  it('memberi pesan jelas saat belum login', async () => {
    const fetchFn = vi.fn().mockResolvedValueOnce(balasan(401, { message: 'Unauthorized' }));
    await expect(unggahGambar(file('image/png'), fetchFn)).rejects.toThrow(/login/);
  });

  it('meneruskan pesan error dari Cloudinary', async () => {
    const fetchFn = vi
      .fn()
      .mockResolvedValueOnce(balasan(200, ttd))
      .mockResolvedValueOnce(balasan(400, { error: { message: 'Invalid Signature' } }));
    await expect(unggahGambar(new File(['x'], 'a.png', { type: 'image/png' }), fetchFn)).rejects.toThrow(
      'Invalid Signature',
    );
  });

  it('tidak memanggil server bila file ditolak', async () => {
    const fetchFn = vi.fn();
    await expect(unggahGambar(file('image/gif'), fetchFn)).rejects.toThrow();
    expect(fetchFn).not.toHaveBeenCalled();
  });
});
