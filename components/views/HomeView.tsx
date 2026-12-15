import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Facts } from "@/components/sections/Facts";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { LatestPosts } from "@/components/sections/LatestPosts";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import type { Locale } from "@/lib/i18n";

/** Sıra: kanıt (bilgiler, projeler), hizmetler, ben ve çalışma şeklim, yazılar, sorular, iletişim. */
export function HomeView({ locale }: { locale: Locale }) {
  return (
    <main>
      <Hero locale={locale} />
      <Facts locale={locale} />
      <Projects locale={locale} />
      <Services locale={locale} />
      <About locale={locale} />
      <LatestPosts locale={locale} />
      <Faq locale={locale} />
      <Contact locale={locale} />
    </main>
  );
}
