// src/notifications/notifications.module.ts
import { Module } from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationsGateway } from './notifications.gateway';

@Module({
  providers: [NotificationsService, PrismaService,NotificationsGateway],
  exports: [NotificationsService,NotificationsGateway], // Export the service so other modules can use it
})
export class NotificationsModule {}