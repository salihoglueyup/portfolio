import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/ui/JsonLd";
import { postDate } from "@/components/views/postDate";
import { paths, type Locale } from "@/lib/i18n";
import { postGraph } from "@/lib/jsonld";
import type { Post } from "@/lib/posts";
import { getProjects } from "@/lib/projects";
import { ui } from "@/lib/ui";

export function PostView({ locale, post, children }: { locale: Locale; post: Post; children: React.ReactNode }) {
  const t = ui[locale].blog;
  const project = getProjects(locale).find((p) => p.slug === post.project);

  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <JsonLd data={postGraph(locale, post)} />
      <Link href={paths[locale].blog} className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
        <ArrowLeft className="size-4" /> {t.all}
      </Link>
      <p className="mt-10 font-mono text-xs text-accent">
        <time dateTime={post.date}>{postDate(locale, post.date)}</time> · {post.minutes} {t.minutes}
      </p>
      <h1 className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">{post.title}</h1>
      <p className="mt-5 text-lg leading-relaxed text-muted">{post.summary}</p>

      <article className="mt-8 border-t border-line pt-2">{children}</article>

      {project && (
        <Link
          href={paths[locale].project(project.slug)}
          className="mt-12 inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm hover:border-accent"
        >
          {t.related}: {project.title} <ArrowUpRight className="size-4" />
        </Link>
      )}
    </main>
  );
}
