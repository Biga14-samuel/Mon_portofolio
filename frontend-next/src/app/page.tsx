import type { Metadata } from 'next';
import { PortfolioHome } from '@/components/PortfolioHome';
import { t } from '@/i18n/ui';

export const metadata: Metadata = {
  title: t('fr', 'site.title'),
  description: t('fr', 'site.description'),
  alternates: {
    canonical: 'https://raoulbiga-phi.vercel.app/',
    languages: {
      fr: 'https://raoulbiga-phi.vercel.app/',
      en: 'https://raoulbiga-phi.vercel.app/en',
    },
  },
};

export default function HomePage() {
  return <PortfolioHome locale="fr" />;
}
