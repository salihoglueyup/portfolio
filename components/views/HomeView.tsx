import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";
import { Education, Experience, Skills } from "@/components/sections/Gecmis";
import { Hero } from "@/components/sections/Hero";
import { LatestPosts } from "@/components/sections/LatestPosts";
import { Process } from "@/components/sections/Process";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { BackToTop } from "@/components/ui/BackToTop";
import { Toc } from "@/components/ui/Toc";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

export function HomeView({ locale }: { locale: Locale }) {
  const t = ui[locale];
  // Aşağıdaki bölümlerin kimlikleri, sayfadaki sırayla
  const sections = [
    { id: "hakkimda", title: t.about.title },
    { id: "projeler", title: t.projects.pageTitle },
    { id: "hizmetler", title: t.nav.services },
    { id: "surec", title: t.process.label },
    { id: "deneyim", title: t.about.experience },
    { id: "egitim", title: t.about.learning },
    { id: "teknolojiler", title: t.projects.technologies },
    { id: "yazilar", title: t.blog.title },
    { id: "sorular", title: t.faq.title },
    { id: "iletisim", title: t.nav.contact },
  ];

  return (
    <main>
      <Hero locale={locale} />
      <div className="relative">
        <aside className="no-print absolute inset-y-0 left-[calc(50%+25.25rem)] z-10 hidden w-52 pt-8 xl:block">
          <Toc title={t.projects.toc} items={sections} framed />
        </aside>
        <About locale={locale} />
        <Projects locale={locale} />
        <Services locale={locale} />
        <Process locale={locale} />
        <Experience locale={locale} />
        <Education locale={locale} />
        <Skills locale={locale} />
        <LatestPosts locale={locale} />
        <Faq locale={locale} />
        <Contact locale={locale} />
      </div>
      <BackToTop label={t.blog.top} />
    </main>
  );
}
