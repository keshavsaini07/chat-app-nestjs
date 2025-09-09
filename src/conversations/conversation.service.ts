import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { IConversationsService } from './conversations';
import { CreateConversationParams } from '../utils/types';
import { InjectRepository } from '@nestjs/typeorm';
import { Conversation, Participant, User } from '../utils/typeorm';
import { Repository } from 'typeorm';
import { Services } from '../utils/constants';
import { type IParticipantsService } from '../participants/participants';
import { type IUserService } from '../users/user';

@Injectable()
export class ConversationsService implements IConversationsService {
  constructor(
    @InjectRepository(Conversation)
    private readonly conversationRepository: Repository<Conversation>,
    @Inject(Services.PARTICIPANTS)
    private readonly participantsService: IParticipantsService,
    @Inject(Services.USERS) private readonly userService: IUserService,
  ) {}
  async createConversation(user: User, params: CreateConversationParams) {
    const { authorId, recipientId } = params;
    const userDB = await this.userService.findUser({ id: user.id });
    const participants: Participant[] = [];
    if (userDB && !userDB.participant) {
      const participant = await this.createParticipantandSaveUser(
        userDB,
        authorId,
      );
      participants.push(participant);
    } else participants.push(userDB!.participant);

    const recipient = await this.userService.findUser({
      id: recipientId,
    });
    if (recipient) {
      if (!recipient.participant) {
        const participant = await this.createParticipantandSaveUser(
          recipient,
          recipientId,
        );
        participants.push(participant);
      } else participants.push(recipient.participant);
    } else {
      throw new HttpException(
        'Cannot create conversation.',
        HttpStatus.BAD_REQUEST,
      );
    }

    const conversation = this.conversationRepository.create({
      participants,
    });
    return this.conversationRepository.save(conversation);
  }

  private async createParticipantandSaveUser(user: User, id: number) {
    const participant = await this.participantsService.createParticipant({
      id,
    });
    user.participant = participant;
    await this.userService.saveUser(user);
    return participant;
  }
}
