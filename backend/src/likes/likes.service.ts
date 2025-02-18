import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';

@Injectable()
export class LikesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly notificationsService: NotificationsService,
  ) {}

  async likeUser(userId: number, likedId: number) {
    const like = await this.prisma.like.create({
      data: { userId, likedId },
    });

    // Send a real-time notification to the liked user
    await this.notificationsService.sendNotification({
      userId: likedId,
      message: `User ${userId} liked you!`,
    });

    return like;
  }

  async getAllLikes() {
    return this.prisma.like.findMany({
      include: {
        user: true,
      },
    });
  }

  // New method to get likes by userId
  async getLikesByUserId(userId: number) {
    return this.prisma.like.findMany({
      where: {
        userId: userId,
      },
      include: {
        user: true,
      },
    });
  }
}

// import { Injectable } from '@nestjs/common';
// import { PrismaService } from '../prisma/prisma.service';
// import { NotificationsService } from '../notifications/notifications.service';

// @Injectable()
// export class LikesService {
//   constructor(
//     private readonly prisma: PrismaService,
//     private readonly notificationsService: NotificationsService,
//   ) {}

//   async likeUser(userId: number, likedId: number) {
//     const like = await this.prisma.like.create({
//       data: { userId, likedId },
//     });

//     // Send a real-time notification to the liked user
//     await this.notificationsService.sendNotification({
//       userId: likedId,
//       message: `User ${userId} liked you!`,
//     });

//     return like;
//   }
//   async getAllLikes() {
//     return this.prisma.like.findMany({
//       include: {
//         user: true,
//       },
//     });
//   }
//   async getLikesByUserId(userId: number) {
//     return this.prisma.like.findMany({
//       where: {
//         userId: userId,
//       },
//       include: {
//         user: true,
//       },
//     });
//   }
// }
