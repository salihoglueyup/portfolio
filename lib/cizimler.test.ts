import fs from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { drawings } from "../components/ui/drawings";
import { LEFT, PALET, shareSvg } from "../components/ui/drawings/shareSvg";
import { getProjects } from "./projects";

describe("sistem çizimleri", () => {
  it("her çizim var olan bir projeye aittir", () => {
    const slugs = getProjects().map((p) => p.slug);
    for (const slug of Object.keys(drawings)) expect(slugs).toContain(slug);
  });

  it.each(Object.entries(drawings))("%s: renkler temadan gelir, sayılar geçerlidir, yazı yoktur", (_slug, Drawing) => {
    expect(renderToStaticMarkup(createElement(Drawing!))).not.toMatch(/NaN|undefined|<text|#[0-9a-f]{6}/i);
  });

  it.each(Object.keys(drawings))("%s: paylaşım görseli düz SVG'ye eksiksiz çevrilir", async (slug) => {
    const svg = (await shareSvg(slug))!;
    expect(svg).not.toMatch(/var\(|class=|<text|undefined|NaN/);
    expect(svg).toContain('stroke-width="3"');
    expect(svg).toContain(`viewBox="${LEFT[slug]} -5 608 342"`);
  });

  it("paylaşım görselinin renkleri aydınlık temayla aynıdır", () => {
    const theme = fs.readFileSync("app/globals.css", "utf8").match(/@theme \{[\s\S]*?\n\}/)![0];
    for (const [key, value] of Object.entries(PALET)) expect(theme, key).toContain(`--color-${key}: ${value};`);
  });
});
