/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-misused-promises */
import { IoAdapter } from '@nestjs/platform-socket.io';
import { Session, User } from '../utils/typeorm';
import { AuthenticatedSocket } from '../utils/interfaces';
import { type INestApplicationContext } from '@nestjs/common';
import { Server } from 'socket.io';
import { DataSource } from 'typeorm';
import * as cookieParser from 'cookie-parser';
import * as cookie from 'cookie';
import { plainToInstance } from 'class-transformer';

export class WebsocketAdapter extends IoAdapter {
  constructor(private readonly app: INestApplicationContext) {
    super(app);
  }

  createIOServer(port: number, options?: any): Server {
    const sessionRepository = this.app.get(DataSource).getRepository(Session);
    const server = super.createIOServer(port, options) as Server;

    server.use(async (socket: AuthenticatedSocket, next) => {
      console.log('Inside Websocket Adapter Middleware');
      const { cookie: clientCookie } = socket.handshake.headers;
      if (!clientCookie) {
        console.log('Client has no cookies.');
        return next(new Error('Not Authenticated'));
      }

      const { chatapp_session_id } = cookie.parse(clientCookie);

      //   console.log(chatapp_session_id);
      if (!chatapp_session_id) {
        console.log('CHATAPP_SESSION_ID does not exist.');
        return next(new Error('Not Authenticated'));
      }

      const signedCookie = cookieParser.signedCookie(
        chatapp_session_id,
        process.env.SECRET_COOKIE!,
      );

      if (!signedCookie) {
        return next(new Error('Error signing cookies.'));
      }
      const sessionDB = await sessionRepository.findOneBy({
        id: signedCookie,
      });
      const userDB = plainToInstance(
        User,
        JSON.parse(sessionDB!.json).passport.user,
      );
      socket.user = userDB;
      next();
    });

    return server;
  }
}

// Managing the scoket so that we don't send events to all the users just to the connected or online users by managing sockets into sessions
