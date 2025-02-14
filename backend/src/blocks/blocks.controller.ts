import { Controller, Post, Body, Get, Param, Delete } from '@nestjs/common';
import { BlockService } from './blocks.service';
import { CreateBlockDto } from './dto/create-block.dto';

@Controller('block')
export class BlockController {
  constructor(private readonly blockService: BlockService) {}

  @Post()
  async blockUser(@Body() dto: CreateBlockDto) {
    return this.blockService.blockUser(dto);
  }

  @Get(':userId')
  async getBlockedUsers(@Param('userId') userId: number) {
    return this.blockService.getBlockedUsers(Number(userId));
  }

  @Delete(':id')
  async unblockUser(@Param('id') id: number) {
    return this.blockService.unblockUser(Number(id));
  }
}
