import { Body, Controller, Post } from '@nestjs/common';
import { ConversationService } from './conversation.service';

@Controller('conversation')
export class ConversationController {
  constructor(private readonly conversationService: ConversationService) {}

  @Post('webhook')
  async webhook(
    @Body('from') from: string,
    @Body('text') text: string,
  ): Promise<boolean> {

    await this.conversationService.handleWhatsappMessage(from, text);
    return true;
  } 
}
