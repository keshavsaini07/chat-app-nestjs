import { Controller, Post, Get, Inject, Body } from '@nestjs/common';
import { Routes, Services } from '../utils/constants';
import type { IAuthService } from './auth';
import { CreateUserDto } from './dtos/CreateUser.dto';
import type { IUserService } from '../users/user';
import { serialize } from 'v8';
import { classToPlain, instanceToPlain } from 'class-transformer';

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

  @Post('login')
  login() {}

  @Get('status')
  status() {}

  @Post('logout')
  logout() {}
}
