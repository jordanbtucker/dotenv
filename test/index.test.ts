import { join } from "node:path";
import { chdir, cwd, env } from "node:process";
import { afterEach, beforeEach, expect, test } from "vitest";
import { dotenv } from "../src/index";

const originalCWD = cwd();

beforeEach(() => {
  delete env.TESTVAR1;
  delete env.TESTVAR2;
  delete env.DEVTESTVAR1;
  delete env.DEVTESTVAR2;
  chdir(join(__dirname, "workspace"));
});

afterEach(() => {
  delete env.TESTVAR1;
  delete env.TESTVAR2;
  delete env.DEVTESTVAR1;
  delete env.DEVTESTVAR2;
  chdir(originalCWD);
});

test(".env", () => {
  expect(env.TESTVAR1).toBeUndefined();
  expect(env.TESTVAR2).toBeUndefined();
  dotenv();
  expect(env.TESTVAR1).toBe("testvar1");
  expect(env.TESTVAR2).toBe("testvar2");
});

test("dev.env", () => {
  expect(env.DEVTESTVAR1).toBeUndefined();
  expect(env.DEVTESTVAR2).toBeUndefined();
  dotenv("dev.env");
  expect(env.DEVTESTVAR1).toBe("devtestvar1");
  expect(env.DEVTESTVAR2).toBe("devtestvar2");
});

test("fake.env", () => {
  dotenv("fake.env");
});
