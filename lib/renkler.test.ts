import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Bileşende sabit renk, diğer temada kaybolan çizgi demektir. Renkler app/globals.css'ten gelmeli.
describe("bileşen renkleri", () => {
  it("components/ içinde sabit hex renk yok (paylaşım görseli üreticisi hariç)", () => {
    const files = fs
      .readdirSync("components", { recursive: true, encoding: "utf8" })
      .filter((f) => f.endsWith(".tsx") && !f.endsWith("projectImage.tsx"));
    const found = files.filter((f) => /["'(\s]#[0-9a-f]{6}\b/i.test(fs.readFileSync(path.join("components", f), "utf8")));
    expect(found).toEqual([]);
  });
});
