/** @type {import('ts-jest').JestConfigWithTsJest} */
const path = require("path");
module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  rootDir: __dirname,
  setupFilesAfterEnv: [path.resolve(__dirname, "jest.setup.ts")],
};
