import {
  BadRequestException,
  Injectable,
  Logger,
  UnprocessableEntityException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { fromBuffer } from 'file-type';
import { mkdir, writeFile } from 'fs/promises';
import { join } from 'path';
import sharp from 'sharp';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const UPLOAD_FOLDER = join(process.cwd(), 'uploads');

@Injectable()
export class UploadsService {
  private readonly logger = new Logger(UploadsService.name);

  async saveImage(file: Express.Multer.File): Promise<string> {
    const realType = await fromBuffer(file.buffer);

    if (!realType || !ALLOWED_TYPES.includes(realType.mime)) {
      throw new BadRequestException('Only real jpg, png or webp images are allowed');
    }

    const fileName = `${randomUUID()}.webp`;

    try {
      const smallImage = await sharp(file.buffer, { limitInputPixels: 24000000 })
        .rotate()
        .resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 80 })
        .toBuffer();

      await mkdir(UPLOAD_FOLDER, { recursive: true });
      await writeFile(join(UPLOAD_FOLDER, fileName), smallImage);
    } catch (error) {
      this.logger.error(
        'Image processing failed',
        error instanceof Error ? error.stack : undefined,
      );
      throw new UnprocessableEntityException('Could not process this image');
    }

    return `/uploads/${fileName}`;
  }
}