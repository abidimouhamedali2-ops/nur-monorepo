import { Injectable } from '@nestjs/common';
import { AiResponse } from './ai.controller';

@Injectable()
export class AiService {
  ask(query: string): AiResponse {
    const isSensitive = /fatwa|juridique|halal|haram/i.test(query);
    const confidence = isSensitive ? 60 : 85;

    return {
      content: isSensitive
        ? `[IA] Je ne peux pas donner de réponse juridique (fatwa). Veuillez consulter un savant qualifié.`
        : `[IA] Voici une réponse basée sur les sources que j’ai trouvées : ${query}`,
      sources: [
        {
          type: 'quran',
          reference: '2:255',
          link: 'https://quran.com/2/255',
        },
        {
          type: 'hadith',
          reference: 'Sahih al-Bukhari 1',
          link: 'https://sunnah.com/bukhari/1',
        },
      ],
      confidence_score: confidence,
      ai_generated: true,
      requires_scholar_review: isSensitive,
    };
  }
}
