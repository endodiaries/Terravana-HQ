/** "$4,500" for a price in US dollars; "Custom quote" when there is none. */
export function formatStartingPrice(usd: number | null | undefined): string {
  if (usd == null) return "Custom quote";
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(usd);
}

/** "19 December 2026", in Lagos time so the date never shifts with the server's clock. */
export function formatDate(iso: string | null | undefined): string {
  if (!iso) return "";
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Lagos" }).format(new Date(iso));
}
