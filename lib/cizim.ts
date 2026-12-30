// Girişteki eşölçülü "EZS" ve bulunamayan sayfadaki "404" çiziminin geometrisi (components/ui/Cizim.tsx). Harfler birim kareler üstünde
// tanımlıdır; P() onları 30 derecelik eşölçülü düzleme taşır.

type Point = [number, number];

const COS30 = Math.cos(Math.PI / 6);
const UNIT = 41;
/** Harfin kalınlığı; app/globals.css'teki yükselme (`--uzama`) buna göre hesaplanır */
const DEPTH = 24;
const GAP = 1.1;

/** x: yazı yönü (sağ yukarı), y: harfin aşağısı (sağ aşağı) */
const P = ([x, y]: Point): Point => [96 + (x + y) * COS30 * UNIT, 282 + (y - x) * 0.5 * UNIT];
const n = (value: number) => value.toFixed(1);
const at = (p: Point) => `${n(p[0])} ${n(p[1])}`;

const E: Point[] = [[0, 0], [3, 0], [3, 1], [1, 1], [1, 2], [2.6, 2], [2.6, 3], [1, 3], [1, 4], [3, 4], [3, 5], [0, 5]];
const Z: Point[] = [[0, 0], [3, 0], [3, 1.1], [1.35, 4], [3, 4], [3, 5], [0, 5], [0, 3.9], [1.65, 1], [0, 1]];
const FOUR: Point[] = [[0, 0], [1, 0], [1, 2], [2, 2], [2, 0], [3, 0], [3, 5], [2, 5], [2, 3], [0, 3]];
const ZERO: Point[] = [[0, 0], [3, 0], [3, 5], [0, 5]];
const ZERO_HOLE: Point[] = [[1, 1], [2, 1], [2, 4], [1, 4]];
const S: Point[] = [[0, 0], [3, 0], [3, 1], [1, 1], [1, 2], [3, 2], [3, 5], [0, 5], [0, 4], [2, 4], [2, 3], [0, 3]];

/** Yan yüz: `foot` alt kenarının sol ucu, `slope` o kenarın eğimi (derece); harf yükselirken yüz bu kenardan yukarı uzar */
export type Side = { d: string; foot: Point; slope: number };
export type Letter = { top: string; sides: Side[] };


/**
 * Harfin üst yüzü ve öne bakan yan yüzleri; yan yüzler arkadan öne sıralı çizilir. Deliğin (0) içinde yalnızca
 * arkadaki duvarlar görünür; taşan kısımlarını sonra çizilen üst yüz örter.
 */
function letter(shape: Point[], shift: number, hole?: Point[]): Letter {
  const contours = [shape, ...(hole ? [hole] : [])].map((points) => points.map(([x, y]) => P([x + shift, y])));
  const sides = contours
    .flatMap((points, i) => {
      const edges = points.map((a, j) => [a, points[(j + 1) % points.length]] as const);
      const area = edges.reduce((sum, [a, b]) => sum + a[0] * b[1] - b[0] * a[1], 0);
      const front = area > 0 === (i === 0) ? 1 : -1;
      return edges.filter(([a, b]) => front * (a[0] - b[0]) > 1e-6);
    })
    .sort(([a, b], [c, d]) => a[1] + b[1] - c[1] - d[1])
    .map(([a, b]) => ({
      d: `M${at(a)}V${n(a[1] + DEPTH)}L${n(b[0])} ${n(b[1] + DEPTH)}V${n(b[1])}Z`,
      foot: [a[0], a[1] + DEPTH] as Point,
      slope: (Math.atan((b[1] - a[1]) / (b[0] - a[0])) * 180) / Math.PI,
    }));
  return { top: contours.map((points) => `M${points.map(at).join("L")}Z`).join(""), sides };
}

/** Arkadaki harf önce çizilir */
export const letters = [letter(S, 2 * (3 + GAP)), letter(Z, 3 + GAP), letter(E, 0)];
export const digits = [letter(FOUR, 2 * (3 + GAP)), letter(ZERO, 3 + GAP, ZERO_HOLE), letter(FOUR, 0)];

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
