import { assertAlmostEquals } from "@std/assert/almost-equals";
import { simulatePi } from "./simpi.ts";

Deno.test("simulate π", () => {
  assertAlmostEquals(simulatePi(1e6), Math.PI, 1e-3);
});
