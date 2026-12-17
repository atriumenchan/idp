"use client";

import { useSyncExternalStore } from "react";
import { CURRENCIES, convertFromUsdCents, formatMoney, isCurrencyCode, type CurrencyCode } from "@/lib/currencies";

const KEY = "idb-currency";
const LEGACY_KEY = "halden-currency";

const subscribe = (cb: () => void) => {
  window.addEventListener("idb:currency", cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener("idb:currency", cb);
    window.removeEventListener("storage", cb);
  };
};

function storedCurrency(): CurrencyCode {
  const saved = window.localStorage.getItem(KEY) || window.localStorage.getItem(LEGACY_KEY);
  return saved && isCurrencyCode(saved.toLowerCase()) ? (saved.toLowerCase() as CurrencyCode) : "usd";
}

export function useCurrency() {
  return useSyncExternalStore(subscribe, storedCurrency, () => "usd" as CurrencyCode);
}

export function setCurrency(code: CurrencyCode) {
  window.localStorage.setItem(KEY, code);
  window.dispatchEvent(new Event("idb:currency"));
}

/** Same conversion the checkout uses, so the figure on screen is the figure Stripe charges. */
export function moneyFromUsdCents(usdCents: number, code: string) {
  return formatMoney(convertFromUsdCents(usdCents, code), code);
}

export { CURRENCIES };
