import { User } from './entities/User';
import { Session as SessionEntity } from './entities/Session';
import { Conversation } from './entities/Conversation';

const entities = [User, SessionEntity, Conversation];

export { User, SessionEntity, Conversation };
export default entities;
