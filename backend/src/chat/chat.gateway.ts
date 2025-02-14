import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';

@WebSocketGateway({
  cors: {
    origin: process.env.CLIENT_URL,
    credentials: true,
  },
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer() server: Server;
  private onlineUsers = new Map<number, string>();

  constructor(
    private jwtService: JwtService,
    private prismaService: PrismaService,
  ) {}

  async handleConnection(client: Socket) {
    try {
      const token = client.handshake.auth.token;
      const payload = this.jwtService.verify(token);
      const userId = payload.sub;

      this.onlineUsers.set(userId, client.id);
      this.server.emit('onlineUsers', Array.from(this.onlineUsers.keys()));
    } catch (error) {
      client.disconnect();
    }
  }

  handleDisconnect(client: Socket) {
    const userId = this.getUserIdFromSocket(client);
    if (userId) {
      this.onlineUsers.delete(userId);
      this.server.emit('onlineUsers', Array.from(this.onlineUsers.keys()));
    }
  }

  @SubscribeMessage('sendMessage')
  async handleMessage(
    client: Socket,
    payload: { receiverId: number; content: string },
  ) {
    const senderId = this.getUserIdFromSocket(client);

    // Check match using your schema's relation names
    const match = await this.prismaService.match.findFirst({
      where: {
        OR: [
          { user1Id: senderId, user2Id: payload.receiverId },
          { user1Id: payload.receiverId, user2Id: senderId },
        ],
      },
    });

    if (!match) {
      return { error: 'You can only message matched users' };
    }

    // Save message
    const message = await this.prismaService.message.create({
      data: {
        sender: { connect: { id: senderId } },
        receiver: { connect: { id: payload.receiverId } },
        messageContent: payload.content,
        sentAt: new Date(),
      },
      include: {
        sender: true,
        receiver: true,
      },
    });

    // Send to receiver if online
    const receiverSocketId = this.onlineUsers.get(payload.receiverId);
    if (receiverSocketId) {
      this.server.to(receiverSocketId).emit('newMessage', message);
    }

    return message;
  }

  private getUserIdFromSocket(client: Socket): number | null {
    try {
      const token = client.handshake.auth.token;
      const payload = this.jwtService.verify(token);
      return payload.sub;
    } catch {
      return null;
    }
  }
}
