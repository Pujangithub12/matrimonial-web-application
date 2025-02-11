// src/notifications/notifications.service.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationsGateway } from './notifications.gateway';

@Injectable()
export class NotificationsService {
  constructor(
    private prisma: PrismaService,
    private notificationsGateway: NotificationsGateway, // Inject the gateway
  ) {}

  async createNotifications(userId: number, message: string) {
    const notification = await this.prisma.notification.create({
      data: {
        userId,
        message,
        isRead: false,
      },
    });

    // Emit real-time notification to the user
    this.notificationsGateway.sendNotification(userId, message);

    return notification;
  }
}