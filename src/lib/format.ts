export function formatUSD(n: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(n);
}

// Colorado state sales tax (simplified 2.9% state rate).
// Local jurisdiction rates should be added by the tax engine at launch.
export function coTax(subtotal: number): number {
  return Math.round(subtotal * 0.029 * 100) / 100;
}

// Free shipping over $75, otherwise flat $6.95 (matches Shipping Policy).
export function shipping(subtotal: number): number {
  return subtotal >= 75 ? 0 : 6.95;
}
