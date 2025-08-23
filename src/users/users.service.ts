import { Injectable } from '@nestjs/common';
import { IUserService } from './user';
import { CreateUserDetails } from '../utils/types';

@Injectable()
export class UsersService implements IUserService {
  createUser(userDetails: CreateUserDetails) {
    console.log('create user service');
  }
}
