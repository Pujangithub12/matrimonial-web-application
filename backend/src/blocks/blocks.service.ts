import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBlockDto } from './dto/create-block.dto';

@Injectable()
export class BlockService {
  constructor(private prismaService: PrismaService) {}

  async blockUser(dto: CreateBlockDto) {
    return await this.prismaService.block.create({
      data: {
        blockerId: dto.blockerId,
        blockedId: dto.blockedId,
      },
    });
  }

  async getBlockedUsers(userId: number) {
    return await this.prismaService.block.findMany({
      where: { blockerId: userId },
      include: { blocked: true },
    });
  }

  async unblockUser(id: number) {
    return await this.prismaService.block.delete({
      where: { id },
    });
  }
}
