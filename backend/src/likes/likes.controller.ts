import { Controller, Post, Body } from '@nestjs/common';
import { LikesService } from './likes.service';

@Controller('likes')
export class LikesController {
  constructor(private likeService: LikesService) {}

  @Post()
  async likeUser(@Body('userId') userId: number, @Body('likedId') likedId: number) {
    return this.likeService.likeUser(userId, likedId);
  }
}