import { Router } from "express";
import getUsersList from "../controllers/users/getUsersList.js";
import validate from "../middlewares/validation/validate.js";
import queryToFindUsers from "../utils/zodSchemas/users.js";
import rateLimiterMiddleware from "../middlewares/rateLimit/rateLimiter.js";
const usersRouter = Router();

usersRouter.get(
  "/",
  rateLimiterMiddleware({
    points: 20,
    duration: 60,
  }),
  validate({ schema: queryToFindUsers, options: ["query"] }),
  getUsersList,
);

export default usersRouter;
