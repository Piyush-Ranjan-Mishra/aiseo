import { mockUsers } from "../data/mockUsers";
import { userCache, cacheStats } from "../cache";

export class UserService {
  private pendingFetches: Map<number, Promise<any>> = new Map();

  async getUserById(id: number) {
    const key = `user:${id}`;
    const start = Date.now();

    if (userCache.has(key)) {
      cacheStats.hits++;
      const data = userCache.get(key);
      cacheStats.responseTimes.push(Date.now() - start);
      return data;
    }

    cacheStats.misses++;

    if (!this.pendingFetches.has(id)) {
      const fetchPromise = new Promise((resolve, reject) => {
        const user = mockUsers[id];
        if (user) {
          userCache.set(key, user);
          resolve(user);
        } else {
          resolve({ status: 404, message: "User not found" }); // pass structured error
        }
      });

      this.pendingFetches.set(id, fetchPromise);
      fetchPromise.finally(() => this.pendingFetches.delete(id));
    }

    const result = await this.pendingFetches.get(id);
    cacheStats.responseTimes.push(Date.now() - start);
    return result;
  }

  async createUser(id: number, name: string, email: string) {
    if (mockUsers[id]) throw new Error("User already exists");
    mockUsers[id] = { id, name, email };
    userCache.set(`user:${id}`, mockUsers[id]);
    return mockUsers[id];
  }
}
