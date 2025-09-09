import { User } from './entities/User';
import { Session as SessionEntity } from './entities/Session';
import { Conversation } from './entities/Conversation';
import { Participant } from './entities/Participant';

const entities = [User, SessionEntity, Conversation, Participant];

export { User, SessionEntity, Conversation, Participant };
export default entities;
