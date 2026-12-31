import { describe, expect, it } from "vitest";
import { profile } from "./data/profile";
import { securityTxt } from "./securityTxt";

describe("security.txt", () => {
  const now = new Date("2027-11-20T10:00:00Z");
  const field = (name: string) => securityTxt(now).match(new RegExp(`^${name}: (.+)$`, "m"))?.[1].trim() ?? "";

  it("iletişim adresi sitedekiyle aynı", () => {
    expect(field("Contact")).toBe(`mailto:${profile.email}`);
    expect(field("Canonical")).toBe(`${profile.siteUrl}/.well-known/security.txt`);
  });

  // Sayfa en geç 30 günde bir yenilenir (cacheLife "weeks"); süre her zaman bundan uzun, bir yıldan kısa kalmalı.
  it("süresi hangi gün üretilirse üretilsin dolmaz", () => {
    const days = (new Date(field("Expires")).getTime() - now.getTime()) / 86_400_000;
    expect(days).toBeGreaterThan(60);
    expect(days).toBeLessThan(366);
  });
});
