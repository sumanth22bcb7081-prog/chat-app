import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import messageRoutes from './routes/messages.js';
import roomRoutes from './routes/rooms.js';
import { verifyToken } from './middleware/auth.js';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

app.use(express.json());
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
}));

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/chatapp')
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.log('❌ MongoDB connection error:', err));

app.use('/api/auth', authRoutes);
app.use('/api/messages', verifyToken, messageRoutes);
app.use('/api/rooms', verifyToken, roomRoutes);

const onlineUsers = new Map();

io.on('connection', (socket) => {
  console.log('👤 New user connected:', socket.id);

  socket.on('user_join', (data) => {
    const { userId, username, roomId } = data;
    socket.join(roomId);
    onlineUsers.set(userId, { socketId: socket.id, username, roomId });
    io.to(roomId).emit('user_joined', {
      userId,
      username,
      message: `${username} joined the room`,
      timestamp: new Date(),
    });
    io.to(roomId).emit('online_users', Array.from(onlineUsers.values()));
  });

  socket.on('send_message', (data) => {
    const { userId, username, roomId, message, timestamp } = data;
    io.to(roomId).emit('receive_message', {
      userId,
      username,
      message,
      timestamp,
      roomId,
    });
  });

  socket.on('typing', (data) => {
    const { roomId, username } = data;
    socket.to(roomId).emit('user_typing', { username });
  });

  socket.on('stop_typing', (data) => {
    const { roomId, username } = data;
    socket.to(roomId).emit('user_stop_typing', { username });
  });

  socket.on('disconnect', () => {
    const user = Array.from(onlineUsers.entries()).find(([, v]) => v.socketId === socket.id);
    if (user) {
      const [userId, { username, roomId }] = user;
      onlineUsers.delete(userId);
      io.to(roomId).emit('user_left', {
        userId,
        username,
        message: `${username} left the room`,
        timestamp: new Date(),
      });
      io.to(roomId).emit('online_users', Array.from(onlineUsers.values()));
    }
  });
});

const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
