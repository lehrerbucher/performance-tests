import { simulatePi } from "./simpi.ts";

for (const n of [1, 10, 100, 1000, 1e4, 1e5, 1e6, 1e7, 1e8]) {
  const pi = simulatePi(n);
  console.log(`n=${n}, π=${pi}`);
}
