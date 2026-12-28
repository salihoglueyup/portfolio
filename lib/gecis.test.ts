import { expect, test } from "vitest";
import { GERI, ILERI, menuYonu } from "./gecis";

test("menüdeki bağlantının yönü sayfaların sırasına uyar", () => {
  expect(menuYonu("/projeler/univercity", "/projeler", "/")).toBe(GERI);
  expect(menuYonu("/hakkimda", "/", "/")).toBe(GERI);
  expect(menuYonu("/en/projects", "/en", "/en")).toBe(GERI);
  expect(menuYonu("/", "/projeler", "/")).toBe(ILERI);
  expect(menuYonu("/en", "/en/projects", "/en")).toBe(ILERI);
  // Yan yana sayfalar, aynı sayfa ve adresin bilinmediği ön üretim yönsüzdür
  expect(menuYonu("/projeler/univercity", "/hizmetler", "/")).toBeUndefined();
  expect(menuYonu("/projeler", "/projeler", "/")).toBeUndefined();
  expect(menuYonu("", "/projeler", "/")).toBeUndefined();
});
