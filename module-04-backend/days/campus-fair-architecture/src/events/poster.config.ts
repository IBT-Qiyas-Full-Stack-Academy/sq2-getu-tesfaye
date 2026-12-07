
import { diskStorage } from 'multer';
import { extname } from 'path';
import { BadRequestException } from '@nestjs/common';

export const posterOptions = {
  storage: diskStorage({
    destination: './uploads',
    filename: (req, file, done) => {
      const randomNumber = Math.round(Math.random() * 1000000);
      const extension = extname(file.originalname).toLowerCase();
      done(null, `${Date.now()}-${randomNumber}${extension}`);
    },
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, done) => {
    const allowedTypes = ['image/jpeg', 'image/png'];
    if (!allowedTypes.includes(file.mimetype)) {
      return done(new BadRequestException('Only JPEG or PNG allowed'), false);
    }
    done(null, true);
  },
};