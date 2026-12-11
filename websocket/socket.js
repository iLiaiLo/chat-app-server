import { Server } from "socket.io";
import { server } from "../init/start.js";

import socketUserIdSchema from "../utils/socketSchemas/userIdSchema.js";

const io = new Server(server, {
  cors: {
    origin: ["*"], //for testing environment
    methods: ["GET", "POST"],
  },
});

const userSocketMap = new Map();

const getReceiverSocketId = (receiverId) => {
  return userSocketMap.get(receiverId);
};

io.use((socket, next) => {
  try {
    const userId = socket.handshake.query.userId;
    const result = socketUserIdSchema.safeParse(userId);
    if (!result.success) {
      return next(new Error("invalid user id"));
    }

    socket.userId = result.data;

    next();
  } catch (error) {
    next(error);
  }
});

io.on("connection", (socket) => {
  console.log("user connected", socket.id);

  const userId = socket.userId;

  if (!userSocketMap.has(userId)) userSocketMap.set(userId, socket.id);

  io.emit("getOnlineUsers", [...userSocketMap.keys()]);

  socket.on("disconnect", () => {
    console.log("user disconnected", socket.id);
    userSocketMap.delete(userId);
    io.emit("getOnlineUsers", [...userSocketMap.keys()]);
  });
});

export { io, getReceiverSocketId };
