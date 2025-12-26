// import { Message } from '../utils/typeorm';
import { Message } from '../utils/typeorm';
import { CreateMessageParams } from '../utils/types';

export interface IMessageService {
  createMessage(params: CreateMessageParams): Promise<void>;
  getMessagesByConversationId(conversationId: number): Promise<Message[]>;
}
