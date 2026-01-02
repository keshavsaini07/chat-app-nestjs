import { Conversation, Message } from '../utils/typeorm';
import { CreateMessageParams } from '../utils/types';

export interface IMessageService {
  createMessage(params: CreateMessageParams): Promise<{
    message: Message;
    conversation: Conversation;
  }>;
  getMessagesByConversationId(conversationId: number): Promise<Message[]>;
}
