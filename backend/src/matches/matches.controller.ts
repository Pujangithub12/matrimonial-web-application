import { Body, Controller, Post, UsePipes, ValidationPipe } from '@nestjs/common';
import { MatchesService } from './matches.service';
import { MatchDto } from './dto/create-match.dto';

@Controller('matches')
export class MatchesController {
  constructor(private readonly matchesService: MatchesService) {}

  @Post()
  @UsePipes(new ValidationPipe({ transform: true }))
  async createMatch(@Body() matchDto: MatchDto) {
    return this.matchesService.createMatch(matchDto.user1Id, matchDto.user2Id);
  }
}
