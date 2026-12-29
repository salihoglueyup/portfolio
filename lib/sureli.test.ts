import { expect, it, vi } from "vitest";
import { fetchRepos } from "./github";
import { fetchContributions } from "./katki";
import { sureli } from "./sureli";

it("zamanında biten işin sonucunu, geç kalanın yerine null verir", async () => {
  expect(await sureli(Promise.resolve(3), 50)).toBe(3);
  expect(await sureli(new Promise(() => {}), 10)).toBeNull();
  await expect(sureli(Promise.reject(new Error("ağ yok")), 50)).rejects.toThrow("ağ yok");
});

it("GitHub hiç yanıt vermese ve iptali duymasa da okuma biter", async () => {
  vi.useFakeTimers();
  const silent = (() => new Promise(() => {})) as unknown as typeof fetch;
  const both = Promise.all([fetchContributions(silent), fetchRepos(silent)]);
  await vi.advanceTimersByTimeAsync(10_000);
  expect(await both).toEqual([null, null]);
  vi.useRealTimers();
});
