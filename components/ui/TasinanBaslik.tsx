import { ViewTransition } from "react";

/** Yazının başlığı: listede ve yazının başında aynı adı taşır, tıklanınca yerinden kalkıp sayfanın başına gider (app/globals.css, `.tasinan-baslik`) */
export function TasinanBaslik({ slug, children }: { slug: string; children: string }) {
  return (
    <ViewTransition name={`yazi-${slug}`} share="tasinan-baslik" default="none">
      <span className="inline-block">{children}</span>
    </ViewTransition>
  );
}
