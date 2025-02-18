import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  ConnectedSocket,
  MessageBody,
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
export class ChatGateway {
  @WebSocketServer() server: Server;
  private onlineUsers = new Map<number, string>();

  constructor(
    private jwtService: JwtService,
    private prismaService: PrismaService,
  ) {}

  async handleConnection(client: Socket) {
    console.log(`client connected: `, client.id);
  }

  handleDisconnect(client: Socket) {
    console.log(`client disconnected: `, client.id);
  }

  @SubscribeMessage('sendMessage')
  async handleMessage(
    @ConnectedSocket() client: Socket,
    @MessageBody()
    data: { receiverId: number; messageContent: string; senderId: number },
  ) {
    console.log('here');
    const senderId = this.getUserIdFromSocket(client);
    if (!senderId) {
      return { error: 'Unauthorized' };
    }

    const match = await this.prismaService.match.findMany({
      where: {
        OR: [
          { user1Id: data.senderId, user2Id: data.receiverId },
          { user1Id: data.receiverId, user2Id: data.senderId },
        ],
      },
    });

    console.log(match);

    if (match.length === 0) {
      // Check if no matches found
      return { error: 'You can only message matched users' };
    }
    console.log('Received message data', data);

    // Save message
    const message = await this.prismaService.message.create({
      data: {
        senderId: data.senderId,
        receiverId: data.receiverId,
        messageContent: data.messageContent,
        sentAt: new Date(),
      },
      include: {
        sender: true,
        receiver: true,
      },
    });

    console.log(message);
    const senderSocketId = this.onlineUsers.get(data.senderId);
    if (senderSocketId) {
      this.server.to(senderSocketId).emit('newMessage', message);
    }

    // Send to receiver if online
    const receiverSocketId = this.onlineUsers.get(data.receiverId);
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
