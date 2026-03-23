import { RateLimiterRedis } from "rate-limiter-flexible";
import { redis } from "../../db/redis.js";
import type { Request, Response, NextFunction } from "express";

const rateLimiter = new RateLimiterRedis({
    storeClient: redis,
    keyPrefix: "rlflx",
    points: 10,
    duration: 1,
});

export async function rateLimiterMiddleware(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
        await rateLimiter.consume(req.ip!);
        next();
    } catch (err) {
        res.status(429).send("Too Many Requests");
    }
}