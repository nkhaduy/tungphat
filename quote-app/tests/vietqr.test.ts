import { describe, expect, it } from "vitest";
import { buildVietQrUrl } from "../src/shared/vietqr";

const bank = { accountNumber: "3191158", bankCode: "ACB", holder: "CTY TNHH THUONG MAI DICH VU GO TUNG PHAT", store: "TUNG PHAT" };

describe("VietQR", () => {
  it("builds a bank QR for quotes without embedding a payable amount", () => {
    const url = new URL(buildVietQrUrl(bank));
    expect(url.hostname).toBe("img.vietqr.io");
    expect(url.pathname).toBe("/image/ACB-3191158-qr_only.svg");
    expect(url.searchParams.get("accountName")).toBe("CTY TNHH THUONG MAI DICH VU GO TUNG PHAT");
    expect(url.searchParams.has("amount")).toBe(false);
  });

  it("keeps the bank QR without an amount when old debt is listed separately", () => {
    const url = new URL(buildVietQrUrl(bank));
    expect(url.searchParams.has("amount")).toBe(false);
  });
});
