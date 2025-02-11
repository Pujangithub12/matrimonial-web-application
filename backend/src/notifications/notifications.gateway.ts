import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';


@WebSocketGateway(3001,{cors:{origin:'3001'}, transports:['websocket']})
@WebSocketGateway()
export class NotificationsGateway {
  @WebSocketServer()
  server: Server;

  sendNotification(userId: number, message: string) {
    this.server.emit(`user-${userId}`, { message });
  }
}