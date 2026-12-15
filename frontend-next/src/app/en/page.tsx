import type { Metadata } from 'next';
import { PortfolioHome } from '@/components/PortfolioHome';

export const metadata: Metadata = {
  title: 'Samnick Biga Raoul Aubin | Network & Security Administrator • SOC Analyst',
  description:
    'Portfolio of Samnick Biga Raoul Aubin, Network & Security Administrator and Junior SOC Analyst. Secure architectures, Wazuh SIEM, Suricata IDS, and incident response.',
  alternates: {
    canonical: '/en',
    languages: {
      fr: '/',
      en: '/en',
    },
  },
  openGraph: {
    locale: 'en_US',
  },
};

export default function EnglishHomePage() {
  return <PortfolioHome initialLocale="en" />;
}
