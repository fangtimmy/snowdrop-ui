import { test } from 'bun:test';

const chromium = (process.env.BROWSER ?? 'chromium') === 'chromium';
const capacity = Math.min(10, Math.max(1, navigator.hardwareConcurrency - 1));
const waiting: Array<() => void> = [];
let running = 0;

export function browserTest(name: string, body: () => Promise<void>) {
  if (!chromium) return test(name, body);
  test.concurrent(name, async () => {
    if (running < capacity) running += 1;
    else await new Promise<void>((resolve) => waiting.push(resolve));
    try {
      await body();
    } finally {
      const next = waiting.shift();
      if (next) next();
      else running -= 1;
    }
  });
}
