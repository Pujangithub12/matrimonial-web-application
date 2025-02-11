import { Controller, Get, Param } from '@nestjs/common';
import { NotificationsService } from './notifications.service';

@Controller('notifications')
export class NotificationsController {
  constructor(private notificationService: NotificationsService) {}

  @Get(':userId')
  async getNotifications(@Param('userId') userId: number) {
    return this.notificationService.createNotifications(userId, 'New notification');
  }
}