export type Locale = 'fr' | 'en';

export const ui = {
  fr: {
    'site.title': 'Samnick Biga Raoul Aubin | Administrateur réseau & sécurité · SOC Analyst',
    'site.description':
      'Portfolio de Samnick Biga Raoul Aubin : architectures réseau sécurisées, déploiement SIEM/SOC (Wazuh, Suricata), durcissement et réponse aux incidents.',
    'nav.projects': 'Projets',
    'nav.contact': 'Contact',
    'hero.badge': 'Disponible — Stage, emploi junior, mission IT ou cybersécurité',
    'hero.role': 'Administrateur réseau & sécurité · SOC Analyst Junior',
    'hero.lead':
      'Je conçois, sécurise et documente des environnements réseau avec une attention particulière pour la supervision, la détection et la réponse aux incidents.',
    'hero.location': 'Yaoundé, Cameroun',
    'hero.cta.primary': 'Voir mes projets',
    'hero.cta.secondary': 'Me contacter',
    'projects.heading': 'Projet à la une',
    'projects.featured.title': 'Conception & déploiement d’un SOC Open-Source (cas PANESS IT)',
    'projects.featured.meta': '5 VMs (VirtualBox NAT) · 9 phases · 4 scénarios · 0 FCFA',
    'projects.featured.desc':
      'Architecture SIEM/SOC complète réalisée en laboratoire personnel : collecte de journaux, détection d’intrusions et réponse aux incidents.',
    'testimonials.heading': 'Témoignages',
    'testimonials.empty': 'Témoignages vérifiés en cours d’ajout.',
    'contact.heading': 'Me contacter',
    'contact.lead': 'Disponible pour un stage, un emploi junior ou une mission en réseaux et cybersécurité.',
    'contact.name': 'Nom complet',
    'contact.email': 'Adresse e-mail',
    'contact.subject': 'Sujet',
    'contact.message': 'Message',
    'contact.submit': 'Envoyer le message',
    'contact.sending': 'Envoi en cours...',
    'contact.success': 'Message envoyé avec succès. Je vous répondrai rapidement.',
    'contact.error': 'Impossible d’envoyer le message. Vérifiez vos champs et réessayez.',
    'footer.rights': 'Samnick Biga Raoul Aubin',
  },
  en: {
    'site.title': 'Samnick Biga Raoul Aubin | Network & Security Administrator · SOC Analyst',
    'site.description':
      'Portfolio of Samnick Biga Raoul Aubin: secure network architectures, SIEM/SOC deployment (Wazuh, Suricata), system hardening, and incident response.',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',
    'hero.badge': 'Available — Internship, junior role, IT or cybersecurity mission',
    'hero.role': 'Network & Security Administrator · Junior SOC Analyst',
    'hero.lead':
      'I design, secure, and document network environments with a focus on monitoring, threat detection, and incident response.',
    'hero.location': 'Yaoundé, Cameroon',
    'hero.cta.primary': 'View my projects',
    'hero.cta.secondary': 'Contact me',
    'projects.heading': 'Featured Project',
    'projects.featured.title': 'Design & Deployment of an Open-Source SOC (PANESS IT Case)',
    'projects.featured.meta': '5 VMs (VirtualBox NAT) · 9 phases · 4 scenarios · 0 FCFA',
    'projects.featured.desc':
      'Complete SIEM/SOC architecture built in a personal lab: log collection, intrusion detection, and incident response.',
    'testimonials.heading': 'Testimonials',
    'testimonials.empty': 'Verified testimonials coming soon.',
    'contact.heading': 'Contact me',
    'contact.lead': 'Available for an internship, junior role, or network and cybersecurity mission.',
    'contact.name': 'Full name',
    'contact.email': 'Email address',
    'contact.subject': 'Subject',
    'contact.message': 'Message',
    'contact.submit': 'Send message',
    'contact.sending': 'Sending...',
    'contact.success': 'Message sent successfully. I will reply shortly.',
    'contact.error': 'Unable to send message. Please check your inputs and try again.',
    'footer.rights': 'Samnick Biga Raoul Aubin',
  },
} as const;

export function t(locale: Locale, key: keyof (typeof ui)['fr']): string {
  return ui[locale][key];
}
