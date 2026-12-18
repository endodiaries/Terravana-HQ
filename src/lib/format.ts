/** "$4,500" for a price in US dollars; "Custom quote" when there is none. */
export function formatStartingPrice(usd: number | null | undefined): string {
  if (usd == null) return "Custom quote";
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(usd);
}
