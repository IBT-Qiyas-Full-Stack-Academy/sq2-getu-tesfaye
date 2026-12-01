import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import helmet from 'helmet';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Helmet removes the X-Powered-By header by default.
  app.use(
    helmet({
    strictTransportSecurity: {
      maxAge: 31536000,
      includeSubDomains: true,
    },
  }),
);
  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
