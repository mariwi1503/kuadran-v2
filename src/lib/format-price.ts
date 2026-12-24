/** 1500000 menjadi "Rp1.500.000". */
export function formatPrice(amount: number): string {
  return `Rp${amount.toLocaleString("id-ID")}`;
}
