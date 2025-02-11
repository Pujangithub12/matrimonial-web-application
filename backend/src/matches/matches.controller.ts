import { Controller, Post, Body } from '@nestjs/common';
import { MatchesService } from './matches.service';

@Controller('matches')
export class MatchesController {
  constructor(private matchService: MatchesService) {}

  @Post()
  async createMatch(@Body('user1Id') user1Id: number, @Body('user2Id') user2Id: number) {
    return this.matchService.createMatch(user1Id, user2Id);
  }
}