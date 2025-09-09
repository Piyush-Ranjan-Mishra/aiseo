import { LRUCache } from "lru-cache";
export const cacheStats = {
  hits: 0,
  misses: 0,
  responseTimes: [] as number[],
};

const options = {
  max: 500,
  ttl: 1000 * 60, // 60s
};

export const userCache = new LRUCache(options);

export const clearCache = () => {
  userCache.clear();
  cacheStats.hits = 0;
  cacheStats.misses = 0;
  cacheStats.responseTimes = [];
};
