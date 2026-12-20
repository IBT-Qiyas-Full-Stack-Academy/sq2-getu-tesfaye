
import { NestFactory } from '@nestjs/core';
import { Logger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import helmet from 'helmet';
import { AllExceptionsFilter } from './common/filters/all-exception.filters';

import { AppModule } from './app.module';
import { TransformInterceptor } from './common/interceptors/transform-interceptor';
import { join } from 'path';
import { NestExpressApplication } from '@nestjs/platform-express';
import { SocketIoAdapter } from './socket/socket-io.adapter';


async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const logger = new Logger('main');
  const config = app.get(ConfigService);
  const corsOrigin = config.get<string>('CORS_ORIGIN', 'http://localhost:3001')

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

  app.useStaticAssets(join(process.cwd(), 'uploads'), {
    prefix: '/uploads/',
    index: false,
    setHeaders: (response) => {
      response.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    },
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
  app.useWebSocketAdapter(new SocketIoAdapter(app, corsOrigin));
  
  // Server port
  const port = Number(config.get('PORT', '3000'));

  await app.listen(port);

  logger.log(`Server running on http://localhost:${port}`);
  logger.log(`Swagger docs on http://localhost:${port}/docs`);
}

bootstrap();
