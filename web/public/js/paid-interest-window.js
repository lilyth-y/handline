export const DEMAND_TEST_START_MS = Date.parse('2026-12-07T00:00:00+09:00');
export const DEMAND_TEST_END_MS = Date.parse('2026-12-21T23:59:59+09:00');

export function isDemandTestActive(nowMs = Date.now()) {
  return nowMs >= DEMAND_TEST_START_MS && nowMs <= DEMAND_TEST_END_MS;
}