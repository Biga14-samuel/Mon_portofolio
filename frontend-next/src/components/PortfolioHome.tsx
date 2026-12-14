'use client';

import { useEffect, useState } from 'react';
import { ContactForm } from './ContactForm';
import { SocTopology3D } from './SocTopology3D';
import { VeilleSection } from './VeilleSection';

interface DbItem {
  id: number;
  type: string;
  title: string;
  subtitle?: string;
  category?: string;
  description: string;
  github_url?: string;
  demo_url?: string;
  featured?: boolean;
}

interface Testimonial {
  id: number;
  client_name: string;
  client_company?: string;
  linkedin_url?: string;
  content: string;
}

const LOGOS = [
  { src: '/Logos/paness.webp', name: 'PANESS IT' },
  { src: '/Logos/ihtm.webp', name: 'IHTM' },
  { src: '/Logos/minat.webp', name: 'MINAT' },
  { src: '/Logos/minsep.webp', name: 'MINSEP' },
  { src: '/Logos/hgy.webp', name: 'Hôpital Général' },
  { src: '/Logos/hcy.webp', name: 'Hôpital Central' },
  { src: '/Logos/cury.webp', name: 'CURY' },
  { src: '/Logos/vision-finance.png', name: 'Vision Finance S.A' },
];

export function PortfolioHome({ initialLocale = 'fr' }: { initialLocale?: 'fr' | 'en' }) {
  const [locale, setLocale] = useState<'fr' | 'en'>(initialLocale);
  const [items, setItems] = useState<DbItem[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [shareMsg, setShareMsg] = useState('');

  useEffect(() => {
    fetch('/api/items')
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => {
        if (Array.isArray(data)) setItems(data);
      })
      .catch(() => {});

    fetch('/api/testimonials')
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => {
        if (Array.isArray(data)) setTestimonials(data);
      })
      .catch(() => {});
  }, []);

  const realisations = items.filter((i) => i.type === 'realisation');
  const competences = items.filter((i) => i.type === 'competence');

  async function handleShare() {
    const url = typeof window !== 'undefined' ? window.location.href : 'https://raoulbiga-phi.vercel.app/';
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Samnick Biga Raoul Aubin', url });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
        setShareMsg(locale === 'en' ? 'Link copied!' : 'Lien copié !');
        setTimeout(() => setShareMsg(''), 2500);
      }
    } catch {
      // User cancelled share
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0e17] text-[#f8fafc]">
      {/* Sticky Topbar */}
      <div className="sticky top-3.5 z-40 mx-auto w-full px-4 text-center">
        <header className="inline-flex max-w-full flex-wrap items-center justify-between gap-3 rounded-full border border-white/10 bg-[#0a0e17]/90 px-4 py-2 backdrop-blur-md">
          <a href="#accueil" className="inline-flex items-center gap-2.5 text-sm font-bold text-white">
            <span className="h-3 w-3 rounded-full bg-[#e95420]" />
            <span>{locale === 'en' ? 'My portfolio' : 'Mon portfolio'}</span>
          </a>
          <nav className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-slate-300" aria-label="Navigation principale">
            <button
              type="button"
              onClick={() => setLocale(locale === 'fr' ? 'en' : 'fr')}
              className="rounded-lg border border-white/20 bg-white/10 px-2.5 py-1 text-xs font-extrabold tracking-wider text-white transition hover:border-[#ff7844]"
            >
              {locale === 'fr' ? 'EN' : 'FR'}
            </button>
            <a href="#apropos" className="rounded-full px-3 py-1.5 hover:bg-white/10 hover:text-white">
              {locale === 'en' ? 'About' : 'À propos'}
            </a>
            <a href="#competences" className="rounded-full px-3 py-1.5 hover:bg-white/10 hover:text-white">
              {locale === 'en' ? 'Skills' : 'Compétences'}
            </a>
            <a href="#realisations" className="rounded-full px-3 py-1.5 hover:bg-white/10 hover:text-white">
              {locale === 'en' ? 'Projects' : 'Réalisations'}
            </a>
            <a href="#veille" className="rounded-full px-3 py-1.5 hover:bg-white/10 hover:text-white">
              {locale === 'en' ? 'Watch' : 'Veille'}
            </a>
            <a href="#contact" className="rounded-full px-3 py-1.5 hover:bg-white/10 hover:text-white">
              Contact
            </a>
          </nav>
        </header>
      </div>

      <main id="accueil">
        {/* Hero */}
        <section className="mx-auto grid w-[min(1320px,calc(100%-32px))] min-h-[calc(100vh-76px)] grid-cols-1 items-center gap-10 py-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <div className="inline-flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#111827] px-4 py-2.5 text-sm text-slate-300">
              <span className="h-2.5 w-2.5 rounded-full bg-[#2fb344]" />
              <strong className="text-[#34d399]">
                {locale === 'en' ? 'Available' : 'Disponible'}
              </strong>
              <span>
                {locale === 'en'
                  ? 'Internship, junior role, IT or cybersecurity mission.'
                  : 'Stage, emploi junior, mission IT ou cybersécurité.'}
              </span>
            </div>

            <h1 className="my-4 text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
              SAMNICK BIGA RAOUL AUBIN
            </h1>

            <p className="mb-4 font-mono text-xl font-bold text-[#ff9d75] sm:text-2xl">
              {locale === 'en'
                ? 'Network & Security Administrator • SOC Analyst'
                : 'Administrateur réseau & sécurité • SOC Analyst'}
            </p>

            <p className="mb-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {locale === 'en'
                ? 'I design, secure, and document network environments with a focus on monitoring, threat detection, and incident response.'
                : 'Je conçois, sécurise et documente des environnements réseau avec une attention particulière pour la supervision, la détection et la réponse aux incidents.'}
            </p>

            <ul className="mb-6 grid gap-2 text-sm font-semibold text-slate-200 sm:text-base">
              <li className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[#ff7844]" />
                Yaoundé, Cameroun
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[#ff7844]" />
                {locale === 'en'
                  ? 'Networks (Cisco, PfSense), Systems (Linux/Windows), Security (SIEM, EDR)'
                  : 'Réseaux (Cisco, PfSense), Systèmes (Linux/Windows), Sécurité (SIEM, EDR)'}
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[#ff7844]" />
                {locale === 'en'
                  ? 'Detection, incident response & hardening'
                  : 'Détection, réponse aux incidents et hardening'}
              </li>
            </ul>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#realisations"
                className="inline-flex min-h-[44px] items-center rounded-full bg-[#c44111] px-5 text-sm font-bold text-white transition hover:bg-[#a03108]"
              >
                {locale === 'en' ? 'View my projects' : 'Voir mes projets'}
              </a>
              <a
                href="/CV_Samnick_Biga_Raoul_Aubin.pdf"
                download="CV_Samnick_Biga_Raoul_Aubin.pdf"
                className="inline-flex min-h-[44px] items-center rounded-full border border-[#ff7844]/40 bg-[#ff7844]/10 px-5 text-sm font-semibold text-[#ffb08f] transition hover:bg-[#ff7844]/20"
              >
                {locale === 'en' ? 'Download my CV' : 'Télécharger mon CV'}
              </a>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex min-h-[44px] items-center rounded-full border border-white/15 bg-[#111827] px-5 text-sm font-semibold text-white transition hover:border-[#ff7844]"
              >
                {shareMsg || (locale === 'en' ? 'Share' : 'Partager')}
              </button>
            </div>
          </div>

          <figure className="relative mx-auto w-full max-w-[360px] overflow-hidden rounded-3xl border border-white/15 bg-[#111827] shadow-2xl aspect-[4/5]">
            <img
              src="/profile-photo.webp"
              alt="Portrait de Samnick Biga Raoul Aubin"
              className="h-full w-full object-cover object-[center_15%]"
            />
          </figure>
        </section>

        {/* Trust Logos (4x2) */}
        <section className="border-y border-white/10 py-14 px-4 text-center">
          <p className="mb-8 text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
            {locale === 'en' ? 'Trusted by' : 'Ils m’ont fait confiance'}
          </p>
          <div className="mx-auto grid max-w-[900px] grid-cols-2 justify-items-center gap-6 sm:grid-cols-4">
            {LOGOS.map((logo) => (
              <figure key={logo.name} className="flex flex-col items-center gap-2">
                <img
                  src={logo.src}
                  alt={logo.name}
                  width={52}
                  height={52}
                  loading="lazy"
                  className="h-[52px] w-[52px] rounded-xl border border-white/10 bg-white/95 object-contain p-1.5"
                />
                <figcaption className="text-xs font-semibold text-slate-400">{logo.name}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* À propos */}
        <section id="apropos" className="mx-auto my-20 w-[min(1200px,calc(100%-32px))] rounded-3xl border border-white/10 bg-[#111827] p-8 sm:p-12">
          <div className="mb-8 border-b border-white/10 pb-4">
            <h2 className="text-3xl font-extrabold text-white">
              {locale === 'en' ? 'About' : 'À propos'}
            </h2>
          </div>
          <h3 className="mb-4 text-xl font-bold text-white sm:text-2xl">
            {locale === 'en'
              ? 'Analytical rigor, hands-on execution, and commitment to building reliable systems.'
              : 'Rigueur d’analyse, sens pratique et engagement pour bâtir des solutions technologiques fiables et pérennes.'}
          </h3>
          <p className="mb-8 max-w-4xl text-base leading-relaxed text-slate-300">
            {locale === 'en'
              ? 'Holder of a Bachelor of Science (B.Sc.) in Computer Engineering (Networks & Security) with Honors, I approach every project with method, precision, and operational discipline.'
              : 'Professionnel de l’informatique diplômé d’une Licence en Génie Informatique (B.Sc., option Réseaux et Sécurité) avec mention Bien, j’aborde chaque projet avec méthode, exigence et maîtrise opérationnelle du terrain.'}
          </p>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                num: '01',
                fr: ['Méthode & Rigueur', 'Analyse approfondie, conception soignée, tests complets et documentation claire.'],
                en: ['Method & Rigor', 'Deep analysis, clean architecture, thorough testing, and clear documentation.'],
              },
              {
                num: '02',
                fr: ['Adaptabilité & Évolution', 'Apprentissage continu et aisance sur de nouveaux environnements et méthodologies.'],
                en: ['Adaptability & Growth', 'Continuous learning and fast mastery of new environments and workflows.'],
              },
              {
                num: '03',
                fr: ['Engagement & Collaboration', 'Sens des responsabilités, communication transparente et efficacité en équipe.'],
                en: ['Commitment & Teamwork', 'Strong ownership, clear communication, and effective team collaboration.'],
              },
            ].map((card) => (
              <article key={card.num} className="rounded-2xl border border-white/10 bg-[#1e293b]/70 p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff7844]/15 font-mono text-sm font-bold text-[#ff7844]">
                  {card.num}
                </span>
                <h4 className="mt-4 mb-2 text-lg font-bold text-white">
                  {locale === 'en' ? card.en[0] : card.fr[0]}
                </h4>
                <p className="text-sm leading-relaxed text-slate-300">
                  {locale === 'en' ? card.en[1] : card.fr[1]}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Projet à la une + SocTopology3D */}
        <section id="realisations" className="mx-auto my-20 w-[min(1200px,calc(100%-32px))]">
          <div className="mb-8 border-b border-white/10 pb-4">
            <h2 className="text-3xl font-extrabold text-white">
              {locale === 'en' ? 'Featured Project' : 'Projet à la une'}
            </h2>
          </div>

          <article className="grid items-center gap-8 rounded-3xl border border-white/10 bg-[#111827] p-7 lg:grid-cols-[1.15fr_0.85fr] lg:p-10">
            <div className="flex flex-col gap-4">
              <span className="w-fit rounded-full border border-[#ff7844]/40 bg-[#ff7844]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#ff9d75]">
                Cybersécurité &amp; SOC
              </span>
              <h3 className="text-2xl font-extrabold text-white sm:text-3xl">
                {locale === 'en'
                  ? 'Design & Deployment of an Open-Source SOC (PANESS IT Case)'
                  : 'Conception et mise en place d’un SOC Open-Source (Cas de PANESS)'}
              </h3>
              <p className="text-base leading-relaxed text-slate-300">
                {locale === 'en'
                  ? 'Full Security Operations Center deployed in a 5-VM virtualized lab: Wazuh SIEM, Suricata IDS, YARA, MISP, DFIR-IRIS, and Shuffle SOAR.'
                  : 'Centre d’Opérations de Sécurité complet déployé dans un laboratoire virtualisé (5 VMs) : Wazuh SIEM, Suricata IDS, YARA, MISP, DFIR-IRIS et Shuffle SOAR.'}
              </p>

              <div className="grid grid-cols-2 gap-3">
                {[
                  ['5 VMs', 'VirtualBox NAT'],
                  ['9 Phases', locale === 'en' ? 'Deployment' : 'Déploiement'],
                  ['4 Scénarios', locale === 'en' ? 'Real attacks' : 'Tests réels'],
                  ['0 FCFA', locale === 'en' ? 'Open-Source' : 'Licences Open-Source'],
                ].map(([val, lbl]) => (
                  <div key={val} className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5">
                    <strong className="block font-mono text-base font-extrabold text-white">{val}</strong>
                    <span className="text-xs text-slate-300">{lbl}</span>
                  </div>
                ))}
              </div>

              <div className="mt-2">
                <a
                  href="/Memoire_SOC_PANESS_Samnick_Biga.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center rounded-full bg-[#c44111] px-6 text-sm font-bold text-white transition hover:bg-[#a03108]"
                >
                  {locale === 'en' ? 'Read the SOC Thesis (PDF)' : 'Consulter le mémoire complet (PDF)'}
                </a>
              </div>
            </div>

            <SocTopology3D locale={locale} />
          </article>

          {realisations.length > 0 && (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {realisations.map((proj) => (
                <article
                  key={proj.id}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#111827] p-6 transition hover:-translate-y-1 hover:border-[#ff7844]/40"
                >
                  <div>
                    <span className="mb-2 inline-block font-mono text-xs font-bold uppercase text-[#ff7844]">
                      {proj.category || 'Projet'}
                    </span>
                    <h4 className="mb-2 text-lg font-bold text-white">{proj.title}</h4>
                    <p className="text-sm leading-relaxed text-slate-300">{proj.description}</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Compétences */}
        {competences.length > 0 && (
          <section id="competences" className="mx-auto my-16 w-[min(1200px,calc(100%-32px))]">
            <div className="mb-8 border-b border-white/10 pb-4">
              <h2 className="text-3xl font-extrabold text-white">
                {locale === 'en' ? 'Stack & Tools' : 'Stack & Outils'}
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {competences.map((skill) => (
                <article key={skill.id} className="rounded-2xl border border-white/10 bg-[#111827] p-5">
                  <h3 className="mb-1 text-base font-bold text-white">{skill.title}</h3>
                  <p className="text-sm text-slate-300">{skill.description}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Témoignages */}
        {testimonials.length > 0 && (
          <section id="temoignages" className="mx-auto my-16 w-[min(1200px,calc(100%-32px))]">
            <div className="mb-8 border-b border-white/10 pb-4">
              <h2 className="text-3xl font-extrabold text-white">
                {locale === 'en' ? 'Testimonials' : 'Selon leurs propres mots'}
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((item) => (
                <article key={item.id} className="rounded-2xl border border-white/10 bg-[#111827] p-6">
                  <p className="mb-4 text-sm leading-relaxed text-slate-200">« {item.content} »</p>
                  <strong className="block text-sm font-bold text-white">{item.client_name}</strong>
                  {item.client_company && (
                    <span className="text-xs text-slate-400">{item.client_company}</span>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Veille automatique (FR / EN) */}
        <VeilleSection locale={locale} />

        {/* Contact */}
        <section
          id="contact"
          className="mx-auto my-20 grid w-[min(1200px,calc(100%-32px))] gap-8 rounded-3xl border border-white/10 bg-[#111827] p-8 lg:grid-cols-[1.15fr_0.85fr] lg:p-12"
        >
          <div>
            <h2 className="mb-3 text-3xl font-extrabold text-white">Contact</h2>
            <p className="mb-6 text-slate-300">
              {locale === 'en'
                ? 'Ask me your questions or tell me about your projects.'
                : 'Posez-moi vos questions ou faites-moi part de vos projets.'}
            </p>
            <ContactForm locale={locale} />
          </div>

          <aside className="flex flex-col gap-3">
            {[
              ['Email', 'samuelbiga10@gmail.com', 'mailto:samuelbiga10@gmail.com'],
              ['WhatsApp', '+237 654 881 101', 'https://wa.me/237654881101'],
              ['LinkedIn', 'linkedin.com/in/aubinbiga', 'https://www.linkedin.com/in/aubinbiga'],
              ['GitHub', 'github.com/Biga14-samuel', 'https://github.com/Biga14-samuel'],
            ].map(([label, val, href]) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 transition hover:border-[#ff7844]"
              >
                <span className="block text-xs font-bold uppercase text-slate-400">{label}</span>
                <strong className="text-sm text-white">{val}</strong>
              </a>
            ))}
            <div className="relative mt-auto overflow-hidden rounded-2xl border border-white/20 bg-black/25 p-5">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 right-3 rotate-12 text-6xl text-[#f8a07d]/80"
              >
                ✦
              </span>
              <span className="block text-xs font-bold uppercase text-slate-300">
                {locale === 'en' ? 'Location' : 'Localisation'}
              </span>
              <strong className="text-sm text-white">Yaoundé, Cameroun</strong>
            </div>
          </aside>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#070a0f] py-8 text-center text-sm text-slate-400">
        © 2026 Samnick Biga Raoul Aubin — Next.js · Vercel · Neon PostgreSQL
      </footer>
    </div>
  );
}
