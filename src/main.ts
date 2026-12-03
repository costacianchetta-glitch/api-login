import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import {  ValidationPipe } from '@nestjs/common';
import session from 'express-session';
import { SwaggerModule, DocumentBuilder} frow "@nestjs/swagger";
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // permite que o front end acesse a api
  app.enableCors({
    origin: 'http://127.0.0.1.1:5500',
    credentials: true
});
  // ativa as validações dos dtos
  app.useGlobalPipes(new ValidationPipe());

  app.use(
    session({
      secret: process.env.SESSION_SECRET!,
      resave: false,
      saveUninitialized: false,
      cookie:{
        maxAge: 1000 * 60 * 10
      }
    })
  )

  const config = new DocumentBuilder()
  .setTitle("api de autentifiação")
  .setDescription("documentação da API com login, JWT e rotas protegidas")
  .setVersion('1.0')
  .addbearerAuth()
  .build();
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
