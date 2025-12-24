import { User } from './entities/User';
import { Session as SessionEntity } from './entities/Session';
import { Conversation } from './entities/Conversation';
import { Message } from './entities/Message';

const entities = [User, SessionEntity, Conversation, Message];

export { User, SessionEntity, Conversation, Message };
export default entities;
