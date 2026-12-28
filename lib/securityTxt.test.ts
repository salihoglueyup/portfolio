import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { profile } from "./data/profile";

describe("security.txt", () => {
  const text = fs.readFileSync("public/.well-known/security.txt", "utf8");
  const field = (name: string) => text.match(new RegExp(`^${name}: (.+)$`, "m"))?.[1].trim() ?? "";

  it("iletişim adresi sitedekiyle aynı", () => {
    expect(field("Contact")).toBe(`mailto:${profile.email}`);
    expect(field("Canonical")).toBe(`${profile.siteUrl}/.well-known/security.txt`);
  });

  // RFC 9116: süresi geçen dosya geçersiz sayılır. Test son ayda uyarır; tarihi en çok bir yıl ileri al.
  it("süresinin dolmasına bir aydan çok var", () => {
    const days = (new Date(field("Expires")).getTime() - Date.now()) / 86_400_000;
    expect(days).toBeGreaterThan(30);
    expect(days).toBeLessThanOrEqual(366);
  });
});
