import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as Sentry from '@sentry/node';
import { SentryInterceptor } from './common/interceptors/sentry.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  // Sentry Initialization
  Sentry.init({
    dsn: configService.get<string>('SENTRY_DSN'),
  });

  // Global Interceptors
  app.useGlobalInterceptors(new SentryInterceptor());

  // Global Pipes
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  // Start Application
  const port = configService.get<number>('PORT') || 3000;
  await app.listen(port);
}
bootstrap();