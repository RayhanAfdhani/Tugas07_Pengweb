import { Body, Controller, HttpCode, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { AiService } from './ai.service.js';
import { GameDraftDto } from './dto/game-draft.dto.js';

@UseGuards(JwtAuthGuard)
@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  // Hanya membuat draf. Tidak menulis apa pun ke database.
  @Post('game-draft')
  @HttpCode(200)
  draft(@Body() dto: GameDraftDto) {
    return this.aiService.draftGame(dto.text);
  }
}
