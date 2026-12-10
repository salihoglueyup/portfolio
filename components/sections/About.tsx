import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/lib/data/profile";

const initials = profile.name
  .split(" ")
  .map((part) => part[0])
  .join("");

export function About() {
  return (
    <section id="hakkimda" className="section-glow mx-auto max-w-6xl px-5 py-24">
      <SectionHeading label="Hakkımda" title={`Merhaba, ben ${profile.name.split(" ")[0]}.`} />
      <div className="grid gap-4 lg:grid-cols-5">
        <div className="reveal flex flex-col rounded-2xl border border-line bg-surface/60 p-7 lg:col-span-2">
          <div className="flex items-center gap-4">
            <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl border border-accent/40 bg-linear-to-br from-accent/30 to-transparent font-mono text-xl">
              {initials}
            </span>
            <div>
              <p className="font-medium">{profile.name}</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                <MapPin className="size-3.5" /> {profile.location}
              </p>
            </div>
          </div>
          <div className="mt-5 space-y-4 leading-relaxed text-muted">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <Link
            href="/hakkimda"
            className="mt-auto inline-flex items-center gap-2 self-start pt-6 text-sm text-accent hover:text-fg"
          >
            Deneyim ve eğitim <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
          {profile.skillGroups.map((group) => (
            <div key={group.title} className="reveal glow-card rounded-2xl border border-line bg-surface/60 p-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-accent">{group.title}</h3>
              <ul className="mt-4 space-y-3">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-accent/70" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
