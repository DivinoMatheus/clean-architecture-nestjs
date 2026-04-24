import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('Clean Architecture NestJS')
    .setDescription("This is a doc for api's endpoints")
    .setVersion('1.0')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('swagger-ui', app, documentFactory);

  const logger = new Logger('Main');
  const port = process.env.PORT ?? 3000;

  await app.listen(port, () => {
    logger.log(`application running at: http://localhost:${port}/swagger-ui`);
  });
}
bootstrap();
