import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { LatestPosts } from "@/components/sections/LatestPosts";
import { Process } from "@/components/sections/Process";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { TechStrip } from "@/components/sections/TechStrip";
import type { Locale } from "@/lib/i18n";

export function HomeView({ locale }: { locale: Locale }) {
  return (
    <main>
      <Hero locale={locale} />
      <TechStrip locale={locale} />
      <Services locale={locale} />
      <Projects locale={locale} />
      <LatestPosts locale={locale} />
      <Process locale={locale} />
      <About locale={locale} />
      <Faq locale={locale} />
      <Contact locale={locale} />
    </main>
  );
}
