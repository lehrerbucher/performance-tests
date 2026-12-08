function randomNumber(lower: number, upper: number) {
  return Math.floor(Math.random() * (upper - lower + 1)) + lower;
}

type Point2D = {
  x: number;
  y: number;
};

function distanceBetween(p: Point2D, q: Point2D) {
  return Math.sqrt(Math.pow(p.x - q.x, 2) + Math.pow(p.y - q.y, 2));
}

function randomPoint(sideLength: number): Point2D {
  return {
    x: randomNumber(1, sideLength),
    y: randomNumber(1, sideLength),
  };
}

function simulatePi(times: number): number {
  const side: number = 1000;
  const radius = side / 2;
  const center: Point2D = { x: radius, y: radius };

  let [inside, outside] = [0, 0];
  for (let i = 0; i < times; i++) {
    const point = randomPoint(side);
    const distance = distanceBetween(center, point);
    if (distance <= radius) {
      inside++;
    } else {
      outside++;
    }
  }

  return (4 * inside) / (inside + outside);
}

for (const n of [1, 10, 100, 1000, 1e4, 1e5, 1e6, 1e7, 1e8]) {
  const pi = simulatePi(n);
  console.log(`n=${n}, π=${pi}`);
}
