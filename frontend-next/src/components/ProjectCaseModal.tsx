'use client';

import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ExternalLink,
  FileText,
  FolderTree,
  Github,
  Layers,
  Server,
  ShieldAlert,
  Terminal,
  X,
} from 'lucide-react';
import { PortfolioItem } from './ItemCard';
import { SocTopology3D } from './SocTopology3D';
import { ImageLightbox } from './ImageLightbox';
import { stripEmojis } from '@/lib/sanitize';

function parseContent(raw: PortfolioItem['content']): Record<string, unknown> {
  if (!raw) return {};
  if (typeof raw === 'string') {
    try {
      return JSON.parse(raw) as Record<string, unknown>;
    } catch {
      return {};
    }
  }
  return raw;
}

const SOC_PHASES = [
  {
    num: '01',
    severity: 'info',
    tool: 'Wazuh v4.14.5',
    title: 'Phase 1 — Installation Infrastructure Wazuh',
    body: 'Déploiement du serveur Wazuh (SIEM central) via l’OVA officielle sur Amazon Linux 2023. Configuration du Manager avec OpenSearch intégré, du Wazuh Dashboard (:443) et paramétrage des seuils d’alertes.',
    image: '/soc/wazuh-dashboard.webp',
    log: `[root@wazuh-server ~]# systemctl status wazuh-manager
● wazuh-manager.service - Wazuh Manager
  Active: active (running)
[INFO] Wazuh Manager v4.14.5 - Running
[INFO] OpenSearch Dashboard accessible sur :443`,
  },
  {
    num: '02',
    severity: 'info',
    tool: 'Wazuh Agent',
    title: 'Phase 2 — Déploiement des Agents Wazuh',
    body: 'Installation et enregistrement des agents Wazuh sur les endpoints (Debian 12 et Windows 10 Pro). Configuration du canal chiffré et remontée des logs système, sécurité et applications en temps réel.',
    log: `[agent-linux] Wazuh Agent enrollment...
[INFO] Agent ID: 001 - Name: agent-linux (192.168.100.30:1514)
[INFO] Agent ID: 002 - Name: agent-windows (Windows Event Channel)
[OK] Security, System, Application - actifs`,
  },
  {
    num: '03',
    severity: 'high',
    tool: 'Suricata 7.x',
    title: 'Phase 3 — Intégration Suricata NIDS',
    body: 'Déploiement de Suricata en mode NIDS sur l’interface eth2 pour surveiller le trafic réseau de tout le sous-réseau SOC-Network. Activation des règles Emerging Threats Open et corrélation via Filebeat.',
    log: `[ALERT] ET SCAN Potential SSH Scan OUTBOUND
Src IP: 192.168.100.50 (kali-attacker) -> Dst IP: 192.168.100.30:22
Signature: 2001219 - Nmap SYN Scan Detection
[WAZUH] Rule 86601 triggered - Level 8`,
  },
  {
    num: '04',
    severity: 'critical',
    tool: 'FIM / Auditd / Sysmon',
    title: 'Phase 4 — FIM, Auditd & Sysmon (Surveillance Endpoints)',
    body: 'File Integrity Monitoring (FIM) Wazuh surveillant les répertoires critiques (/home, /etc, /tmp) en temps réel. Auditd sous Linux et Sysmon sous Windows avec comparaison instantanée CDB.',
    log: `[AUDITD] execve() syscall captured: comm="nc" (netcat)
[CDB] Match 'nc:red' in suspicious-programs
[RULE 100210] ALERT Level 12 fired - MITRE T1059`,
  },
  {
    num: '05',
    severity: 'critical',
    tool: 'YARA v4.5.1 + Valhalla',
    title: 'Phase 5 — YARA Active Response (Anti-Malware)',
    body: 'Déploiement de YARA v4.5.1 avec les règles Valhalla en Active Response Wazuh. Scan automatique de tout fichier détecté par FIM et suppression en moins de 3 secondes.',
    image: '/soc/yara-terminal.webp',
    log: `[FIM] New file detected: /home/raoulbiga/eicar_final6.txt
[YARA] Scanning with Valhalla rules...
[MATCH] EICAR_TEST_FILE - Signature: eicar_test
[INFO] Malware successfully deleted by remove-threat.sh`,
  },
  {
    num: '06',
    severity: 'high',
    tool: 'MISP :1443',
    title: 'Phase 6 — MISP Threat Intelligence',
    body: 'Déploiement de MISP dans un conteneur Docker sur soc-services. Intégration via custom-misp.py pour corréler en temps réel les adresses IP suspectes avec les flux Threat Intelligence.',
    log: `[WAZUH] Rule 5710: SSH Auth Failure x12 (Src: 192.168.100.50)
[MISP] GET /attributes/restSearch?value=192.168.100.50
[ALERT] IOC match confirmed - Escalating to IRIS`,
  },
  {
    num: '07',
    severity: 'high',
    tool: 'DeepSeek AI API',
    title: 'Phase 7 — Enrichissement IA avec DeepSeek',
    body: 'Intégration de l’IA DeepSeek pour enrichir automatiquement chaque alerte critique (niveau >= 10) avec une explication en langage naturel, l’impact potentiel et les mesures de remédiation.',
    log: `[DEEPSEEK] Query: "Quel est l'impact de YARA rule: EICAR_TEST_FILE ?"
[ENRICHMENT] Saved to alert context - Forwarded to IRIS`,
  },
  {
    num: '08',
    severity: 'medium',
    tool: 'DFIR-IRIS :8443 + Telegram',
    title: 'Phase 8 — DFIR-IRIS & Alerting Telegram',
    body: 'Création automatique de dossiers d’incident structurés dans DFIR-IRIS via webhook lors de toute alerte critique, et notification instantanée formatée sur Telegram.',
    log: `[SOC PANESS] [ALERTE CRITIQUE] (Niveau 12)
[IRIS] Case #2 créé automatiquement - Statut: Open
[TELEGRAM] Notification envoyée [OK]`,
  },
  {
    num: '09',
    severity: 'medium',
    tool: 'Shuffle SOAR :3001',
    title: 'Phase 9 — Orchestration SOAR avec Shuffle',
    body: 'Déploiement de Shuffle SOAR pour orchestrer les playbooks de réponse automatisée : réception webhook Wazuh, vérification VirusTotal, enrichissement DeepSeek, création ticket IRIS et alerte Telegram.',
    image: '/soc/shuffle-soar.webp',
    log: `[SHUFFLE] Webhook received - Wazuh Alert Level 15
[STEP 1-5] Extract IOC -> VirusTotal -> DeepSeek -> IRIS -> Telegram [OK]
[WORKFLOW] Completed in 4.2s - Status: SUCCESS`,
  },
];

