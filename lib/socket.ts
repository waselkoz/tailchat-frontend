import io from 'socket.io-client';

export type IoSocket = ReturnType<typeof io>;
/** Socket instance with optional user id (set by app after connect). */
export type SocketWithUser = IoSocket & { userId?: string };

let socket: IoSocket | null = null;

export const initSocket = (token: string): IoSocket => {
  if (socket && socket.connected) return socket;
  
  socket = io(process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:8080', {
    auth: { token },
    transports: ['websocket'],
    autoConnect: true,
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 1000,
  });
  
  socket.on('connect', () => {
    console.log('Socket connected:', socket?.id);
  });
  
  socket.on('disconnect', () => {
    console.log('Socket disconnected');
  });
  
  socket.on('connect_error', (error: Error) => {
    console.error('Socket connection error:', error);
  });
  
  return socket;
};

export const getSocket = (): IoSocket | null => {
  return socket;
};

export const disconnectSocket = (): void => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};