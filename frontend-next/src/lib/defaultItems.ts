import { PortfolioItem } from '@/components/ItemCard';

export const DEFAULT_ITEMS: PortfolioItem[] = [
  {
    id: 'parcours-licence',
    type: 'parcours',
    title: 'Licence en Génie Informatique (B.Sc.) — Réseaux & Sécurité',
    subtitle: 'Mention Bien | Université Adventiste Cosendai / IHTM',
    category: 'Diplôme',
    description:
      'Formation supérieure en architecture réseau, administration systèmes Linux/Windows, sécurité des infrastructures et détection d’intrusions.',
    content: {
      stack: ['Réseaux', 'Linux', 'Windows Server', 'Sécurité', 'SIEM'],
    },
  },
  {
    id: 'parcours-paness',
    type: 'parcours',
    title: 'Stagiaire Technique — Administration Réseau & SOC',
    subtitle: '2026 | PANESS IT',
    category: 'Expérience',
    description:
      'Conception et validation d’un centre d’opérations de sécurité (SOC) open-source sur laboratoire virtualisé pour la supervision et la réponse aux incidents.',
    content: {
      stack: ['Wazuh', 'Suricata', 'PfSense', 'Shuffle SOAR', 'DFIR-IRIS'],
    },
  },
  {
    id: 'parcours-lycee',
    type: 'parcours',
    title: 'Brevet de Technicien — Lycée Technique et Bilingue de Nkolbisson',
    subtitle: 'Formation Technique',
    category: 'Diplôme',
    description:
      'Socle technique en maintenance, systèmes et méthodologie d’intervention sur équipements et infrastructures.',
  },
  {
    id: 'skill-networks',
    type: 'competence',
    title: 'Réseaux & Périmètre',
    subtitle: 'Cisco · PfSense · VLAN / NAT',
    category: 'Réseaux',
    description: 'Conception de topologies segmentées, routage, filtrage pare-feu et supervision réseau.',
  },
  {
    id: 'skill-systems',
    type: 'competence',
    title: 'Systèmes Linux & Windows',
    subtitle: 'Debian · Ubuntu · Amazon Linux · Windows 10/Server',
    category: 'Systèmes',
    description: 'Administration, durcissement (hardening), journalisation Auditd/Sysmon et gestion de services.',
  },
  {
    id: 'skill-soc',
    type: 'competence',
    title: 'SIEM, IDS/IPS & Détection',
    subtitle: 'Wazuh v4.14.5 · Suricata · YARA v4.5.1',
    category: 'Cybersécurité & SOC',
    description: 'Corrélation d’événements, règles de détection réseau et réponse active anti-malware.',
  },
  {
    id: 'skill-soar',
    type: 'competence',
    title: 'Threat Intel & SOAR',
    subtitle: 'MISP · DFIR-IRIS · Shuffle SOAR',
    category: 'Cybersécurité & SOC',
    description: 'Enrichissement d’IOCs, gestion de dossiers d’incident et playbooks automatisés.',
  },
  {
    id: 'realisation-soc-paness',
    type: 'realisation',
    title: 'Conception et mise en place d’un SOC Open-Source (Cas de PANESS)',
    subtitle: '2026 · 5 VMs · 9 Phases · 4 Scénarios',
    category: 'Cybersécurité & SOC',
    featured: true,
    image_url: '/soc/soc-architecture.webp',
    description:
      'Architecture SIEM/SOC complète réalisée en laboratoire virtualisé : collecte de journaux, détection d’intrusions, enrichissement MISP et réponse automatisée.',
    content: {
      stack: ['Wazuh', 'Suricata', 'YARA', 'MISP', 'DFIR-IRIS', 'Shuffle SOAR'],
      gallery: [
        '/soc/soc-architecture.webp',
        '/soc/wazuh-dashboard.webp',
        '/soc/yara-terminal.webp',
        '/soc/shuffle-soar.webp',
      ],
      pdf_url: '/Memoire_SOC_PANESS_Samnick_Biga.pdf',
    },
  },
];
