import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { IConversationsService } from './conversations';
import { CreateConversationParams } from '../utils/types';
import { InjectRepository } from '@nestjs/typeorm';
import { Conversation, User } from '../utils/typeorm';
import { Repository } from 'typeorm';
import { Services } from '../utils/constants';
import { type IUserService } from '../users/user';

@Injectable()
export class ConversationsService implements IConversationsService {
  constructor(
    @InjectRepository(Conversation)
    private readonly conversationRepository: Repository<Conversation>,
    @Inject(Services.USERS) private readonly userService: IUserService,
  ) {}

  getConversations(id: number): Promise<Conversation[]> {
    console.log('In conversations service');

    return this.conversationRepository
      .createQueryBuilder('conversation')
      .leftJoinAndSelect('conversation.lastMessageSent', 'lastMessageSent')
      .leftJoin('conversation.creator', 'creator')
      .addSelect([
        'creator.id',
        'creator.firstName',
        'creator.lastName',
        'creator.email',
      ])
      .leftJoin('conversation.recipient', 'recipient')
      .addSelect([
        'recipient.id',
        'recipient.firstName',
        'recipient.lastName',
        'recipient.email',
      ])
      .where('creator.id = :id', { id })
      .orWhere('recipient.id = :id', { id })
      .orderBy('conversation.lastMessageSentAt', 'DESC')
      .getMany();
  }

  async findConversationById(id: number): Promise<Conversation | null> {
    return this.conversationRepository.findOne({
      where: { id },
      relations: ['creator', 'recipient'],
    });
  }

  async createConversation(user: User, params: CreateConversationParams) {
    const { recipientId } = params;
    if (user.id === recipientId) {
      throw new HttpException(
        'Cannot Create Conversation.',
        HttpStatus.BAD_REQUEST,
      );
    }
    const existingConversation = await this.conversationRepository.findOne({
      where: [
        {
          creator: { id: user.id },
          recipient: { id: recipientId },
        },
        {
          creator: { id: recipientId },
          recipient: { id: user.id },
        },
      ],
    });

    console.log(existingConversation);

    if (existingConversation) {
      throw new HttpException(
        'Conversation already exists!',
        HttpStatus.CONFLICT,
      );
    }

    const recipient = await this.userService.findUser({ id: recipientId });

    if (!recipient) {
      throw new HttpException('Recipient not found.', HttpStatus.BAD_REQUEST);
    }
    const conversation = this.conversationRepository.create({
      creator: user,
      recipient: recipient,
    });
    return this.conversationRepository.save(conversation);
  }
}
