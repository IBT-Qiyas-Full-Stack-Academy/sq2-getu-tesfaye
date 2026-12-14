
import { NestFactory } from '@nestjs/core';
import { Logger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import helmet from 'helmet';
import { AllExceptionsFilter } from './common/filters/all-exception.filters';

import { AppModule } from './app.module';
import { TransformInterceptor } from './common/interceptors/transform-interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const logger = new Logger('main');

  const config = app.get(ConfigService);

  // Security
  app.use(helmet());

  // CORS
  app.enableCors({
    origin: config.get<string>(
      'CORS_ORIGIN',
      'http://localhost:4000',
    ),
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'PUT'],
  });

  // Validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.useGlobalFilters(new AllExceptionsFilter())
  app.useGlobalInterceptors(new TransformInterceptor())
  
  // Server port
  const port = Number(config.get('PORT', '3000'));

  await app.listen(port);

  logger.log(`Server running on http://localhost:${port}`);
  logger.log(`Swagger docs on http://localhost:${port}/docs`);
}

bootstrap();
