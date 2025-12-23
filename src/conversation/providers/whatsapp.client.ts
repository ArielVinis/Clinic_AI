import { HttpService } from "@nestjs/axios";
import { Injectable } from "@nestjs/common";
import { WhatsappRequestInput, WhatsappRequestOutput } from "./types";
import { lastValueFrom } from "rxjs";

@Injectable()
export class WhatsappProvider {
  constructor(private readonly httpService: HttpService) {}

  async send(to: string, text: string): Promise<string> {
    const payload: WhatsappRequestInput = {
      messaging_product: 'whatsapp',
      to,
      type: 'text',
      text: {
        preview_url: false,
        body: text,
      },
    };

    const response = await lastValueFrom(
      this.httpService.post<WhatsappRequestOutput>(
        String(process.env.WHATSAPP_API_URL), 
        payload,
        {
          headers: {
            'Authorization': `Bearer ${process.env.WHATSAPP_TOKEN}`,
            'Content-Type': 'application/json',
          },
        }
      )
    );

    const [ message ] = response.data.messages;
    return message.id;
  }
}