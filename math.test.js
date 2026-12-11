import { expect, test } from "bun:test";
import { add, mul } from "./math.js";

test("add", () => {
  expect(add(2, 3)).toBe(5);
});

test("mul", () => {
  expect(mul(4, 5)).toBe(20);
});
