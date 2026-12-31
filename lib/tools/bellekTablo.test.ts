import fs from "node:fs";
import { expect, it } from "vitest";
import { memoryGb, type Precision } from "./bellek";

it.each(["yazilar", "blog"])("donanım yazısındaki tablo (%s) aracın sonucuyla aynı", (dir) => {
  const text = fs.readFileSync(`content/${dir}/yerelde-yapay-zeka-donanimi.mdx`, "utf8");
  const sizes = [8, 14, 32, 70];
  for (const bits of [16, 8, 4] as Precision[]) {
    const row = text.match(new RegExp(`^\\| ${bits}[ -]bit \\|.*$`, "m"))![0];
    const cells = [...row.matchAll(/~(\d+) GB/g)].map((m) => Number(m[1]));
    expect(cells, String(bits)).toEqual(sizes.map((size) => Math.round(memoryGb(size, bits))));
  }
});