const SOC_SCENARIOS = [
  {
    id: 'sc1',
    title: 'Scénario 1 — Scan réseau & Brute Force SSH',
    mitre: 'MITRE T1046 · T1110',
    result: 'Détecté par Suricata + Wazuh (Règle 5710) + corrélé MISP.',
  },
  {
    id: 'sc2',
    title: 'Scénario 2 — Exécution de commande suspecte (Netcat)',
    mitre: 'MITRE T1059',
    result: 'Capturé par Auditd + CDB suspicious-programs -> Alerte Niveau 12.',
  },
  {
    id: 'sc3',
    title: 'Scénario 3 — Dépôt de charge malveillante (EICAR)',
    mitre: 'MITRE T1105',
    result: 'Détecté par FIM + scanné YARA + supprimé en < 3s via Active Response.',
  },
  {
    id: 'sc4',
    title: 'Scénario 4 — Escalade automatisée SOAR & Ticket DFIR',
    mitre: 'Orchestration complète',
    result: 'Playbook Shuffle exécuté en 4,2s : VirusTotal + DeepSeek + IRIS + Telegram.',
  },
];

export function ProjectCaseModal({
  item,
  locale,
  onClose,
}: {
  item: PortfolioItem;
  locale: 'fr' | 'en';
  onClose: () => void;
}) {
  const [progress, setProgress] = useState(0);
  const [socTab, setSocTab] = useState<'phases' | 'scenarios' | 'topology'>('phases');
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number; title: string } | null>(null);

  useEffect(() => {
    document.body.classList.add('project-fullpage-open');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !lightbox) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('project-fullpage-open');
      window.removeEventListener('keydown', onKey);
    };
  }, [lightbox, onClose]);

  const content = parseContent(item.content);
  const title = stripEmojis(item.title);
  const category = stripEmojis(item.category || 'Projet');
  const description = stripEmojis(item.description || '');
  const isSoc = title.toLowerCase().includes('soc') || category.toLowerCase().includes('cyber');
  const stack = Array.isArray(content.stack) ? content.stack.map(String) : [];
  const pdfUrl =
    typeof content.pdf_url === 'string'
      ? content.pdf_url
      : isSoc
        ? '/Memoire_SOC_PANESS_Samnick_Biga.pdf'
        : '';

  const gallery: string[] = [];
  if (item.image_url) gallery.push(item.image_url);
  if (Array.isArray(content.gallery)) {
    for (const g of content.gallery) {
      if (typeof g === 'string' && !gallery.includes(g)) gallery.push(g);
    }
  }

  return (
    <div
      className="project-fullscreen-page"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onScroll={(e) => {
        const el = e.currentTarget;
        const max = el.scrollHeight - el.clientHeight;
        setProgress(max > 0 ? Math.min(100, Math.round((el.scrollTop / max) * 100)) : 0);
      }}
    >
      <div className="project-fullpage__progress" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>

      <header className="project-fullpage__header">
        <div className="project-fullpage__header-inner">
          <button className="project-fullpage__back-btn" type="button" onClick={onClose}>
            <ArrowLeft size={16} />
            <span>{locale === 'en' ? 'Back to projects' : 'Retour aux réalisations'}</span>
          </button>

          <div className="project-fullpage__header-title">
            <span className="project-fullpage__header-pill">{category}</span>
            <span className="project-fullpage__header-name">{title}</span>
          </div>

          <div className="project-fullpage__header-actions">
            {item.github_url && (
              <a href={item.github_url} target="_blank" rel="noreferrer" className="fullpage-action-btn">
                <Github size={15} />
                <span>Code</span>
              </a>
            )}
            {item.demo_url && (
              <a href={item.demo_url} target="_blank" rel="noreferrer" className="fullpage-action-btn">
                <ExternalLink size={15} />
                <span>Démo</span>
              </a>
            )}
            {pdfUrl && (
              <a
                href={pdfUrl}
                target="_blank"
                rel="noreferrer"
                className="fullpage-action-btn fullpage-action-btn--primary"
              >
                <FileText size={15} />
                <span>Documentation PDF</span>
              </a>
            )}
            <button
              className="project-fullpage__close-btn"
              type="button"
              aria-label="Fermer"
              onClick={onClose}
            >
              <X size={18} />
            </button>
          </div>
        </div>
      </header>

      <div className="project-fullpage__body">
        {isSoc ? (
          <div className="project-fullpage__soc-wrapper">
            <div className="mb-8 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#e95420]/40 bg-[#e95420]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ff9d75]">
                <FolderTree size={14} />
                Réalisation à la une
              </span>
              <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
                SOC Open-Source : <span className="text-[#ff7844]">Incident Response Evolution</span>
              </h1>
              <p className="mx-auto mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {description}
              </p>
            </div>

            {/* Onglets SOC */}
            <div className="mb-8 flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={() => setSocTab('phases')}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition ${
                  socTab === 'phases'
                    ? 'border-[#e95420] bg-[#c44111] text-white'
                    : 'border-white/15 bg-white/5 text-slate-300 hover:text-white'
                }`}
              >
                <Layers size={15} />
                <span>9 Phases de Déploiement</span>
              </button>
              <button
                type="button"
                onClick={() => setSocTab('scenarios')}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition ${
                  socTab === 'scenarios'
                    ? 'border-[#e95420] bg-[#c44111] text-white'
                    : 'border-white/15 bg-white/5 text-slate-300 hover:text-white'
                }`}
              >
                <ShieldAlert size={15} />
                <span>4 Scénarios d’Attaque</span>
              </button>
              <button
                type="button"
                onClick={() => setSocTab('topology')}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition ${
                  socTab === 'topology'
                    ? 'border-[#e95420] bg-[#c44111] text-white'
                    : 'border-white/15 bg-white/5 text-slate-300 hover:text-white'
                }`}
              >
                <Server size={15} />
                <span>Topologie Lab (5 VMs NAT)</span>
              </button>
            </div>

            {socTab === 'phases' && (
              <div className="grid gap-6 md:grid-cols-2">
                {SOC_PHASES.map((phase) => (
                  <article
                    key={phase.num}
                    className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#111827] p-6"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-[#ff7844]/40 bg-[#ff7844]/15 px-3 py-0.5 font-mono text-xs font-bold text-[#ff9d75]">
                        Phase {phase.num} · {phase.tool}
                      </span>
                      <span className="font-mono text-xs uppercase text-slate-400">
                        {phase.severity}
                      </span>
                    </div>
                    <h2 className="text-lg font-extrabold text-white">{phase.title}</h2>
                    <p className="text-sm leading-relaxed text-slate-300">{phase.body}</p>
                    {phase.image && (
                      <button
                        type="button"
                        onClick={() =>
                          setLightbox({ images: [phase.image!], index: 0, title: phase.title })
                        }
                        className="overflow-hidden rounded-xl border border-white/10"
                        style={{ cursor: 'zoom-in' }}
                      >
                        <img
                          src={phase.image}
                          alt={phase.title}
                          className="h-44 w-full object-cover"
                        />
                      </button>
                    )}
                    <pre className="mt-auto overflow-x-auto rounded-xl border border-white/10 bg-[#070a0f] p-3.5 font-mono text-xs leading-relaxed text-slate-200">
                      <code>{phase.log}</code>
                    </pre>
                  </article>
                ))}
              </div>
            )}

            {socTab === 'scenarios' && (
              <div className="grid gap-5 md:grid-cols-2">
                {SOC_SCENARIOS.map((sc) => (
                  <article
                    key={sc.id}
                    className="rounded-2xl border border-white/10 bg-[#111827] p-6"
                  >
                    <span className="mb-2 inline-block font-mono text-xs font-bold text-[#ff7844]">
                      {sc.mitre}
                    </span>
                    <h2 className="mb-2 text-lg font-bold text-white">{sc.title}</h2>
                    <p className="text-sm leading-relaxed text-slate-300">{sc.result}</p>
                  </article>
                ))}
              </div>
            )}

            {socTab === 'topology' && (
              <div className="mx-auto max-w-2xl">
                <SocTopology3D locale={locale} />
              </div>
            )}
          </div>
        ) : (
          <>
            <section className="project-fullpage__hero">
              <div className="project-fullpage__hero-copy">
                <h1 className="project-fullpage__title">{title}</h1>
                <p className="project-fullpage__desc">{description}</p>
                {stack.length > 0 && (
                  <div className="project-fullpage__stack-pills">
                    {stack.map((tech) => (
                      <span key={tech} className="fullpage-stack-pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              {gallery[0] && (
                <div className="project-fullpage__hero-visual">
                  <img
                    src={gallery[0]}
                    alt={title}
                    onClick={() => setLightbox({ images: gallery, index: 0, title })}
                    style={{ cursor: 'zoom-in' }}
                  />
                </div>
              )}
            </section>

            <div className="project-fullpage__layout">
              <aside className="project-fullpage__aside">
                <div className="project-fullpage__card">
                  <h3>
                    <Terminal size={16} /> Stack &amp; Outils
                  </h3>
                  <ul className="project-fullpage__stack-list">
                    {(stack.length > 0 ? stack : [category]).map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              </aside>
              <div className="project-fullpage__timeline">
                <div className="project-fullpage__step">
                  <span className="step-num">01</span>
                  <div className="step-content">
                    <h2>{item.subtitle || category}</h2>
                    <p>{description}</p>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {lightbox && (
        <ImageLightbox
          images={lightbox.images}
          initialIndex={lightbox.index}
          title={lightbox.title}
          onClose={() => setLightbox(null)}
        />
      )}
    </div>
  );
}
