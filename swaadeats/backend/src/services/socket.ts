import { Server } from 'socket.io';
import jwt from 'jsonwebtoken';
import { prisma } from './database';

interface AuthenticatedSocket extends Socket {
  userId?: string;
}

export function setupSocketHandlers(io: Server) {
  // Authentication middleware for socket connections
  io.use(async (socket: any, next) => {
    try {
      const token = socket.handshake.auth.token;
      if (!token) {
        return next(new Error('Authentication error'));
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any;
      const user = await prisma.user.findUnique({
        where: { id: decoded.userId },
        select: { id: true, status: true }
      });

      if (!user || user.status !== 'ACTIVE') {
        return next(new Error('Authentication error'));
      }

      socket.userId = user.id;
      next();
    } catch (error) {
      next(new Error('Authentication error'));
    }
  });

  io.on('connection', (socket: AuthenticatedSocket) => {
    console.log(`User ${socket.userId} connected`);

    // Join user to their personal room for order updates
    socket.join(`user:${socket.userId}`);

    // Handle order tracking subscription
    socket.on('subscribe:order', (orderId: string) => {
      socket.join(`order:${orderId}`);
    });

    socket.on('unsubscribe:order', (orderId: string) => {
      socket.leave(`order:${orderId}`);
    });

    // Handle real-time chat (future feature)
    socket.on('join:chat', (chatId: string) => {
      socket.join(`chat:${chatId}`);
    });

    socket.on('leave:chat', (chatId: string) => {
      socket.leave(`chat:${chatId}`);
    });

    socket.on('disconnect', () => {
      console.log(`User ${socket.userId} disconnected`);
    });
  });

  return io;
}

// Helper functions to emit events
export function emitOrderUpdate(io: Server, orderId: string, update: any) {
  io.to(`order:${orderId}`).emit('order:update', update);
}

export function emitUserNotification(io: Server, userId: string, notification: any) {
  io.to(`user:${userId}`).emit('notification', notification);
}

export function emitDeliveryUpdate(io: Server, orderId: string, location: any) {
  io.to(`order:${orderId}`).emit('delivery:location', location);
}