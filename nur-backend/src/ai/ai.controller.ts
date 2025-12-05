import { Controller, Post, Body } from '@nestjs/common';
import { AiService } from './ai.service';

export interface AiAskDto {
  query: string;
}

export interface AiResponse {
  content: string;
  sources: Array<{ type: string; reference: string; link?: string }>;
  confidence_score: number;
  ai_generated: boolean;
  requires_scholar_review: boolean;
}

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('ask')
  ask(@Body() body: AiAskDto): AiResponse {
    return this.aiService.ask(body.query);
  }
}
