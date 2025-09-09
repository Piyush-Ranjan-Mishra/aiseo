"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../src/app"));
const index_1 = require("../src/cache/index");
describe("Cache API", () => {
    beforeEach(() => {
        (0, index_1.clearCache)();
    });
    it("should clear cache", async () => {
        await (0, supertest_1.default)(app_1.default).get("/users/1"); // populate cache
        const status = await (0, supertest_1.default)(app_1.default).get("/cache/status");
        expect(status.status).toBe(200);
        expect(status.body.size).toBeGreaterThan(0);
        const res = await (0, supertest_1.default)(app_1.default).delete("/cache");
        expect(res.status).toBe(200);
        expect(res.body.message).toMatch(/Cache cleared/i);
    });
    it("should return cache stats", async () => {
        await (0, supertest_1.default)(app_1.default).get("/users/1"); // populate cache
        const res = await (0, supertest_1.default)(app_1.default).get("/cache/status");
        expect(res.status).toBe(200);
        expect(res.body).toHaveProperty("hits");
        expect(res.body).toHaveProperty("misses");
        expect(res.body.size).toBeGreaterThan(0);
    });
});
