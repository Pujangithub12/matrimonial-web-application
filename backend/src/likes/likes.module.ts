// src/likes/likes.module.ts
import { Module } from '@nestjs/common';
import { LikesService } from './likes.service';
import { LikesController } from './likes.controller';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationsModule } from '../notifications/notifications.module'; // Import the NotificationsModule

@Module({
  imports: [NotificationsModule], // Import the module here
  controllers: [LikesController],
  providers: [LikesService, PrismaService],
})
export class LikesModule {}