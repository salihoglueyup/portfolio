// Girişteki eşölçülü "EZS" çiziminin geometrisi (components/ui/Cizim.tsx). Harfler birim kareler üstünde
// tanımlıdır; P() onları 30 derecelik eşölçülü düzleme taşır.

type Point = [number, number];

const COS30 = Math.cos(Math.PI / 6);
const UNIT = 41;
const DEPTH = 24;
const GAP = 1.1;

/** x: yazı yönü (sağ yukarı), y: harfin aşağısı (sağ aşağı) */
const P = ([x, y]: Point): Point => [96 + (x + y) * COS30 * UNIT, 282 + (y - x) * 0.5 * UNIT];
const n = (value: number) => value.toFixed(1);
const at = (p: Point) => `${n(p[0])} ${n(p[1])}`;

const E: Point[] = [[0, 0], [3, 0], [3, 1], [1, 1], [1, 2], [2.6, 2], [2.6, 3], [1, 3], [1, 4], [3, 4], [3, 5], [0, 5]];
const Z: Point[] = [[0, 0], [3, 0], [3, 1.1], [1.35, 4], [3, 4], [3, 5], [0, 5], [0, 3.9], [1.65, 1], [0, 1]];
const S: Point[] = [[0, 0], [3, 0], [3, 1], [1, 1], [1, 2], [3, 2], [3, 5], [0, 5], [0, 4], [2, 4], [2, 3], [0, 3]];

/** Harfin üst yüzü ve öne bakan yan yüzleri; yan yüzler arkadan öne sıralı çizilir. */
function letter(shape: Point[], shift: number) {
  const top = shape.map(([x, y]) => P([x + shift, y]));
  const edges = top.map((a, i) => [a, top[(i + 1) % top.length]] as const);
  const area = edges.reduce((sum, [a, b]) => sum + a[0] * b[1] - b[0] * a[1], 0);
  const sides = edges
    .filter(([a, b]) => (area > 0 ? a[0] - b[0] : b[0] - a[0]) > 1e-6)
    .sort(([a, b], [c, d]) => a[1] + b[1] - c[1] - d[1])
    .map(([a, b]) => `M${at(a)}V${n(a[1] + DEPTH)}L${n(b[0])} ${n(b[1] + DEPTH)}V${n(b[1])}Z`);
  return { top: top.map(at).join(" "), sides };
}

/** Arkadaki harf önce çizilir */
export const letters = [letter(S, 2 * (3 + GAP)), letter(Z, 3 + GAP), letter(E, 0)];

const WIDTH = 2 * (3 + GAP) + 3;
const line = (a: Point, b: Point) => `M${at(P(a))}L${at(P(b))}`;

/** Harflerin kenarından geçen, sütunun dışına taşan yardımcı çizgiler */
export const guides = [
  line([-60, 0], [70, 0]),
  line([-60, 5], [70, 5]),
  line([0, -60], [0, 70]),
  line([WIDTH, -60], [WIDTH, 70]),
];

/** 30 derece işareti: yatay kol, yay ve yazının yeri */
const [cx, cy] = P([WIDTH, 0]);
export const angle = {
  arm: `M${n(cx)} ${n(cy)}H${n(cx + 150)}`,
  arc: `M${n(cx + 112)} ${n(cy)}A112 112 0 0 1 ${n(cx + 112 * COS30)} ${n(cy + 56)}`,
  x: n(cx + 120),
  y: n(cy + 34),
};
