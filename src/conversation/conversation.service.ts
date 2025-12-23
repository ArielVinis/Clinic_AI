import { Injectable } from '@nestjs/common';
import { WhatsappProvider } from './providers/whatsapp.client';
import { OpenaiProvider } from './providers/openai.client';

@Injectable()
export class ConversationService {
  constructor(
    private readonly whatsappProvider: WhatsappProvider, 
    private readonly openaiProvider: OpenaiProvider,
  ) {}

  async handleWhatsappMessage(from: string, text: string): Promise<void> {
    const replied = await this.openaiProvider.reply(text);

    console.log('Pergunta: ', text);
    console.log('Resposta: ', replied);

    const id = await this.whatsappProvider.send(from, replied);
    console.log('ID Mensagem: ', id);
  }
}
