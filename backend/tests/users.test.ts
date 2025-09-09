import request from "supertest";
import app from "../src/app";
import { clearCache } from "../src/cache/index";

describe("User API", () => {
  beforeEach(() => {
    clearCache();
  });

  it("should return 200 and user data on first fetch (miss)", async () => {
    const res = await request(app).get("/users/1");
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("id", 1);
    expect(res.body).toHaveProperty("name", "John Doe");
  });

  it("should return cached data instantly on second fetch (hit)", async () => {
    await request(app).get("/users/1"); // first fetch (cache miss)
    const start = Date.now();
    const res = await request(app).get("/users/1"); // cache hit
    const duration = Date.now() - start;

    expect(res.status).toBe(200);
    expect(duration).toBeLessThan(50); // should be fast
  });

  it("should return 404 for non-existing user", async () => {
    const { body, status } = await request(app).get("/users/999");
    expect(status).toBe(404);
    expect(body.errors).toMatch(/User not found/i);
  });

  it("should allow creating a new user", async () => {
    const res = await request(app).post("/users").send({
      id: 10,
      name: "Test User",
      email: "test@example.com",
    });

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({
      id: 10,
      name: "Test User",
      email: "test@example.com",
    });

    // Now fetching should be cached
    const getRes = await request(app).get("/users/10");
    expect(getRes.status).toBe(200);
    expect(getRes.body.name).toBe("Test User");
  });
});
