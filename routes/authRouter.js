import { Router } from "express";
import signup from "../controllers/auth/signup.js";
import login from "../controllers/auth/login.js";
import logout from "../controllers/auth/logout.js";
import validate from "../middlewares/validation/validate.js";
import { loginSchema, signupSchema } from "../utils/zodSchemas/auth.js";
import rateLimiterMiddleware from "../middlewares/rateLimit/rateLimiter.js";

const authRouter = Router();

authRouter.post(
  "/signup",
  rateLimiterMiddleware({
    points: 5,
    duration: 120,
  }),
  validate({ schema: signupSchema, options: ["body"], check: true }),
  signup,
);
authRouter.post(
  "/login",
  rateLimiterMiddleware({
    points: 5,
    duration: 120,
  }),
  validate({ schema: loginSchema, options: ["body"] }),
  login,
);
authRouter.post("/logout", logout);

export default authRouter;
