import Link from "next/link";
import { Award, Briefcase, GraduationCap, HeartHandshake, Mail } from "lucide-react";
import { JsonLd } from "@/components/ui/JsonLd";
import { profile } from "@/lib/data/profile";
import { certificates, education, experience, volunteering, type Entry } from "@/lib/data/resume";
import { aboutGraph } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Hakkımda",
  `${profile.name}: deneyim, eğitim, sertifikalar ve gönüllülük.`,
  "/hakkimda",
);

function Timeline({ title, icon: Icon, entries }: { title: string; icon: typeof Award; entries: Entry[] }) {
  return (
    <section className="mt-16">
      <h2 className="flex items-center gap-3 text-xl font-medium tracking-tight">
        <span className="rounded-lg border border-accent/30 bg-accent/10 p-2 text-accent">
          <Icon className="size-5" />
        </span>
        {title}
      </h2>
      <ol className="mt-6 border-l border-line">
        {entries.map((entry) => (
          <li key={`${entry.place}-${entry.role}`} className="reveal relative pb-8 pl-6 last:pb-0">
            <span aria-hidden="true" className="absolute -left-[5px] top-1.5 size-2.5 rounded-full bg-accent" />
            <p className="font-mono text-xs text-muted">{entry.period}</p>
            <h3 className="mt-1.5 font-medium">{entry.role}</h3>
            <p className="text-sm text-accent">{entry.place}</p>
            {entry.summary && <p className="mt-2 leading-relaxed text-muted">{entry.summary}</p>}
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function AboutPage() {
  return (
    <main className="section-glow mx-auto max-w-3xl px-5 py-16">
      <JsonLd data={aboutGraph} />
      <h1 className="text-4xl font-medium tracking-tight sm:text-5xl">Hakkımda</h1>
      <p className="mt-4 text-accent">{profile.title}</p>
      <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <Timeline title="Deneyim" icon={Briefcase} entries={experience} />
      <Timeline title="Eğitim" icon={GraduationCap} entries={education} />
      <Timeline title="Sertifikalar ve programlar" icon={Award} entries={certificates} />
      <Timeline title="Gönüllülük ve liderlik" icon={HeartHandshake} entries={volunteering} />

      <div className="mt-16 border-t border-line pt-8">
        <p className="text-muted">Birlikte çalışmak ister misiniz?</p>
        <Link
          href="/#iletisim"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg hover:bg-accent"
        >
          <Mail className="size-4" /> İletişime geç
        </Link>
      </div>
    </main>
  );
}
