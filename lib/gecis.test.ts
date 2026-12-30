import { expect, test } from "vitest";
import { GERI, ILERI, menuYonu } from "./gecis";

test("içeri girmek ileri, listeye ve ana sayfaya dönmek geridir", () => {
  expect(menuYonu("/projeler/univercity", "/projeler", "tr")).toBe(GERI);
  expect(menuYonu("/hakkimda", "/", "tr")).toBe(GERI);
  expect(menuYonu("/hakkimda", "/#surec", "tr")).toBe(GERI);
  expect(menuYonu("/en/projects", "/en", "en")).toBe(GERI);
  expect(menuYonu("/en/projects", "/en#iletisim", "en")).toBe(GERI);
  expect(menuYonu("/", "/projeler", "tr")).toBe(ILERI);
  expect(menuYonu("/en", "/en/projects", "en")).toBe(ILERI);
  expect(menuYonu("/projeler", "/projeler/univercity", "tr")).toBe(ILERI);
  expect(menuYonu("/projeler/univercity", "/projeler/axiar-one", "tr")).toBe(ILERI);
});

test("yan yana sayfalarda yön menüdeki sıraya uyar", () => {
  expect(menuYonu("/projeler", "/hizmetler", "tr")).toBe(ILERI);
  expect(menuYonu("/hakkimda", "/projeler", "tr")).toBe(GERI);
  expect(menuYonu("/projeler/univercity", "/hizmetler", "tr")).toBe(ILERI);
  expect(menuYonu("/en/resume", "/en/blog", "en")).toBe(GERI);
  expect(menuYonu("/en/services/security", "/en/tools", "en")).toBe(ILERI);
});

test("aynı sayfa, bilinmeyen adres ve ön üretim yönsüzdür", () => {
  expect(menuYonu("/projeler", "/projeler", "tr")).toBeUndefined();
  expect(menuYonu("/", "/#surec", "tr")).toBeUndefined();
  expect(menuYonu("/olmayan", "/projeler", "tr")).toBeUndefined();
  expect(menuYonu("", "/projeler", "tr")).toBeUndefined();
});
