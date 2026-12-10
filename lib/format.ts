const rupiahFormatter = new Intl.NumberFormat("id-ID");

/**
 * Formats an integer price into Rupiah display format (e.g. `Rp45.000`).
 */
export function formatRupiah(price: number): string {
  return `Rp${rupiahFormatter.format(price)}`;
}
