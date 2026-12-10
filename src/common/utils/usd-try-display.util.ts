/**
 * Saklanan USD tutarını müşteri gösterimi için TL'ye çevirir ve en yakın 100'e yuvarlar
 * (ör. 64.789,43 → 64.800; 64.730 → 64.700). Mağazadaki tüm TL fiyatlar buradan üretilir.
 */
export function usdAmountToDisplayTry(
  usdAmount: number,
  usdTryRate: number,
): number {
  const tl = Number(usdAmount) * Number(usdTryRate);
  return Math.round(tl / 100) * 100;
}

/**
 * Admin tarafından girilen TL tutarını USD saklama biçimine çevirir (2 ondalık).
 */
export function tryAmountToUsdStorage(
  tryAmount: number,
  usdTryRate: number,
): number {
  if (!usdTryRate || usdTryRate <= 0) {
    throw new Error('Geçersiz USD/TRY kuru');
  }
  const usd = Number(tryAmount) / Number(usdTryRate);
  return Math.round(usd * 100) / 100;
}
