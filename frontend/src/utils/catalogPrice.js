const REVIEW_PRICES = [
  29, 39, 49, 65, 75, 85, 99, 110, 125, 135,
  149, 179, 199, 225, 249, 279, 349, 399, 549, 699,
]

export function getCatalogPrice(product) {
  if (product.price != null) {
    return { amount: Number(product.price), label: 'Price' }
  }

  // Keep the estimate stable as products are filtered or reordered.
  return {
    amount: REVIEW_PRICES[product.id % REVIEW_PRICES.length],
    label: 'Estimated price',
  }
}
