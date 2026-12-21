import {
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { tandaTanganCloudinary } from './cloudinary.utils';

// Parameter ini ikut ditandatangani, jadi browser tidak bisa menggantinya:
// foto masuk folder tradehub, hanya format gambar umum, dan diperkecil
// paling besar 1200 px sebelum disimpan Cloudinary.
const PARAM_UNGGAH = {
  folder: 'tradehub',
  allowed_formats: 'jpg,jpeg,png,webp',
  transformation: 'c_limit,w_1200,h_1200',
};

@Injectable()
export class GambarService {
  private readonly logger = new Logger(GambarService.name);

  constructor(private readonly config: ConfigService) {}

  buatTandaTangan() {
    const cloudName = this.config.get<string>('CLOUDINARY_CLOUD_NAME');
    const apiKey = this.config.get<string>('CLOUDINARY_API_KEY');
    const apiSecret = this.config.get<string>('CLOUDINARY_API_SECRET');
    if (!cloudName || !apiKey || !apiSecret) {
      this.logger.error(
        'CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, atau CLOUDINARY_API_SECRET belum diisi',
      );
      throw new ServiceUnavailableException(
        'Unggah foto belum dikonfigurasi di server.',
      );
    }

    const timestamp = Math.floor(Date.now() / 1000);
    const params = { ...PARAM_UNGGAH, timestamp };
    return {
      uploadUrl: `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      apiKey,
      ...params,
      signature: tandaTanganCloudinary(params, apiSecret),
    };
  }
}
