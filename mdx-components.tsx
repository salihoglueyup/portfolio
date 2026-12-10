import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
  h2: (props) => <h2 className="mt-12 text-xl font-medium tracking-tight" {...props} />,
  p: (props) => <p className="mt-4 leading-relaxed text-muted" {...props} />,
  ul: (props) => <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted" {...props} />,
  strong: (props) => <strong className="font-medium text-fg" {...props} />,
  a: (props) => <a className="text-accent underline underline-offset-4" {...props} />,
  // <p> içinde kalabildiği için çerçeve span ile kuruluyor.
  img: ({ alt, ...props }) => (
    <span className="block overflow-hidden rounded-xl border border-line">
      <span aria-hidden="true" className="flex gap-1.5 border-b border-line bg-surface px-3 py-2">
        <span className="size-2 rounded-full bg-line" />
        <span className="size-2 rounded-full bg-line" />
        <span className="size-2 rounded-full bg-line" />
      </span>
      {/* eslint-disable-next-line @next/next/no-img-element -- MDX görsellerinin boyutu önceden bilinmiyor */}
      <img alt={alt ?? ""} loading="lazy" className="w-full" {...props} />
    </span>
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
