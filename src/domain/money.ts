/**
 * Money is stored as integer minor units to avoid floating-point errors.
 * Note: the Tunisian dinar has 3 decimals (1 TND = 1000 millimes).
 */

export type CurrencyCode = 'TND' | 'EUR';

export type Money = {
  /** Integer amount in minor units (millimes for TND, cents for EUR). */
  amountMinor: number;
  currency: CurrencyCode;
};

const MINOR_UNITS: Record<CurrencyCode, number> = { TND: 1000, EUR: 100 };
const SYMBOL: Record<CurrencyCode, string> = { TND: 'DT', EUR: '€' };

export function money(amountMajor: number, currency: CurrencyCode = 'TND'): Money {
  return { amountMinor: Math.round(amountMajor * MINOR_UNITS[currency]), currency };
}

/** "129 DT", "129,500 DT" — whole amounts drop the decimals. */
export function formatMoney({ amountMinor, currency }: Money): string {
  const factor = MINOR_UNITS[currency];
  const major = Math.trunc(amountMinor / factor);
  const minor = Math.abs(amountMinor % factor);
  const decimals = String(factor).length - 1;
  const value = minor === 0 ? String(major) : `${major},${String(minor).padStart(decimals, '0')}`;
  return currency === 'EUR' ? `${value} ${SYMBOL.EUR}` : `${value} ${SYMBOL[currency]}`;
}

/** Whole-percent discount, or null when there is no genuine reduction. */
export function discountPercent(current: Money, original?: Money): number | null {
  if (!original || original.currency !== current.currency) return null;
  if (original.amountMinor <= current.amountMinor) return null;
  return Math.round((1 - current.amountMinor / original.amountMinor) * 100);
}
