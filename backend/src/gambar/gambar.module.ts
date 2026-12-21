import { Module } from '@nestjs/common';
import { GambarController } from './gambar.controller';
import { GambarService } from './gambar.service';

@Module({
  controllers: [GambarController],
  providers: [GambarService],
})
export class GambarModule {}
