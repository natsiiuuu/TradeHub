import {
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { JwtAuthGuard } from '../auth/guards/jwt.auth.guard';
import { GambarService } from './gambar.service';

@Controller('gambar')
export class GambarController {
  constructor(private readonly gambarService: GambarService) {}

  // Browser mengunggah langsung ke Cloudinary memakai tanda tangan ini,
  // sehingga API secret tidak pernah dikirim ke browser.
  @UseGuards(JwtAuthGuard)
  @Post('tanda-tangan')
  @HttpCode(HttpStatus.OK)
  @Throttle({ default: { limit: 20, ttl: 60000 } })
  buatTandaTangan() {
    return this.gambarService.buatTandaTangan();
  }
}
