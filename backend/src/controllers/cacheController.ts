import { Request, Response } from "express";
import { clearCache, userCache, cacheStats } from "../cache";

export class CacheController {
  static clear(req: Request, res: Response) {
    clearCache();
    res.json({ message: "Cache cleared" });
  }

  static status(req: Request, res: Response) {
    const avgResponseTime =
      cacheStats.responseTimes.length > 0
        ? cacheStats.responseTimes.reduce((a, b) => a + b, 0) /
          cacheStats.responseTimes.length
        : 0;

    res.json({
      size: userCache.size,
      hits: cacheStats.hits,
      misses: cacheStats.misses,
      avgResponseTime,
    });
  }
}
