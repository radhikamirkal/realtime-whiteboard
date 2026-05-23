import express
  from 'express';

import http
  from 'http';

import cors
  from 'cors';

import { Server }
  from 'socket.io';

import { prisma }
  from './config/prisma';

const app = express();

app.use(cors());

app.use(express.json());

const server =
  http.createServer(app);

const io =
  new Server(server, {
    cors: {
      origin: '*'
    }
  });

app.get(
  '/session/:roomId',
  async (req, res) => {

    const { roomId } =
      req.params;

    const session =
      await prisma.whiteboardSession
        .findUnique({
          where: {
            roomId
          }
        });

    res.json(session);
  }
);

app.post(
  '/session',
  async (req, res) => {

    const {
      roomId,
      canvasData
    } = req.body;

    const session =
      await prisma.whiteboardSession
        .upsert({
          where: {
            roomId
          },

          update: {
            canvasData
          },

          create: {
            roomId,
            canvasData
          }
        });

    res.json(session);
  }
);

const roomUsers:
  Record<string, string[]> = {};

io.on(
  'connection',
  (socket) => {

    console.log(
      'User connected'
    );

   socket.on(
  'join-room',
  (
    roomId: string,
    userId: string
  ) => {

    socket.join(roomId);

    if (!roomUsers[roomId]) {
      roomUsers[roomId] = [];
    }

    roomUsers[roomId]
      .push(userId);

    io.to(roomId)
      .emit(
        'users-update',
        roomUsers[roomId]
      );

    console.log(
      `Joined room ${roomId}`
    );
  }
);

    socket.on(
      'draw',
      (data) => {

        socket
          .to(data.roomId)
          .emit('draw', data);
      }
    );

    socket.on(
      'cursor-move',
      (data) => {

        socket
          .to(data.roomId)
          .emit(
            'cursor-move',
            data
          );
      }
    );

    socket.on(
      'chat-message',
      (data) => {

        io.to(data.roomId)
          .emit(
            'chat-message',
            data
          );
      }
    );

    socket.on(
      'disconnect',
      () => {

        console.log(
          'User disconnected'
        );
      }
    );
  }
);

server.listen(
  5000,
  () => {

    console.log(
      'Server running on port 5000'
    );
  }
);