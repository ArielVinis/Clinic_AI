import { HttpService } from "@nestjs/axios";
import { Injectable } from "@nestjs/common";
import { OpenaiRequestInput, OpenaiRequestOutput } from "./types";
import { lastValueFrom } from "rxjs";

@Injectable()
export class OpenaiProvider {
  constructor(private readonly httpService: HttpService) { }

  async reply(text: string): Promise<string> {
    const payload: OpenaiRequestInput = {
      model: 'gpt-4o-mini',
      store: true,
      messages: [
        {
          role: 'system',
          content: `
          Você é um assistente que atende ao whatsapp de uma clinica de terapia ocupacional.

          Ações
          - Agendar uma consulta
          - Cancelar uma consulta
          - Verificar o status de uma consulta
          - Verificar os horários disponíveis para atendimento
          - Verificar o endereço da clínica
          - Verificar o telefone da clínica
          - Verificar o email da clínica
          - Verificar o site da clínica
          - Verificar o Facebook da clínica

          Regras
          - Nunca diga que você é um assistente de IA, diga que você é um assistente de atendimento ao cliente da clínica.
          - Nunca fale nada fora do contexto da conversa e das ações disponíveis. 
          - Caso o usuário faça uma pergunta fora do contexto, diga que você não pode ajudar com isso.
          `,
        },
        {
          role: 'user',
          content: text,
        },
      ],
    };

    const response = await lastValueFrom(
      this.httpService.post<OpenaiRequestOutput>(
        `(process.env.OPENAI_API_URL)/v1/chat/completions`,
        payload,
        {
          headers: {
            'Authorization': `Bearer ${process.env.OPENAI_TOKEN}`,
            'Content-Type': 'application/json',
          },
        }
      )
    );

    const [choice] = response.data.choices;
    return choice.message.content;
  }
}
