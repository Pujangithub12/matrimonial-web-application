import { Body, Controller, Get, Param, Post, Patch, UsePipes, ValidationPipe } from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { NotificationDto } from './dto/notifications.dto';

@Controller('notifications')
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  // API to send a notification
  @Post()
  @UsePipes(new ValidationPipe({ transform: true }))
  async sendNotification(@Body() notificationDto: NotificationDto) {
    return this.notificationsService.sendNotification(notificationDto);
  }

  // API to fetch all notifications for a user
  @Get(':userId')
  async getUserNotifications(@Param('userId') userId: number) {
    return this.notificationsService.getUserNotifications(userId);
  }

  // API to mark a notification as read
  @Patch(':id')
  async markAsRead(@Param('id') id: number) {
    return this.notificationsService.markAsRead(id);
  }
}
