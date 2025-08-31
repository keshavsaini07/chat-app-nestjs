import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { IAuthService } from './auth';
import { ValidateUserDetails } from '../utils/types';
import { Services } from '../utils/constants';
import type { IUserService } from '../users/user';
import { compareHash } from '../utils/helpers';

@Injectable()
export class AuthService implements IAuthService {
  constructor(
    @Inject(Services.USERS) private readonly userService: IUserService,
  ) {}
  async validateUser(userDetails: ValidateUserDetails) {
    const { email, password } = userDetails;
    const user = await this.userService.findUser({
      email: email,
    });
    if (!user) {
      throw new HttpException('Invalid Credentials!', HttpStatus.UNAUTHORIZED);
    }
    const validPassword = await compareHash(password, user.password);

    return validPassword ? user : null;
  }
}
