import {
  DEMAND_TEST_END_MS,
  DEMAND_TEST_START_MS,
  isDemandTestActive,
} from '../public/js/paid-interest-window.js';

if (!isDemandTestActive(DEMAND_TEST_START_MS)) {
  console.error('start boundary');
  process.exit(1);
}
if (!isDemandTestActive(DEMAND_TEST_END_MS)) {
  console.error('end boundary');
  process.exit(1);
}
if (isDemandTestActive(DEMAND_TEST_START_MS - 1)) {
  console.error('before start');
  process.exit(1);
}
if (isDemandTestActive(DEMAND_TEST_END_MS + 1)) {
  console.error('after end');
  process.exit(1);
}
console.log('OK paid_interest_unit');