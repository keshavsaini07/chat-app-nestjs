import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import session from 'express-session';
import passport from 'passport';
import { TypeormStore } from 'connect-typeorm';
import { Session } from './utils/typeorm';
import { DataSource } from 'typeorm';
import { WebsocketAdapter } from './gateway/gateway.adapter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const PORT = process.env.PORT!;
  const SECRET_COOKIE = process.env.SECRET_COOKIE!;

  const sessionRepository = app.get(DataSource).getRepository(Session);

  const adapter = new WebsocketAdapter(app);
  app.useWebSocketAdapter(adapter);

  app.enableCors({ origin: 'http://localhost:5173', credentials: true });
  app.setGlobalPrefix('api');
  app.useGlobalPipes(new ValidationPipe());

  app.use(
    session({
      name: 'chatapp_session_id',
      secret: SECRET_COOKIE,
      saveUninitialized: false,
      resave: false,
      cookie: {
        maxAge: 86400000, // cookie expire 1 day later
      },
      store: new TypeormStore().connect(sessionRepository),
    }),
  );

  app.use(passport.initialize());
  app.use(passport.session());

  try {
    console.log(PORT);
    await app.listen(PORT, () => {
      console.log(`Server running on port: ${PORT}`);
    });
  } catch (error) {
    console.log(error);
  }
}
bootstrap();
