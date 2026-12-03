import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { SwaggerModule } from '@nestjs/swagger';

import { AppModule } from './app.module';
import { createOpenApiDocument } from './openapi/openapi';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);

  // Vazio por padrão: o front chama a API pelo BFF. Origens separadas por vírgula, se necessário.
  const corsOrigin = config.get<string>('CORS_ORIGIN');
  app.enableCors({ origin: corsOrigin ? corsOrigin.split(',') : false, credentials: true });

  SwaggerModule.setup('docs', app, () => createOpenApiDocument(app));

  await app.listen(config.get<number>('PORT') ?? 3000);
}

void bootstrap();
