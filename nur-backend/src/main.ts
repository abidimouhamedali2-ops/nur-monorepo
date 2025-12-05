import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import helmet from 'helmet';
import { Logger, ValidationPipe } from '@nestjs/common';
import { json, urlencoded } from 'express';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
    logger: new Logger(),
  });

  // Security middleware
  app.use(helmet({
    contentSecurityPolicy: false, // Disable CSP for development
  }));

  // CORS configuration - allow frontend origins
  app.enableCors({
    origin: [
      'http://localhost:3001',
      'http://localhost:3000',
      'http://127.0.0.1:3001',
      'http://127.0.0.1:3000',
      process.env.FRONT_URL || 'http://localhost:3001'
    ].filter(Boolean),
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  });

  // Graceful shutdown
  app.enableShutdownHooks();

  // Body parser limits
  app.use(json({ limit: '10mb' }));
  app.use(urlencoded({ extended: true, limit: '10mb' }));

  // Global validation pipe
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));

  const port = process.env.PORT || 3000;
  await app.listen(port);

  Logger.log(`🚀 Nūr Backend is running on: http://localhost:${port}`, 'Bootstrap');
  Logger.log(`📖 Quran API: http://localhost:${port}/quran/surahs`, 'Bootstrap');
  Logger.log(`📚 Hadith API: http://localhost:${port}/hadiths`, 'Bootstrap');
  Logger.log(`🤲 Adhkar API: http://localhost:${port}/adhkar`, 'Bootstrap');
  Logger.log(`🕌 Prayer API: http://localhost:${port}/prayer/times`, 'Bootstrap');
}

bootstrap();