import { v7 as uuidv7 } from "uuid";
import { pool } from "../../db/connection.js";
import { io, getReceiverSocketId } from "../../websocket/socket.js";
import createNewMessage from "../../queries/messages/createNewMessage.js";

const sendMessage = async (req, res, next) => {
  try {
    const { senderName, message, receiverId } = res.locals.safeData;

    const senderId = req.user.id;
    const id = uuidv7();

    await pool.query(createNewMessage, [id, senderId, receiverId, message]);

    const newMessage = { from: senderName, message };

    const receiverSocketId = getReceiverSocketId(receiverId);
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("newMessage", newMessage);
    }

    return res.status(201).json(newMessage);
  } catch (error) {
    next(error);
  }
};

export default sendMessage;
