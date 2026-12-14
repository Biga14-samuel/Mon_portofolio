import type { Metadata } from 'next';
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

export const metadata: Metadata = {
  title: 'Samnick Biga Raoul Aubin | Administrateur réseau & sécurité • SOC Analyst',
  description:
    'Portfolio de Samnick Biga Raoul Aubin : Administrateur réseau & sécurité et SOC Analyst Junior au Cameroun. Architectures sécurisées, SIEM/SOC (Wazuh, Suricata), hardening et réponse aux incidents.',
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://raoulbiga-phi.vercel.app/',
    title: 'SAMNICK BIGA RAOUL AUBIN | Administrateur réseau & sécurité • SOC Analyst',
    description:
      'Déploiement d’architectures réseau sécurisées, intégration SIEM/SOC (Wazuh, Suricata), durcissement de systèmes et réponse aux incidents.',
    images: [{ url: '/social-preview.png', width: 1200, height: 630 }],
  },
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
      <body className="min-h-screen bg-[#0a0e17] text-[#f8fafc] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
