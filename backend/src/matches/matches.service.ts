// src/match/matches.service.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';

@Injectable()
export class MatchesService {
  constructor(
    private prisma: PrismaService,
    private notificationsService: NotificationsService, // Inject the service
  ) {}

  async createMatch(user1Id: number, user2Id: number) {
    const match = await this.prisma.match.create({
      data: {
        user1Id,
        user2Id,
      },
    });

    // Trigger notifications for both users
    await this.notificationsService.createNotifications(
      user1Id,
      `You matched with user ${user2Id}!`,
    );
    await this.notificationsService.createNotifications(
      user2Id,
      `You matched with user ${user1Id}!`,
    );

    return match;
  }
}