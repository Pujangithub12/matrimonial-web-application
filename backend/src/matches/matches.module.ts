// src/match/match.module.ts
import { Module } from '@nestjs/common';
import { MatchesService } from './matches.service';
import { MatchesController } from './matches.controller';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationsModule } from '../notifications/notifications.module'; // Import the NotificationsModule

@Module({
  imports: [NotificationsModule], // Import the module here
  controllers: [MatchesController],
  providers: [MatchesService, PrismaService],
})
export class MatchModule {}