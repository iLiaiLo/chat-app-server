import { RateLimiterMemory } from "rate-limiter-flexible";
import AppError from "../../errorHandlers/AppError.js";

const rateLimiterMiddleware = ({ points, duration }) => {
  const rateLimiter = new RateLimiterMemory({ points, duration });
  return async (req, res, next) => {
    try {
      const limitKey = req.user && req.user.id ? req.user.id : req.ip;
      const rateLimiterRes = await rateLimiter.consume(limitKey);

      res.set({
        "Retry-After": rateLimiterRes.msBeforeNext / 1000,
        "X-RateLimit-Limit": points,
        "X-RateLimit-Remaining": rateLimiterRes.remainingPoints,
        "X-RateLimit-Reset": Math.ceil(
          (Date.now() + rateLimiterRes.msBeforeNext) / 1000,
        ),
      });

      next();
    } catch (error) {
      if (typeof error?.msBeforeNext !== "number") {
        return next(error);
      }

      const retryAfter = Math.ceil(error.msBeforeNext / 1000);

      res.set("Retry-After", retryAfter);

      const limitError = new AppError(
        `Too many requests. Please try again later. you can retry after ${retryAfter} seconds`,
        429,
      );
      return next(limitError);
    }
  };
};

export default rateLimiterMiddleware;
