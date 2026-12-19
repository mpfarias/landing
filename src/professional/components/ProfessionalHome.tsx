import Image from "next/image";
import Link from "next/link";
import { Button } from "@/professional/components/ui/Button";
import { Container } from "@/professional/components/ui/Container";
import { copy, skills, experience, technologies, type ProfessionalLocale } from "@/professional/data/localized";
import { links } from "@/professional/data/site";
import { ProjectGallery } from "@/professional/components/ProjectGallery";

const anchors = ["#sobre", "#competencias", "#portfolio", "#experiencia", "#contato"];

export function ProfessionalHome({ locale }: { locale: ProfessionalLocale }) {
  const t = copy[locale];
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-3 focus:py-2 focus:text-ink">{t.skip}</a>
      <header className="sticky top-0 z-40 border-b border-line bg-background/95 backdrop-blur-md">
        <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-4">
          <Link href={locale === "en" ? "/" : "/pt-br"} className="min-w-0">
            <span className="block font-display text-[15px] font-semibold text-ink">Marcelo Farias</span>
            <span className="block text-[11px] text-muted">{t.tagline}</span>
          </Link>
          <nav aria-label={t.switcher} className="flex shrink-0 gap-2 rounded-lg border border-line p-1 text-[12px]">
            <Link href="/" lang="en" hrefLang="en" aria-current={locale === "en" ? "page" : undefined} className={`rounded px-2 py-1 ${locale === "en" ? "bg-accent text-on-accent" : "text-muted"}`}>EN</Link>
            <Link href="/pt-br" lang="pt-BR" hrefLang="pt-BR" aria-current={locale === "pt-br" ? "page" : undefined} className={`rounded px-2 py-1 ${locale === "pt-br" ? "bg-accent text-on-accent" : "text-muted"}`}>PT</Link>
          </nav>
          <nav className="order-last flex w-full flex-wrap gap-x-5 gap-y-2 text-[13px] text-muted lg:order-none lg:w-auto" aria-label={t.portfolio}>
            {t.nav.map((label, i) => <a key={label} href={anchors[i]} className="hover:text-ink">{label}</a>)}
          </nav>
        </Container>
      </header>
      <main id="conteudo">
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(67,139,255,0.14),transparent_42%)]" aria-hidden />
          <Container className="relative grid grid-cols-1 items-center gap-10 py-14 sm:py-20 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,0.38fr)] lg:gap-12">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.2em] text-cyan uppercase">{t.eyebrow}</p>
              <h1 className="font-display mt-5 max-w-3xl text-[clamp(1.9rem,4.2vw,3rem)] leading-[1.12] font-semibold tracking-[-0.03em] text-ink">{t.headline}</h1>
              <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-muted">{t.intro}</p>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">{t.context}</p>
              <div className="mt-8 flex flex-col flex-wrap gap-3 sm:flex-row">
                <Button href="#portfolio">{t.portfolioCta}</Button>
                <Button href="#contato" variant="secondary">{t.contactCta}</Button>
                <a href={locale === "en" ? "/resumes/Marcelo_Farias_Resume_EN_2026.pdf" : "/resumes/Marcelo_Farias_Curriculo_PT_2026.pdf"} download className="inline-flex min-h-12 items-center justify-center rounded-xl border border-line px-6 text-[13px] font-semibold tracking-[0.08em] uppercase text-ink transition-colors hover:border-accent/70 hover:text-accent">{locale === "en" ? "Download résumé (PDF)" : "Baixar currículo (PDF)"}</a>
              </div>
            </div>
            <div className="mx-auto w-full max-w-[390px] overflow-hidden rounded-2xl border border-line bg-surface shadow-xl">
              <Image src="/author/marcelo-farias-professional.jpg" alt={t.imageAlt} width={1254} height={1254} priority sizes="(min-width: 1024px) 390px, 85vw" className="h-auto w-full object-cover"/>
            </div>
          </Container>
        </section>

        <section id="sobre" className="scroll-mt-32 border-t border-line bg-background-secondary py-16 sm:py-20 lg:py-24">
          <Container className="max-w-3xl">
            <p className="text-[12px] font-semibold tracking-[0.2em] text-cyan uppercase">{t.about}</p>
            <h2 className="font-display mt-4 text-[clamp(1.8rem,4vw,2.7rem)] leading-[1.08] font-semibold text-ink">{t.aboutTitle}</h2>
            <div className="mt-8 space-y-5 text-[16px] leading-relaxed text-muted">{t.aboutText.map((p) => <p key={p}>{p}</p>)}</div>
          </Container>
        </section>

        <section id="competencias" className="scroll-mt-32 border-t border-line py-16 sm:py-20 lg:py-24">
          <Container>
            <p className="text-[12px] font-semibold tracking-[0.2em] text-cyan uppercase">{t.skills}</p>
            <h2 className="font-display mt-4 text-[clamp(1.8rem,4vw,2.7rem)] leading-[1.08] font-semibold text-ink">{t.skillsTitle}</h2>
            <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map((skill) => <li key={skill.title.en} className="rounded-2xl border border-line bg-surface p-6"><h3 className="font-display text-[1.15rem] font-semibold text-ink">{skill.title[locale]}</h3><p className="mt-3 text-[15px] leading-relaxed text-muted">{skill.description[locale]}</p></li>)}
            </ul>
            <ul className="mt-8 flex flex-wrap gap-2">{technologies.map((tech) => <li key={tech} className="rounded-full border border-line px-3 py-1.5 text-[12px] text-muted">{tech}</li>)}</ul>
          </Container>
        </section>

        <section id="portfolio" className="scroll-mt-32 border-t border-line bg-background-secondary py-16 sm:py-20 lg:py-24">
          <Container>
            <p className="text-[12px] font-semibold tracking-[0.2em] text-cyan uppercase">{t.portfolio}</p>
            <h2 className="font-display mt-4 text-[clamp(1.8rem,4vw,2.7rem)] leading-[1.08] font-semibold text-ink">{t.portfolioTitle}</h2>
            <p className="mt-5 max-w-3xl text-[16px] leading-relaxed text-muted">{t.portfolioIntro}</p>
            <ProjectGallery locale={locale}/>
          </Container>
        </section>

        <section id="experiencia" className="scroll-mt-32 border-t border-line py-16 sm:py-20 lg:py-24">
          <Container>
            <p className="text-[12px] font-semibold tracking-[0.2em] text-cyan uppercase">{t.experience}</p>
            <h2 className="font-display mt-4 text-[clamp(1.8rem,4vw,2.7rem)] leading-[1.08] font-semibold text-ink">{t.experienceTitle}</h2>
            <p className="mt-6 max-w-3xl text-[16px] leading-relaxed text-muted">{t.experienceIntro}</p>
            <ol className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {experience.map((item) => <li key={item.title.en} className="border-t border-cyan/50 pt-5"><p className="text-[12px] font-semibold tracking-[0.12em] text-cyan uppercase">{typeof item.date === "string" ? item.date : item.date[locale]}</p><h3 className="font-display mt-2 text-[1.1rem] font-semibold text-ink">{item.title[locale]}</h3><p className="mt-2 text-[14px] leading-relaxed text-muted">{item.description[locale]}</p></li>)}
            </ol>
          </Container>
        </section>

        <section id="contato" className="scroll-mt-32 border-t border-line bg-background-secondary py-16 sm:py-20 lg:py-24">
          <Container className="max-w-3xl">
            <p className="text-[12px] font-semibold tracking-[0.2em] text-cyan uppercase">{t.contact}</p>
            <h2 className="font-display mt-4 text-[clamp(1.8rem,4vw,2.7rem)] leading-[1.08] font-semibold text-ink">{t.contactTitle}</h2>
            <p className="mt-6 text-[16px] leading-relaxed text-muted">{t.contactText}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={`mailto:${links.email}`}>{t.email}</Button>
              <Button href="https://www.linkedin.com/in/mpfarias/" external variant="secondary">LinkedIn</Button>
              <Button href="https://github.com/mpfarias" external variant="secondary">GitHub</Button>
              {links.whatsappUrl && <Button href={links.whatsappUrl} external variant="secondary">WhatsApp</Button>}
            </div>
          </Container>
        </section>
      </main>
      <footer className="border-t border-line bg-background-secondary py-10">
        <Container className="flex flex-wrap justify-between gap-4 text-[13px] text-muted">
          <span>© {new Date().getFullYear()} Marcelo Farias. {t.footer}</span>
          <div className="flex flex-wrap gap-5">
            <a href="https://www.linkedin.com/in/mpfarias/" className="hover:text-ink" rel="noopener noreferrer" target="_blank">LinkedIn</a>
            <a href="https://github.com/mpfarias" className="hover:text-ink" rel="noopener noreferrer" target="_blank">GitHub</a>
          </div>
        </Container>
      </footer>
    </>
  );
}
