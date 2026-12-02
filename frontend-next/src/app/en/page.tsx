import type { Metadata } from 'next';
import { PortfolioHome } from '@/components/PortfolioHome';
import { t } from '@/i18n/ui';

export const metadata: Metadata = {
  title: t('en', 'site.title'),
  description: t('en', 'site.description'),
  alternates: {
    canonical: 'https://raoulbiga-phi.vercel.app/en',
    languages: {
      fr: 'https://raoulbiga-phi.vercel.app/',
      en: 'https://raoulbiga-phi.vercel.app/en',
    },
  },
};

export default function EnglishHomePage() {
  return <PortfolioHome locale="en" />;
}
