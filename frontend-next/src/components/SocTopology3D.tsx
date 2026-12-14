'use client';

import { useState } from 'react';

interface SocNode {
  id: string;
  label: string;
  roleFr: string;
  roleEn: string;
  x: number;
  y: number;
  primary?: boolean;
}

const NODES: SocNode[] = [
  {
    id: 'siem',
    label: 'Wazuh SIEM',
    roleFr: 'Corrélation des logs, règles YARA & détection d’intrusions',
    roleEn: 'Log correlation, YARA rules & intrusion detection',
    x: 220,
    y: 102,
    primary: true,
  },
  {
    id: 'fw',
    label: 'PfSense',
    roleFr: 'Pare-feu périmétrique, filtrage NAT & segmentation VLAN',
    roleEn: 'Perimeter firewall, NAT filtering & VLAN segmentation',
    x: 126,
    y: 118,
  },
  {
    id: 'soar',
    label: 'Shuffle SOAR',
    roleFr: 'Automatisation des playbooks & réponse aux incidents',
    roleEn: 'Playbook automation & incident response',
    x: 314,
    y: 118,
  },
  {
    id: 'ids',
    label: 'Suricata IDS',
    roleFr: 'Inspection réseau temps réel & génération d’alertes',
    roleEn: 'Real-time network inspection & alert generation',
    x: 218,
    y: 170,
  },
  {
    id: 'lan',
    label: 'Endpoints',
    roleFr: 'Postes Linux / Windows supervisés par agents Wazuh',
    roleEn: 'Linux / Windows endpoints monitored by Wazuh agents',
    x: 220,
    y: 234,
  },
];

export function SocTopology3D({ locale }: { locale: 'fr' | 'en' }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeNode = NODES.find((n) => n.id === activeId) || null;

  return (
    <div
      className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-[#0a0e17]/80 p-5"
      aria-label="Schéma isométrique 3D du laboratoire SOC 5 VMs"
    >
      <svg
        viewBox="0 0 440 300"
        className="w-full max-w-[420px] h-auto overflow-visible"
        role="img"
        aria-label="Topologie SOC 5 VMs : PfSense, Suricata IDS, Wazuh SIEM, Shuffle SOAR et Endpoints"
      >
        <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
          <path d="M220 38 L398 140 L220 242 L42 140 Z" fill="rgba(15, 23, 42, 0.45)" />
          <line x1="131" y1="89" x2="309" y2="191" />
          <line x1="86" y1="115" x2="264" y2="217" />
          <line x1="309" y1="89" x2="131" y2="191" />
          <line x1="354" y1="115" x2="176" y2="217" />
        </g>

        <g fill="none" strokeLinecap="round">
          <path d="M126 118 L218 170" stroke="rgba(255, 120, 68, 0.45)" strokeWidth="1.8" strokeDasharray="4 4" />
          <path d="M218 170 L220 112" stroke="rgba(255, 120, 68, 0.65)" strokeWidth="2" />
          <path d="M220 112 L314 118" stroke="rgba(255, 120, 68, 0.5)" strokeWidth="1.8" strokeDasharray="4 4" />
          <path d="M220 226 L218 170" stroke="rgba(148, 163, 184, 0.45)" strokeWidth="1.6" />

          <circle r="3" fill="#ff7844" className="motion-reduce:hidden">
            <animateMotion dur="2.6s" repeatCount="indefinite" path="M126 118 L218 170 L220 112 L314 118" />
          </circle>
          <circle r="2.5" fill="#f8fafc" className="motion-reduce:hidden">
            <animateMotion dur="3.1s" repeatCount="indefinite" path="M220 226 L218 170 L220 112" />
          </circle>
        </g>

        {NODES.map((node) => {
          const isActive = node.primary || activeNode?.id === node.id;
          return (
            <g
              key={node.id}
              transform={`translate(${node.x}, ${node.y})`}
              className="cursor-pointer outline-none"
              tabIndex={0}
              role="button"
              aria-label={`${node.label} : ${locale === 'en' ? node.roleEn : node.roleFr}`}
              onMouseEnter={() => setActiveId(node.id)}
              onFocus={() => setActiveId(node.id)}
              onMouseLeave={() => setActiveId(null)}
            >
              <polygon points="0,34 38,14 0,-6 -38,14" fill="rgba(0,0,0,0.45)" />
              <polygon points="-38,0 0,20 0,34 -38,14" fill="#162032" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
              <polygon points="0,20 38,0 38,14 0,34" fill="#0d1424" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
              <polygon
                points="0,-20 38,0 0,20 -38,0"
                fill={isActive ? '#3a201a' : '#1e293b'}
                stroke={isActive ? '#ff7844' : 'rgba(255,255,255,0.22)'}
                strokeWidth="1.2"
              />
              <circle cx="0" cy="-2" r="3.5" fill={node.primary ? '#ff7844' : '#38bdf8'} />
              <text
                x="0"
                y="-28"
                textAnchor="middle"
                className="fill-[#f8fafc] font-mono text-[11px] font-bold pointer-events-none"
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>

      <div
        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs text-slate-200"
        aria-live="polite"
      >
        <span className="h-2 w-2 shrink-0 rounded-full bg-[#ff7844]" />
        <span>
          <strong>{activeNode ? activeNode.label : 'Lab SOC 5 VMs'}</strong> —{' '}
          {activeNode
            ? locale === 'en'
              ? activeNode.roleEn
              : activeNode.roleFr
            : locale === 'en'
              ? 'Hover a node to inspect its role'
              : 'Survolez un nœud pour inspecter son rôle'}
        </span>
      </div>
    </div>
  );
}
