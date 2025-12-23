import { Module } from '@nestjs/common';
import { ConversationService } from './conversation.service';
import { ConversationController } from './conversation.controller';
import { WhatsappProvider } from './providers/whatsapp.client';
import { OpenaiProvider } from './providers/openai.client';

@Module({
  controllers: [ConversationController],
  providers: [ConversationService, WhatsappProvider, OpenaiProvider],
})
export class ConversationModule {}
