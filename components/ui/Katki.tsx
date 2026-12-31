import { postDate } from "@/components/views/postDate";
import { KatkiImleci } from "@/components/ui/KatkiImleci";
import { getDonem } from "@/lib/bugun";
import { profile } from "@/lib/data/profile";
import type { Locale } from "@/lib/i18n";
import { contributionGrid, getContributions, lastDay } from "@/lib/katki";
import { ui } from "@/lib/ui";

const fills = ["fill-line", "fill-heat-1", "fill-heat-2", "fill-heat-3", "fill-heat-4"];
const swatches = ["bg-line", "bg-heat-1", "bg-heat-2", "bg-heat-3", "bg-heat-4"];

/** GitHub'daki son bir yılın katkı tablosu (lib/katki.ts) */
export async function Katki({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const donem = await getDonem();
  const data = await getContributions(donem);
  const { squares, months, width, height } = contributionGrid(data);
  const caption = (donem === "once" ? t.contributions.caption : t.contributions.captionPaused)
    .replace("{n}", new Intl.NumberFormat(locale).format(data.total))
    .replace("{date}", postDate(locale, lastDay(data)))
    .split("GitHub");

  return (
    <figure>
      {/* Dar ekranda yana kaydırılabildiği için klavyeyle de odaklanır */}
      <div tabIndex={0} role="group" aria-label={t.contributions.label} className="katki-kaydir grafik">
        <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true" className="block">
          {months.map(({ x, month }) => (
            <text key={x} x={x} y="11" className="fill-muted text-[11.5px]">
              {t.months[month].slice(0, 3)}
            </text>
          ))}
          {/* Altta bütün günler soluk durur; katkı olanlar ekrana gelince soldan sağa, hafta hafta dolar (app/globals.css) */}
          <path d={squares.join("")} className={fills[0]} />
          <g className="katki-dolu">
            {/* Görünmez çerçeve: dolma bütün tabloya göre, sütun sütun ilerlesin */}
            <rect width={width + 2} height={height} fill="none" />
            {squares.map((d, level) => level > 0 && d && <path key={level} d={d} className={fills[level]} />)}
          </g>
          <KatkiImleci start={data.start} levels={data.levels} width={width} height={height} names={t.contributions.levels} months={t.months} />
        </svg>
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm text-muted">
        <span>
          {caption[0]}
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-fg">
            GitHub
          </a>
          {caption[1]}
        </span>
        <span aria-hidden="true" className="grafik flex items-center gap-[3px]">
          <span className="mr-1.5">{t.contributions.less}</span>
          {swatches.map((color) => (
            <span key={color} className={`size-3 ${color}`} />
          ))}
          <span className="ml-1.5">{t.contributions.more}</span>
        </span>
      </figcaption>
    </figure>
  );
}
