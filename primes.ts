export function findPrimes(limit: number): Array<number> {
  const primes = [];
  for (let i = 2; i <= limit; i++) {
    if (isPrime(i)) {
      primes.push(i);
    }
  }
  return primes;
}

function isPrime(x: number) {
  for (let i = 2; i < x; i++) {
    if (isDivisible(x, i)) {
      return false;
    }
  }
  return true;
}

function isDivisible(p: number, q: number): boolean {
  return p % q == 0;
}

export function factorize(n: number): Array<number> {
  if (n < 1) {
    throw new Error(`cannot factor {n}: only positive numbers allowed`);
  }
  if (n == 1) {
    return [1];
  }
  const primesUpToN = findPrimes(n);
  let [prime, ...primes] = primesUpToN;
  const factors = [];
  do {
    if (isDivisible(n, prime)) {
      factors.push(prime);
      n /= prime;
    } else {
      [prime, ...primes] = primes;
    }
  } while (n > 1);
  return factors;
}
