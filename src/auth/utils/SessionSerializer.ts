/* eslint-disable @typescript-eslint/no-unsafe-function-type */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { Inject } from '@nestjs/common';
import { PassportSerializer } from '@nestjs/passport';
import { Services } from '../../utils/constants';
import type { IUserService } from '../../users/user';
import { User } from '../../utils/typeorm';

export class SessionSerializer extends PassportSerializer {
  constructor(
    @Inject(Services.USERS) private readonly userService: IUserService,
  ) {
    super();
  }

  serializeUser(user: User, done: Function) {
    done(null, user);
  }
  async deserializeUser(user: User, done: Function) {
    try {
      const userDb = await this.userService.findUser({ id: user.id });
      return userDb ? done(null, userDb) : done(null, null);
    } catch (error) {
      throw new Error();
      console.log(error);
    }
  }
}
