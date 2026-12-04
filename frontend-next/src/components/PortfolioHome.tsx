import Link from 'next/link';
import { t, type Locale } from '@/i18n/ui';
import { ContactForm } from '@/components/ContactForm';
import { getProjects, getSkills, getTestimonials } from '@/lib/content';

export function PortfolioHome({ locale }: { locale: Locale }) {
  const projects = getProjects();
  const skills = getSkills();
  const testimonials = getTestimonials();
  return (
    <div className="min-h-screen bg-[#0f172a] text-[#f8fafc]">
      <header className="border-b border-slate-800">
        <nav
          aria-label="Navigation principale"
          className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4"
        >
          <Link
            href={locale === 'fr' ? '/' : '/en'}
            className="inline-flex min-h-[44px] items-center font-bold tracking-tight text-slate-50"
          >
            RAOUL BIGA
          </Link>

          <div className="flex items-center gap-4">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center px-2 text-base text-slate-300 hover:text-slate-50"
            >
              {t(locale, 'nav.projects')}
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center px-2 text-base text-slate-300 hover:text-slate-50"
            >
              {t(locale, 'nav.contact')}
            </a>
            <Link
              href={locale === 'fr' ? '/en' : '/'}
              hrefLang={locale === 'fr' ? 'en' : 'fr'}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-slate-700 px-3 text-sm font-semibold text-slate-100 hover:border-[#e95420]"
            >
              {locale === 'fr' ? 'EN' : 'FR'}
            </Link>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-12">
        <section className="py-12">
          <p className="inline-block rounded-full border border-slate-700 bg-slate-800 px-4 py-1.5 text-sm font-medium text-slate-200">
            {t(locale, 'hero.badge')}
          </p>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl">
            SAMNICK BIGA RAOUL AUBIN
          </h1>

          <p className="mt-3 text-xl font-semibold text-[#e95420] sm:text-2xl">
            {t(locale, 'hero.role')}
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300">
            {t(locale, 'hero.lead')}
          </p>

          <p className="mt-4 text-sm text-slate-400">{t(locale, 'hero.location')}</p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#e95420] px-6 py-3 text-base font-bold text-[#0f172a] transition-colors hover:bg-[#f06a3b]"
            >
              {t(locale, 'hero.cta.primary')}
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-700 bg-slate-800 px-6 py-3 text-base font-semibold text-slate-100 transition-colors hover:border-[#e95420]"
            >
              {t(locale, 'hero.cta.secondary')}
            </a>
          </div>
        </section>

        <section id="projects" className="border-t border-slate-800 py-12">
          <h2 className="text-2xl font-bold text-slate-50">{t(locale, 'projects.heading')}</h2>

          <div className="mt-6 grid gap-6">
            {projects.map((project) => (
              <article
                key={project.slug}
                className="rounded-xl border border-slate-800 bg-slate-900 p-6"
              >
                <h3 className="text-xl font-semibold text-slate-50">{project[locale].title}</h3>
                <p className="mt-2 text-sm font-medium text-[#e95420]">{project[locale].meta}</p>
                <p className="mt-4 text-base text-slate-300">{project[locale].summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {skills.map((group) => (
              <div key={group.id} className="rounded-xl border border-slate-800 bg-slate-900 p-5">
                <h3 className="text-base font-semibold text-slate-100">
                  {group[locale].category}
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm text-slate-300">
                  {group[locale].items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="testimonials" className="border-t border-slate-800 py-12">
          <h2 className="text-2xl font-bold text-slate-50">{t(locale, 'testimonials.heading')}</h2>
          {testimonials.length === 0 ? (
            <p className="mt-4 text-base text-slate-400">{t(locale, 'testimonials.empty')}</p>
          ) : (
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {testimonials.map((item) => (
                <blockquote
                  key={item.id}
                  className="rounded-xl border border-slate-800 bg-slate-900 p-6"
                >
                  <p className="text-base text-slate-200">« {item[locale].quote} »</p>
                  <footer className="mt-4 text-sm text-slate-400">
                    <strong className="text-slate-100">{item.author}</strong> — {item.role}
                  </footer>
                </blockquote>
              ))}
            </div>
          )}
        </section>

        <section id="contact" className="border-t border-slate-800 py-12">
          <h2 className="text-2xl font-bold text-slate-50">{t(locale, 'contact.heading')}</h2>
          <p className="mt-2 text-base text-slate-300">{t(locale, 'contact.lead')}</p>
          <ContactForm locale={locale} />
        </section>
      </main>

      <footer className="border-t border-slate-800 py-8">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 text-sm text-slate-400">
          <p>© 2026 {t(locale, 'footer.rights')}</p>
        </div>
      </footer>
    </div>
  );
}
