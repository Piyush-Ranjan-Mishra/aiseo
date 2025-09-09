"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../src/app"));
describe("Rate Limiting", () => {
    it("should allow up to 10 requests per minute", async () => {
        for (let i = 0; i < 10; i++) {
            const res = await (0, supertest_1.default)(app_1.default).get("/users/1");
            expect(res.status).toBe(200);
        }
    });
    it("should block after exceeding limit", async () => {
        for (let i = 0; i < 11; i++) {
            await (0, supertest_1.default)(app_1.default).get("/users/1");
        }
        const res = await (0, supertest_1.default)(app_1.default).get("/users/1");
        expect(res.status).toBe(429);
        expect(res.body.error).toMatch(/too many requests/i);
    });
});
