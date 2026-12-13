import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { JwtAuthGuard } from '../auth/guards/jwt.auth.guard';
import { AiService } from './ai.service';
import { DrafBarangDto } from './dto/draf-barang.dto';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  // Hanya mengembalikan draf. Penyimpanan tetap lewat POST /barang.
  @UseGuards(JwtAuthGuard)
  @Post('draf-barang')
  @HttpCode(HttpStatus.OK)
  @Throttle({ default: { limit: 10, ttl: 60000 } })
  buatDrafBarang(@Body() dto: DrafBarangDto) {
    return this.aiService.buatDrafBarang(dto.teks);
  }
}
