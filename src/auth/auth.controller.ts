import {
  Controller,
  Post,
  Get,
  Inject,
  Body,
  UseGuards,
  Req,
  Res,
  HttpStatus,
} from '@nestjs/common';
import { Routes, Services } from '../utils/constants';
import type { IAuthService } from './auth';
import { CreateUserDto } from './dtos/CreateUser.dto';
import type { IUserService } from '../users/user';
import { instanceToPlain } from 'class-transformer';
import { AuthenticatedGuard, LocalAuthGuard } from './utils/Guards';
import { type Request, type Response } from 'express';

@Controller(Routes.AUTH)
export class AuthController {
  constructor(
    @Inject(Services.AUTH) private authService: IAuthService,
    @Inject(Services.USERS) private userService: IUserService,
  ) {}

  @Post('register')
  async registerUser(@Body() createUserDto: CreateUserDto) {
    return instanceToPlain(await this.userService.createUser(createUserDto));
  }

  @UseGuards(LocalAuthGuard)
  @Post('login')
  login(@Req() req: Request, @Res() res: Response) {
    console.log('inside login');
    res.send(HttpStatus.OK);
    return req.user;
  }

  @Get('status')
  @UseGuards(AuthenticatedGuard)
  status(@Req() req: Request, @Res() res: Response) {
    // console.log(req.user);
    res.send(req.user);
  }

  @Post('logout')
  logout() {}
}
