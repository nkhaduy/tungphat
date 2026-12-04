import type { BankSettings } from "./types";

export function buildVietQrUrl(bank: BankSettings): string {
  const params = new URLSearchParams({ accountName: bank.holder });
  return `https://img.vietqr.io/image/${encodeURIComponent(bank.bankCode)}-${encodeURIComponent(bank.accountNumber)}-qr_only.svg?${params.toString()}`;
}
