import { getProduct, listSellableProducts, rejectClientAmount, resolveProductId } from '../api/_lib/product-catalog.mjs';

const detailed = getProduct('detailed_reading');
if (!detailed || detailed.amountKrw !== 3900) {
  console.error('detailed_reading default amount expected 3900', detailed);
  process.exit(1);
}

if (rejectClientAmount({ amount: 100 }) !== 'client_amount_not_allowed') {
  console.error('expected reject client amount');
  process.exit(1);
}

if (rejectClientAmount({ product_id: 'detailed_reading' })) {
  console.error('body without amount should pass');
  process.exit(1);
}

if (resolveProductId('') !== 'detailed_reading') process.exit(1);
if (getProduct('invalid')) {
  console.error('invalid product should be null');
  process.exit(1);
}

const sellable = listSellableProducts();
if (!sellable.some((p) => p.id === 'detailed_reading')) process.exit(1);

console.log('OK product_catalog_unit');