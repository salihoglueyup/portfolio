import { describe, expect, it } from "vitest";
import { costMicroUsd, systemPrompt } from "./assistant";

describe("asistan", () => {
  it("maliyeti mikro dolar olarak hesaplar; bilinmeyen modelde pahalı fiyatı kullanır", () => {
    const usage = { input_tokens: 1000, output_tokens: 500, cache_read_input_tokens: 10000, cache_creation_input_tokens: 0 };
    // 1000*4 + 500*20 + 10000*0.2 = 16000 mikro dolar = 0,016 $
    expect(costMicroUsd("claude-opus-5-5", usage as never)).toBe(16000);
    expect(costMicroUsd("bilinmeyen", usage as never)).toBe(16000);
    expect(costMicroUsd("claude-haiku-5-5", usage as never)).toBe(450);
  });

  it("sistem metni sitenin içeriğini ve dil talimatını içerir", () => {
    const tr = systemPrompt("tr", "once");
    expect(tr).toContain("Answer in Turkish");
    expect(tr).toContain("CyberGuard AI");
    expect(systemPrompt("en", "once")).toContain("Answer in English");
  });
});
