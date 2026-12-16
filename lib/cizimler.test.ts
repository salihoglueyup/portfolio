import fs from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { drawings } from "../components/ui/drawings";
import { DARK, LEFT, shareSvg } from "../components/ui/drawings/shareSvg";
import { getProjects } from "./projects";

describe("sistem çizimleri", () => {
  it("her çizim var olan ve kapağı olmayan bir projeye aittir", () => {
    const projects = getProjects();
    for (const slug of Object.keys(drawings)) expect(projects.find((p) => p.slug === slug && !p.cover), slug).toBeTruthy();
  });

  it.each(Object.entries(drawings))("%s: renkler temadan gelir, sayılar geçerlidir, iki dilde aynı çizimdir", (_slug, Drawing) => {
    const shape = (locale: "tr" | "en") => renderToStaticMarkup(createElement(Drawing!, { locale })).replace(/>[^<]+</g, "><");
    expect(shape("tr")).toBe(shape("en"));
    expect(shape("tr")).not.toMatch(/NaN|undefined|#[0-9a-f]{6}/i);
  });

  it.each(Object.keys(drawings))("%s: paylaşım görseli düz SVG'ye eksiksiz çevrilir", async (slug) => {
    const svg = (await shareSvg("tr", slug))!;
    expect(svg).not.toMatch(/var\(|class=|<text|undefined|NaN/);
    expect(svg).toContain('stroke-width="3"');
    expect(svg).toContain(`viewBox="${LEFT[slug]} -5 608 342"`);
  });

  it("paylaşım görselinin renkleri koyu temayla aynıdır", () => {
    const theme = fs.readFileSync("app/globals.css", "utf8").match(/@theme \{[\s\S]*?\n\}/)![0];
    for (const [key, value] of Object.entries(DARK)) expect(theme, key).toContain(`--color-${key}: ${value};`);
  });
});
