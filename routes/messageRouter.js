import { Router } from "express";
import getMessages from "../controllers/message/getMessages.js";
import sendMessage from "../controllers/message/sendMessage.js";
import validate from "../middlewares/validation/validate.js";
import { messageSchema, querySchema } from "../utils/zodSchemas/message.js";
import rateLimiterMiddleware from "../middlewares/rateLimit/rateLimiter.js";
const messageRouter = Router();

messageRouter.get(
  "/",
  rateLimiterMiddleware({ points: 20, duration: 60 }),
  validate({ schema: querySchema, options: ["query"] }),
  getMessages,
);
messageRouter.post(
  "/send",
  rateLimiterMiddleware({ points: 20, duration: 60 }),
  validate({ schema: messageSchema, options: ["body"] }),
  sendMessage,
);

export default messageRouter;
