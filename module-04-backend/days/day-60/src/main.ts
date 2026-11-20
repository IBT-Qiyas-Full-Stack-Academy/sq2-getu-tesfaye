import 'dotenv/config';

import { NestFactory } from '@nestjs/core';
import { Logger } from 'nestjs-pino';
import {
  SwaggerModule,
  DocumentBuilder,
} from '@nestjs/swagger';

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });

  // Replace NestJS default logger
  app.useLogger(app.get(Logger));

  // Swagger configuration
  const swaggerConfig = new DocumentBuilder()
    .setTitle('Campus Events API')
    .setDescription(
      'API for managing campus events, users, registrations, and event activities.',
    )
    .setVersion('1.0')
    .addApiKey(
      {
        type: 'apiKey',
        name: 'x-api-key',
        in: 'header',
        description: 'Enter your API key',
      },
      'api-key',
    )
    .addTag('Events', 'Event management endpoints')
    .addTag('Users', 'User management endpoints')
    .addTag('Registrations', 'Event registration endpoints')
    .build();

  const document = SwaggerModule.createDocument(
    app,
    swaggerConfig,
  );

  // Export OpenAPI JSON
  writeFileSync(
    join(process.cwd(), 'openapi.json'),
    JSON.stringify(document, null, 2),
  );

  // Do not expose Swagger in production
  if (process.env.NODE_ENV !== 'production') {
    SwaggerModule.setup('docs', app, document, {
      jsonDocumentUrl: 'docs-json',
    });
  }

  await app.listen(process.env.PORT || 3000);
}

bootstrap();