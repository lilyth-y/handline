import { generateDetailedReading, readingToHtml } from '../lib/detailed-reading.mjs';

const snap = {
  type_id: 'gold',
  stars: { wealth: 4, love: 3, health: 5, career: 4 },
  features: { lines: { heart: { present: true, length: 0.8 }, life: { present: true, length: 0.7 } }, relations: { n_lines: 3 } },
};
const reading = generateDetailedReading(snap);
if (reading.sections.length !== 4) {
  console.error('expected 4 sections');
  process.exit(1);
}
const html = readingToHtml(reading);
if (!html.includes('재물') || !html.includes('연애')) {
  console.error('missing section labels in html');
  process.exit(1);
}
console.log('OK paid_reading_unit');