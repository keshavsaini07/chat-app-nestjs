import { Conversation, User } from '../utils/typeorm';
import { CreateConversationParams } from '../utils/types';

export interface IConversationsService {
  createConversation(user: User, conversationParams: CreateConversationParams);
  findConversationById(id: number): Promise<Conversation | null>;
  getConversations(id: number): Promise<Conversation[]>;
}
