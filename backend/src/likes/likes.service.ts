import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';

@Injectable()
export class LikesService {
  constructor(
    private prisma: PrismaService,
    private notificationService: NotificationsService,
  ) {}

  async likeUser(userId: number, likedId: number) {
    const like = await this.prisma.like.create({
      data: {
        userId,
        likedId,
      },
    });

    // Trigger notification for the liked user
    await this.notificationService.createNotifications(
      likedId,
      `Someone liked you!`,
    );

    return like;
  }
}