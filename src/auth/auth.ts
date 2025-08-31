import { User } from '../utils/typeorm';
import { ValidateUserDetails } from '../utils/types';

export interface IAuthService {
  validateUser(userDetails: ValidateUserDetails): Promise<User | null>;
}
