import { Router } from "express";
import uploadprofilePic from "../middlewares/upload/uploadAvatar.js";
import addProfilePic from "../controllers/user/addProfilePic.js";
import getUserProfile from "../controllers/user/getUserProfile.js";
import rateLimiterMiddleware from "../middlewares/rateLimit/rateLimiter.js";

const userRouter = Router();

userRouter.get(
  "/profile",
  rateLimiterMiddleware({
    points: 30,
    duration: 60,
  }),
  getUserProfile,
);
userRouter.post(
  "/upload",
  rateLimiterMiddleware({
    points: 3,
    duration: 60,
  }),
  uploadprofilePic,
  addProfilePic,
);

export default userRouter;
