import type { Metadata, Viewport } from 'next';
import { Ubuntu_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const ubuntuSans = Ubuntu_Sans({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  weight: ['400', '700'],
});

const SITE_URL = 'https://raoulbiga-phi.vercel.app';

export const viewport: Viewport = {
  themeColor: '#E95420',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Samnick Biga Raoul Aubin | Administrateur réseau & sécurité • SOC Analyst',
  description:
    'Portfolio de Samnick Biga Raoul Aubin, Administrateur réseau & sécurité et SOC Analyst Junior au Cameroun. Projets, compétences et parcours cybersécurité.',
  keywords: [
    'Samnick Biga Raoul Aubin',
    'Administrateur réseau et sécurité',
    'SOC Analyst Junior',
    'Wazuh',
    'Suricata',
    'PfSense',
    'Cybersécurité Cameroun',
  ],
  authors: [{ name: 'Samnick Biga Raoul Aubin', url: SITE_URL }],
  creator: 'Samnick Biga Raoul Aubin',
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  alternates: {
    canonical: '/',
    languages: {
      fr: '/',
      en: '/en',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    siteName: 'SAMNICK BIGA RAOUL AUBIN',
    url: SITE_URL,
    title: 'SAMNICK BIGA RAOUL AUBIN | Administrateur réseau & sécurité • SOC Analyst',
    description:
      'Déploiement d’architectures réseau sécurisées, intégration SIEM/SOC (Wazuh, Suricata), durcissement de systèmes et réponse aux incidents.',
    images: [
      {
        url: '/social-preview.png',
        width: 1200,
        height: 630,
        alt: 'Portfolio de Samnick Biga Raoul Aubin - Administrateur réseau & sécurité',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SAMNICK BIGA RAOUL AUBIN | Administrateur réseau & sécurité • SOC Analyst',
    description:
      'Déploiement d’architectures réseau sécurisées, intégration SIEM/SOC (Wazuh, Suricata), durcissement de systèmes et réponse aux incidents.',
    images: ['/social-preview.png'],
  },
  verification: {
    google: [
      'Oa7P8PbMC_tpPEvNrXQESzAU79Vv_r1IEt2g7u4hXro',
      'mnyBnmlJoEy5zHBo2GWxco5KHwzUmAfSIhAMLBMnXFU',
    ],
  },
};

const PERSON_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Samnick Biga Raoul Aubin',
  alternateName: 'Raoul Biga',
  url: SITE_URL,
  image: `${SITE_URL}/profile-photo.jpg`,
  jobTitle: 'Administrateur Réseau & Sécurité / SOC Analyst Junior',
  worksFor: { '@type': 'Organization', name: 'PANESS IT' },
  alumniOf: [
    { '@type': 'EducationalOrganization', name: 'Université Adventiste Cosendai / IHTM Yaoundé' },
    { '@type': 'EducationalOrganization', name: 'Lycée Technique et Bilingue de Nkolbisson' },
  ],
  sameAs: [
    'https://www.linkedin.com/in/aubinbiga',
    'https://github.com/Biga14-samuel',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      data-theme="dark"
      className={`${ubuntuSans.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
