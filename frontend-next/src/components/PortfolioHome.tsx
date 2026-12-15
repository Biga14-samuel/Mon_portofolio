'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Lenis from '@studio-freight/lenis';
import {
  AlertCircle,
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  CheckCircle,
  FileDown,
  Github,
  Linkedin,
  Mail,
  Moon,
  SearchX,
  Share2,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { AntigravityBackground } from './AntigravityBackground';
import { DynamicLogo } from './DynamicLogo';
import { ItemCard, PortfolioItem } from './ItemCard';
import { PillBadge } from './PillBadge';
import { ProjectCaseModal } from './ProjectCaseModal';
import { RealisationsSection } from './RealisationsSection';
import { SocTopology3D } from './SocTopology3D';
import { StackToolsSection } from './StackToolsSection';
import { TestimonialItem, TestimonialSection } from './TestimonialSection';
import { VeilleSection } from './VeilleSection';
import { useI18n } from '@/i18n/useI18n';
import { playClick, playHover, toggleSound } from '@/lib/sounds';
import { tagTone } from '@/lib/tags';
import { DEFAULT_ITEMS } from '@/lib/defaultItems';
import { useTheme } from '@/lib/useTheme';

const LOGOS = [
  { src: '/Logos/paness.webp', name: 'PANESS IT', alt: 'PANESS IT' },
  { src: '/Logos/ihtm.webp', name: 'IHTM', alt: 'IHTM' },
  { src: '/Logos/minat.webp', name: 'MINAT', alt: 'MINAT' },
  { src: '/Logos/minsep.webp', name: 'MINSEP', alt: 'MINSEP' },
  { src: '/Logos/hgy.webp', name: 'Hôpital Général', alt: 'Hôpital Général de Yaoundé' },
  { src: '/Logos/hcy.webp', name: 'Hôpital Central', alt: 'Hôpital Central de Yaoundé' },
  { src: '/Logos/cury.webp', name: 'CURY', alt: 'CURY' },
  { src: '/Logos/vision-finance.png', name: 'Vision Finance S.A', alt: 'Vision Finance S.A', squareBg: true },
];

const DEFAULT_FEATURED_SOC: PortfolioItem = {
  id: 'soc-paness-featured',
  type: 'realisation',
  title: 'Conception et mise en place d’un SOC Open-Source (Cas de PANESS)',
  category: 'Cybersécurité & SOC',
  featured: true,
  description:
    'Conception, déploiement et validation d’un Centre d’Opérations de Sécurité (SOC) complet pour l’entreprise PANESS IT dans un laboratoire virtualisé (5 VMs) : Wazuh SIEM, Suricata IDS, YARA, MISP, DFIR-IRIS et Shuffle SOAR.',
  content: {
    stack: ['Wazuh SIEM', 'Suricata IDS', 'YARA', 'MISP', 'DFIR-IRIS', 'Shuffle SOAR'],
    pdf_url: '/Memoire_SOC_PANESS_Samnick_Biga.pdf',
  },
};

export function PortfolioHome({ initialLocale = 'fr' }: { initialLocale?: 'fr' | 'en' }) {
  const { locale, t, toggleLocale } = useI18n(initialLocale);
  const { isDark, toggleTheme } = useTheme();

  const [audioEnabled, setAudioEnabled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [caseStudyItem, setCaseStudyItem] = useState<PortfolioItem | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [toasts, setToasts] = useState<Array<{ id: number; message: string; tone: 'success' | 'error' }>>([]);
  const lenisRef = useRef<Lenis | null>(null);

  const notify = (message: string, tone: 'success' | 'error' = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3600);
  };

  useEffect(() => {
    const isTouch =
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.innerWidth < 768;

    let rafId = 0;
    if (!isTouch) {
      const lenis = new Lenis({
        duration: 1.1,
        easing: (x: number) => Math.min(1, 1.001 - Math.pow(2, -10 * x)),
      });
      lenisRef.current = lenis;
      const raf = (time: number) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    }

    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setShowScrollTop(maxScroll > 0 && window.scrollY >= maxScroll * 0.5);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (caseStudyItem) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [caseStudyItem]);

  // Typewriter roles (stable dependency on locale only)
  const roles = useMemo(
    () =>
      locale === 'en'
        ? ['Network & Security Administrator', 'SOC Analyst Junior', 'IT Consultant']
        : ['Administrateur réseau & sécurité', 'SOC Analyst Junior', 'IT Consultant'],
    [locale]
  );
  const [typedText, setTypedText] = useState('Administrateur réseau & sécurité');

  useEffect(() => {
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const current = roles[roleIdx % roles.length];
      if (!deleting) {
        charIdx++;
        setTypedText(current.slice(0, charIdx));
        if (charIdx >= current.length) {
          deleting = true;
          timer = setTimeout(tick, 2000);
          return;
        }
        timer = setTimeout(tick, 55);
      } else {
        charIdx--;
        setTypedText(current.slice(0, charIdx));
        if (charIdx <= 0) {
          deleting = false;
          roleIdx++;
          timer = setTimeout(tick, 300);
          return;
        }
        timer = setTimeout(tick, 30);
      }
    };
    timer = setTimeout(tick, 2200);
    return () => clearTimeout(timer);
  }, [roles]);

  // Clock
  const [clockLabel, setClockLabel] = useState('');
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClockLabel(
        now.toLocaleString(locale === 'en' ? 'en-US' : 'fr-FR', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, [locale]);

  // Fetch data from Next.js + Neon APIs
  useEffect(() => {
    let active = true;
    Promise.all([
      fetch('/api/items').then((r) => (r.ok ? r.json() : [])).catch(() => []),
      fetch('/api/testimonials').then((r) => (r.ok ? r.json() : [])).catch(() => []),
    ]).then(([itemsData, testData]) => {
      if (!active) return;
      if (Array.isArray(itemsData) && itemsData.length > 0) {
        setItems(itemsData);
      } else {
        setItems(DEFAULT_ITEMS);
      }
      if (Array.isArray(testData)) setTestimonials(testData);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  // Contact form
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactStatus, setContactStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [contactError, setContactError] = useState('');

  // Testimonial modal
  const [showTestimonialModal, setShowTestimonialModal] = useState(false);
  const [testName, setTestName] = useState('');
  const [testCompany, setTestCompany] = useState('');
  const [testLinkedin, setTestLinkedin] = useState('');
  const [testContent, setTestContent] = useState('');
  const [testStatus, setTestStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const categoryFilters = useMemo(() => {
    const set = new Set<string>();
    items.forEach((it) => {
      if (it.category) set.add(it.category);
    });
    return Array.from(set);
  }, [items]);

  const filteredItems = useMemo(
    () => (selectedCategory ? items.filter((i) => i.category === selectedCategory) : items),
    [items, selectedCategory]
  );

  const grouped = useMemo(
    () => ({
      parcours: filteredItems.filter((i) => i.type === 'parcours'),
      competence: filteredItems.filter((i) => i.type === 'competence'),
      realisation: filteredItems.filter((i) => i.type === 'realisation'),
      blog: filteredItems.filter((i) => i.type === 'blog'),
    }),
    [filteredItems]
  );

  const featuredProject =
    items.find((i) => i.type === 'realisation' && i.featured) ||
    grouped.realisation[0] ||
    DEFAULT_FEATURED_SOC;

  const quickQuestions = useMemo(
    () =>
      locale === 'en'
        ? [
            'Are you available for an internship or junior role?',
            'What types of projects or missions do you accept?',
            'Can you configure a PfSense firewall?',
            'Can you deploy a Wazuh SIEM / SOC?',
          ]
        : [
            'Êtes-vous disponible pour une opportunité ?',
            'Quels types de projets ou missions acceptez-vous ?',
            'Pouvez-vous configurer un firewall PfSense ?',
            'Intervenez-vous sur les réseaux et systèmes Linux/Windows ?',
          ],
    [locale]
  );

  async function handleContactSubmit(e: React.FormEvent) {
    e.preventDefault();
    setContactStatus('sending');
    setContactError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: contactEmail.split('@')[0] || 'Visiteur',
          email: contactEmail,
          subject: contactSubject || 'Prise de contact Portfolio',
          message: contactMessage,
          website: '',
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { detail?: string };
      if (!res.ok) throw new Error(data.detail || 'Erreur lors de l’envoi.');
      setContactStatus('success');
      setContactEmail('');
      setContactSubject('');
      setContactMessage('');
      notify(t('contact.received'), 'success');
    } catch (err) {
      setContactStatus('error');
      const fallback =
        locale === 'en'
          ? 'Sending failed. Try again or write directly.'
          : 'L’envoi a échoué. Réessayez ou écrivez-moi directement.';
      const errMsg = err instanceof Error && err.message ? err.message : fallback;
      setContactError(errMsg);
      notify(errMsg, 'error');
    }
  }

  async function handleTestimonialSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTestStatus('sending');
    try {
      const res = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client_name: testName,
          client_company: testCompany,
          linkedin_url: testLinkedin,
          content: testContent,
        }),
      });
      if (!res.ok) throw new Error('Erreur');
      setTestStatus('success');
      setTestName('');
      setTestCompany('');
      setTestLinkedin('');
      setTestContent('');
      notify(
        locale === 'en' ? 'Thank you! Pending review.' : 'Merci ! Témoignage envoyé pour validation.',
        'success'
      );
      setTimeout(() => {
        setShowTestimonialModal(false);
        setTestStatus('idle');
      }, 1400);
    } catch {
      setTestStatus('error');
      notify(locale === 'en' ? 'Submission failed.' : 'Erreur lors de l’envoi.', 'error');
    }
  }

  async function handleShare() {
    playClick();
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Samnick Biga Raoul Aubin', url });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
        notify(
          locale === 'en' ? 'Portfolio link copied!' : 'Lien du portfolio copié dans le presse-papier !',
          'success'
        );
      }
    } catch {
      // Cancelled
    }
  }

  return (
    <div className="app-shell">
      <a href="#accueil" className="skip-link">
        {locale === 'en' ? 'Skip to content' : 'Aller au contenu'}
      </a>
      <AntigravityBackground isDark={isDark} />

      <div className="topbar-wrapper">
        <header className="topbar">
          <a href="#accueil" className="brand" onClick={playClick} onMouseEnter={playHover}>
            <DynamicLogo />
            <span style={{ marginLeft: 10 }}>{t('nav.brand')}</span>
          </a>

          <button
            className="hamburger"
            type="button"
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuOpen((o) => !o);
              playClick();
            }}
            aria-label="Menu"
          >
            <span className="hamburger-line" />
            <span className="hamburger-line" />
            <span className="hamburger-line" />
          </button>

          <nav
            className={`nav-links ${menuOpen ? 'is-open' : ''}`}
            aria-label="Navigation principale"
            onClick={() => setMenuOpen(false)}
          >
            <button
              className="nav-button nav-button--theme"
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleTheme();
                playClick();
              }}
              onMouseEnter={playHover}
              aria-label={isDark ? 'Mode clair' : 'Mode sombre'}
            >
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <button
              className="nav-button nav-button--lang"
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleLocale();
                playClick();
              }}
              onMouseEnter={playHover}
              aria-label="Changer de langue / Switch language"
            >
              {locale === 'fr' ? 'EN' : 'FR'}
            </button>

            <button
              className="nav-button nav-button--sound"
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setAudioEnabled(toggleSound());
              }}
              onMouseEnter={playHover}
            >
              {audioEnabled ? t('nav.soundOn') : t('nav.soundOff')}
            </button>

            <a href="#apropos" onClick={playClick} onMouseEnter={playHover}>
              {t('nav.about')}
            </a>
            <a href="#parcours" onClick={playClick} onMouseEnter={playHover}>
              {t('nav.journey')}
            </a>
            <a href="#competences" onClick={playClick} onMouseEnter={playHover}>
              {t('nav.stack')}
            </a>
            <a href="#realisations" onClick={playClick} onMouseEnter={playHover}>
              {t('nav.projects')}
            </a>
            <a href="#contact" onClick={playClick} onMouseEnter={playHover}>
              {t('nav.contact')}
            </a>
          </nav>
        </header>
      </div>

      <main id="accueil">
        {/* Hero */}
        <section className="hero">
          <div className="hero-copy">
            <div className="availability-card" aria-label="Statut professionnel">
              <span className="availability-dot" aria-hidden="true" />
              <strong>{t('hero.available')}</strong>
              <span>{t('hero.availableDesc')}</span>
            </div>

            <h1 className="hero-name">SAMNICK BIGA RAOUL AUBIN</h1>

            <h2 className="terminal-typewriter">
              <span className="terminal-typewriter__text">{typedText}</span>
              <span className="terminal-typewriter__cursor" aria-hidden="true">
                _
              </span>
            </h2>

            <p>{t('hero.description')}</p>

            <ul className="hero-facts" aria-label="Informations principales">
              <li>{t('hero.location')}</li>
              <li>{t('hero.skills')}</li>
              <li>{t('hero.work')}</li>
            </ul>

            <div className="hero-actions">
              <a
                className="button primary"
                href="#realisations"
                onClick={playClick}
                onMouseEnter={playHover}
              >
                <span>{t('hero.cta_projects')}</span>
                <ArrowDownRight size={16} aria-hidden="true" />
              </a>
              <a
                className="button button-pill tertiary"
                href="/CV_Samnick_Biga_Raoul_Aubin.pdf"
                download="CV_Samnick_Biga_Raoul_Aubin.pdf"
                onClick={playClick}
                onMouseEnter={playHover}
              >
                {t('hero.cta_cv')}
                <span className="icon-circle">
                  <FileDown size={16} />
                </span>
              </a>
              <button
                className="button button-pill quaternary"
                type="button"
                onClick={handleShare}
                onMouseEnter={playHover}
              >
                {t('hero.cta_share')}
                <span className="icon-circle">
                  <Share2 size={16} />
                </span>
              </button>
            </div>

            <a className="scroll-cue" href="#realisations" onClick={playClick} onMouseEnter={playHover}>
              <span />
              {t('hero.scroll')}
            </a>
          </div>

          <figure className="hero-visual profile-photo-card">
            <img
              src="/profile-photo-380.webp"
              srcSet="/profile-photo-380.webp 380w, /profile-photo.webp 488w"
              sizes="(max-width: 600px) 300px, 380px"
              alt="Portrait de Samnick Biga Raoul Aubin"
              width={380}
              height={475}
              fetchPriority="high"
            />
          </figure>
        </section>

        {/* Logo Wall 4x2 */}
        <section className="logo-wall-section">
          <p className="logo-wall-title">{t('trust')}</p>
          <div className="logo-wall-grid">
            {LOGOS.map((logo) => (
              <figure key={logo.name} className="logo-wall-item">
                <img
                  src={logo.src}
                  alt={logo.alt}
                  title={logo.alt}
                  className={logo.squareBg ? 'logo-square-bg' : undefined}
                  width={52}
                  height={52}
                  loading="lazy"
                />
                <figcaption>{logo.name}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* À propos */}
        <section className="about-section" id="apropos" aria-labelledby="about-title">
          <div className="section-heading">
            <h2 id="about-title">{t('about.title')}</h2>
          </div>
          <div className="about-lead">
            <h3>{t('about.lead')}</h3>
            <p>{t('about.bio')}</p>
          </div>
          <div className="about-grid">
            <article className="about-card">
              <span>01</span>
              <h3>{t('about.card1_title')}</h3>
              <p>{t('about.card1_body')}</p>
            </article>
            <article className="about-card">
              <span>02</span>
              <h3>{t('about.card2_title')}</h3>
              <p>{t('about.card2_body')}</p>
            </article>
            <article className="about-card">
              <span>03</span>
              <h3>{t('about.card3_title')}</h3>
              <p>{t('about.card3_body')}</p>
            </article>
          </div>
        </section>

        {/* Projet à la une */}
        <section className="featured-section" id="projet-a-la-une" aria-labelledby="featured-title">
          <div className="section-heading">
            <h2 id="featured-title">{t('featured.title')}</h2>
          </div>
          <div className="featured-grid featured-grid--single">
            <article className="featured-project-card featured-project-card--split">
              <div className="featured-project-card__content">
                <div className="featured-badge-row">
                  <PillBadge tone={tagTone(featuredProject.category || '')}>
                    {featuredProject.category}
                  </PillBadge>
                </div>
                <h3>{featuredProject.title}</h3>
                <p>{featuredProject.description}</p>

                <div className="featured-key-metrics">
                  <div className="metric-pill">
                    <strong>5 VMs</strong>
                    <span>VirtualBox NAT</span>
                  </div>
                  <div className="metric-pill">
                    <strong>9 {t('featured.phases')}</strong>
                    <span>{t('featured.deployment')}</span>
                  </div>
                  <div className="metric-pill">
                    <strong>4 {locale === 'en' ? 'Scenarios' : 'Scénarios'}</strong>
                    <span>{t('featured.real_tests')}</span>
                  </div>
                  <div className="metric-pill">
                    <strong>0 FCFA</strong>
                    <span>{t('featured.licenses')}</span>
                  </div>
                </div>

                <div className="featured-actions">
                  <button
                    className="button primary"
                    type="button"
                    onClick={() => {
                      setCaseStudyItem(featuredProject);
                      playClick();
                    }}
                    onMouseEnter={playHover}
                  >
                    <Terminal size={16} aria-hidden="true" />
                    <span>{t('featured.explore')}</span>
                  </button>
                </div>
              </div>
              <div className="featured-project-card__visual">
                <SocTopology3D locale={locale} />
              </div>
            </article>
          </div>
        </section>

        {/* Filtres */}
        {categoryFilters.length > 0 && (
          <section className="filter-band compact" aria-label="Filtrer par tag">
            <button
              className={`filter-pill small ${selectedCategory === '' ? 'active' : ''}`}
              type="button"
              onClick={() => setSelectedCategory('')}
            >
              {t('filter.all')}
            </button>
            {categoryFilters.map((cat) => (
              <button
                key={cat}
                className={`filter-pill ${selectedCategory === cat ? 'active' : ''} ${tagTone(cat)}`}
                type="button"
                onClick={() => setSelectedCategory((c) => (c === cat ? '' : cat))}
              >
                {cat}
              </button>
            ))}
          </section>
        )}

        {/* Parcours */}
        <section className="content-section" id="parcours" aria-labelledby="parcours-title">
          <div className="section-heading">
            <h2 id="parcours-title">{t('sections.journey')}</h2>
          </div>
          {grouped.parcours.length > 0 ? (
            <div className="cards-grid">
              {grouped.parcours.map((item) => (
                <ItemCard key={item.id} item={item} onViewCase={setCaseStudyItem} />
              ))}
            </div>
          ) : (
            <div className="empty-state-card">
              <SearchX className="empty-icon" size={48} />
              <p>{t('empty.journey')}</p>
            </div>
          )}
        </section>

        {/* Stack & Outils */}
        <StackToolsSection
          items={grouped.competence}
          realisations={grouped.realisation}
          loading={loading}
          emptyText={t('empty.stack')}
          locale={locale}
          t={t}
          onViewCase={setCaseStudyItem}
        />

        {/* Réalisations */}
        <RealisationsSection
          items={grouped.realisation}
          loading={loading}
          title={t('sections.projects')}
          emptyText={t('empty.projects')}
          onViewCase={setCaseStudyItem}
        />

        {/* Blog */}
        <section className="content-section blog-section" id="blog" aria-labelledby="blog-title">
          <div className="section-heading">
            <h2 id="blog-title">{t('sections.blog')}</h2>
          </div>
          {grouped.blog.length > 0 ? (
            <div className="blog-grid blog-grid--managed">
              {grouped.blog.map((item) => (
                <ItemCard key={item.id} item={item} onViewCase={setCaseStudyItem} />
              ))}
            </div>
          ) : (
            <div className="empty-state-card blog-empty-state">
              <SearchX className="empty-icon" size={48} />
              <p>{t('empty.blog')}</p>
            </div>
          )}
        </section>

        {/* Témoignages */}
        <TestimonialSection
          testimonials={testimonials}
          loading={loading}
          title={t('sections.testimonials')}
          emptyText={t('empty.testimonials')}
          leaveText={t('testimonials.leave')}
          onAddTestimonial={() => {
            setShowTestimonialModal(true);
            playClick();
          }}
        />

        {/* Veille automatique FR/EN */}
        <VeilleSection locale={locale} t={t} onHover={playHover} onClickSound={playClick} />

        {/* Contact */}
        <section
          className="contact-section contact-section--artistic"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="contact-copy">
            <h2 id="contact-title">{t('contact.title')}</h2>
            <p>{t('contact.intro')}</p>

            <form onSubmit={handleContactSubmit} className="styled-contact-form" id="contact-form">
              <div className="form-row">
                <span className="row-label">{t('contact.to')}</span>
                <span className="row-static-text">Samnick Biga Raoul Aubin</span>
                {contactStatus === 'success' && (
                  <span className="row-feedback" role="status" aria-live="polite">
                    {t('contact.received')}
                  </span>
                )}
              </div>

              <div className="form-row">
                <label htmlFor="contact-email" className="row-label">
                  {t('contact.from')}
                </label>
                <input
                  id="contact-email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  type="email"
                  required
                  placeholder={locale === 'en' ? 'you@example.com' : 'vous@exemple.com'}
                  className="row-input"
                />
              </div>

              <div className="form-row">
                <label htmlFor="contact-subject" className="row-label">
                  {t('contact.subject')}
                </label>
                <input
                  id="contact-subject"
                  value={contactSubject}
                  onChange={(e) => setContactSubject(e.target.value)}
                  type="text"
                  placeholder={t('contact.subject_placeholder')}
                  className="row-input"
                />
              </div>

              <div className="form-row textarea-row">
                <label htmlFor="contact-msg" className="row-label">
                  {t('contact.message')}
                </label>
                <textarea
                  id="contact-msg"
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  required
                  rows={5}
                  placeholder={t('contact.message_placeholder')}
                  className="row-input"
                />
              </div>

              {contactStatus === 'error' && (
                <p className="form-error" role="alert" style={{ marginTop: '1rem' }}>
                  {contactError}
                </p>
              )}

              <div className="form-footer">
                <button
                  className="send-button"
                  type="submit"
                  disabled={contactStatus === 'sending'}
                  onMouseEnter={playHover}
                >
                  {contactStatus === 'sending' ? t('contact.sending') : t('contact.send')}
                </button>
              </div>
            </form>
          </div>

          <aside className="contact-aside" aria-label="Coordonnées et questions rapides">
            <div className="contact-panel" aria-label="Coordonnées">
              <a href="mailto:samuelbiga10@gmail.com" onClick={playClick} onMouseEnter={playHover}>
                <span>Email</span>
                <strong>samuelbiga10@gmail.com</strong>
              </a>
              <a
                href="https://wa.me/237654881101"
                target="_blank"
                rel="noreferrer"
                onClick={playClick}
                onMouseEnter={playHover}
              >
                <span>WhatsApp</span>
                <strong>+237 654 881 101</strong>
              </a>
              <a
                href="https://www.linkedin.com/in/aubinbiga"
                target="_blank"
                rel="noreferrer"
                onClick={playClick}
                onMouseEnter={playHover}
              >
                <span>LinkedIn</span>
                <strong>linkedin.com/in/aubinbiga</strong>
              </a>
              <a
                href="https://github.com/Biga14-samuel"
                target="_blank"
                rel="noreferrer"
                onClick={playClick}
                onMouseEnter={playHover}
              >
                <span>GitHub</span>
                <strong>github.com/Biga14-samuel</strong>
              </a>
              <div>
                <span>{t('contact.location')}</span>
                <strong>Yaoundé, Cameroun</strong>
              </div>
            </div>

            <div className="contact-suggestions" aria-label="Questions rapides">
              <span className="contact-suggestions__title">{t('contact.quick_q')}</span>
              <div className="suggestions-chips">
                {quickQuestions.map((q) => (
                  <button
                    key={q}
                    type="button"
                    className="chip-button"
                    onClick={() => {
                      setContactMessage(q);
                      playClick();
                      notify(
                        locale === 'en' ? 'Question added to the form.' : 'Question ajoutée au formulaire.',
                        'success'
                      );
                    }}
                    onMouseEnter={playHover}
                  >
                    <span>{q}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </section>
      </main>

      {caseStudyItem && (
        <ProjectCaseModal
          item={caseStudyItem}
          locale={locale}
          onClose={() => setCaseStudyItem(null)}
        />
      )}

      {showTestimonialModal && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowTestimonialModal(false)}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>{t('testimonials.leave')}</h3>
            <form onSubmit={handleTestimonialSubmit} className="item-form">
              <label>
                {locale === 'en' ? 'Your name *' : 'Votre nom *'}
                <input
                  value={testName}
                  onChange={(e) => setTestName(e.target.value)}
                  required
                  type="text"
                />
              </label>
              <label>
                {locale === 'en' ? 'Role / Company' : 'Poste / Entreprise'}
                <input
                  value={testCompany}
                  onChange={(e) => setTestCompany(e.target.value)}
                  type="text"
                />
              </label>
              <label>
                LinkedIn (optionnel)
                <input
                  value={testLinkedin}
                  onChange={(e) => setTestLinkedin(e.target.value)}
                  type="url"
                />
              </label>
              <label>
                {locale === 'en' ? 'Testimonial *' : 'Témoignage *'}
                <textarea
                  value={testContent}
                  onChange={(e) => setTestContent(e.target.value)}
                  required
                  rows={4}
                />
              </label>
              {testStatus === 'success' && (
                <p className="row-feedback">
                  {locale === 'en' ? 'Thank you! Pending review.' : 'Merci ! En attente de validation.'}
                </p>
              )}
              {testStatus === 'error' && (
                <p className="form-error">
                  {locale === 'en' ? 'Submission failed.' : 'Erreur lors de l’envoi.'}
                </p>
              )}
              <div className="form-actions">
                <button
                  type="button"
                  className="button secondary"
                  onClick={() => setShowTestimonialModal(false)}
                >
                  {locale === 'en' ? 'Cancel' : 'Annuler'}
                </button>
                <button
                  type="submit"
                  className="button primary"
                  disabled={testStatus === 'sending'}
                >
                  {locale === 'en' ? 'Submit' : 'Envoyer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <footer className="footer-compact">
        <div className="footer-brand">
          <strong>{t('nav.brand')}</strong>
          <p>{t('footer.tagline')}</p>
        </div>
        <div className="footer-right">
          {clockLabel && <span className="footer-clock">{clockLabel}</span>}
          <div className="footer-socials">
            <a
              href="https://github.com/Biga14-samuel"
              target="_blank"
              rel="noreferrer"
              className="footer-social-btn"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/aubinbiga"
              target="_blank"
              rel="noreferrer"
              className="footer-social-btn"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a href="mailto:samuelbiga10@gmail.com" className="footer-social-btn" aria-label="Email">
              <Mail size={18} />
            </a>
            <a href="#accueil" className="footer-social-btn" aria-label={t('footer.scroll_top')}>
              <ArrowUp size={18} />
            </a>
          </div>
        </div>
      </footer>
      <p className="footer-copy">© 2026 Samnick Biga Raoul Aubin — Next.js · Vercel · Neon</p>

      <button
        className={`scroll-to-top ${showScrollTop ? 'visible' : ''}`}
        type="button"
        onClick={() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          playClick();
        }}
        onMouseEnter={playHover}
        aria-label={t('footer.scroll_top')}
      >
        <ArrowUp size={22} aria-hidden="true" />
      </button>

      {toasts.length > 0 && (
        <div className="toast-stack" role="status" aria-live="polite">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className={`toast-item ${
                toast.tone === 'error' ? 'toast-pastel-error' : 'toast-pastel-success'
              }`}
            >
              {toast.tone === 'error' ? (
                <AlertCircle size={18} aria-hidden="true" />
              ) : (
                <CheckCircle size={18} aria-hidden="true" />
              )}
              <span>{toast.message}</span>
              <button
                type="button"
                className="toast-item__close"
                onClick={() => setToasts((prev) => prev.filter((item) => item.id !== toast.id))}
                aria-label="Fermer la notification"
              >
                <X size={15} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
