import { Mail } from "lucide-react";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { profile } from "@/lib/data/profile";

const pill =
  "inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm hover:border-accent";

export function Contact() {
  return (
    <section id="iletisim" className="mx-auto max-w-6xl px-5 py-24">
      <div className="relative isolate overflow-hidden rounded-3xl border border-accent/30 bg-linear-to-b from-surface to-bg px-6 py-20 text-center">
        <div aria-hidden="true" className="grid-bg -z-10" />
        <div aria-hidden="true" className="cta-glow" />
        <h2 className="text-3xl font-medium tracking-tight sm:text-5xl">Aklınızdaki işi konuşalım.</h2>
        <p className="mx-auto mt-4 max-w-lg text-muted">
          Sorunu birkaç cümleyle yazmanız yeterli: bugün nasıl yapıyorsunuz ve neyin değişmesini istiyorsunuz?
        </p>
        <p className="mt-6 break-all font-mono text-sm text-accent">{profile.email}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg hover:bg-accent"
          >
            <Mail className="size-4" /> E-posta gönder
          </a>
          <CopyEmailButton email={profile.email} />
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={pill}>
            <LinkedinIcon className="size-4" /> LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className={pill}>
            <GithubIcon className="size-4" /> GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
