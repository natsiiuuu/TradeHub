import { Transform } from 'class-transformer';
import { IsString, MaxLength, MinLength } from 'class-validator';

export class DrafBarangDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'Teks iklan wajib diisi' })
  @MinLength(10, { message: 'Teks iklan minimal 10 karakter' })
  @MaxLength(1000, { message: 'Teks iklan maksimal 1000 karakter' })
  teks: string;
}
