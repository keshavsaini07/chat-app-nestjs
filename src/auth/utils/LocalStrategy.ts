import { PassportStrategy } from '@nestjs/passport';
import { Services } from '../../utils/constants';
import type { IAuthService } from '../auth';
import { Inject, Injectable } from '@nestjs/common';
import { Strategy } from 'passport-local';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(
    @Inject(Services.AUTH) private readonly authService: IAuthService,
  ) {
    super({ usernameField: 'email' });
  }
  async validate(email: string, password: string) {
    return await this.authService.validateUser({
      email,
      password,
    });
  }
}
