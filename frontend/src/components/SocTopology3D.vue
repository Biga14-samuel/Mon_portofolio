<template>
  <div class="soc-iso-wrapper" aria-label="Schéma isométrique 3D du laboratoire SOC 5 VMs">
    <svg
      viewBox="0 0 440 340"
      class="soc-iso-svg"
      role="img"
      aria-label="Topologie SOC 5 VMs : PfSense, Suricata IDS, Wazuh SIEM, Shuffle SOAR et Endpoints LAN"
    >
      <defs>
        <filter id="orangeGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <!-- Grille isométrique de base -->
      <g class="iso-grid" stroke="rgba(255,255,255,0.06)" stroke-width="1">
        <path d="M220 38 L398 140 L220 242 L42 140 Z" fill="rgba(15, 23, 42, 0.45)" />
        <line x1="131" y1="89" x2="309" y2="191" />
        <line x1="86" y1="115" x2="264" y2="217" />
        <line x1="309" y1="89" x2="131" y2="191" />
        <line x1="354" y1="115" x2="176" y2="217" />
      </g>

      <!-- Liens de télémétrie animés -->
      <g class="iso-links" fill="none" stroke-linecap="round">
        <path id="link-fw-ids" d="M126 118 L218 170" stroke="rgba(255, 120, 68, 0.45)" stroke-width="1.8" stroke-dasharray="4 4" />
        <path id="link-ids-siem" d="M218 170 L220 112" stroke="rgba(255, 120, 68, 0.65)" stroke-width="2" />
        <path id="link-siem-soar" d="M220 112 L314 118" stroke="rgba(255, 120, 68, 0.5)" stroke-width="1.8" stroke-dasharray="4 4" />
        <path id="link-lan-ids" d="M220 226 L218 170" stroke="rgba(148, 163, 184, 0.45)" stroke-width="1.6" />

        <!-- Flux de paquets -->
        <circle r="3" fill="#ff7844" filter="url(#orangeGlow)" class="iso-pulse">
          <animateMotion dur="2.6s" repeatCount="indefinite" path="M126 118 L218 170 L220 112 L314 118" />
        </circle>
        <circle r="2.5" fill="#f8fafc" class="iso-pulse">
          <animateMotion dur="3.1s" repeatCount="indefinite" path="M220 226 L218 170 L220 112" />
        </circle>
      </g>

      <!-- Nœuds 3D isométriques (5 VMs) -->
      <g
        v-for="node in nodes"
        :key="node.id"
        class="iso-node"
        :class="{ 'is-active': activeNode?.id === node.id }"
        :transform="`translate(${node.x}, ${node.y})`"
        tabindex="0"
        role="button"
        :aria-label="`${node.label} : ${node.role}`"
        @mouseenter="activeId = node.id"
        @focus="activeId = node.id"
        @mouseleave="activeId = null"
      >
        <!-- Ombre portée -->
        <polygon points="0,34 38,14 0,-6 -38,14" fill="rgba(0,0,0,0.45)" />
        <!-- Face gauche -->
        <polygon points="-38,0 0,20 0,34 -38,14" fill="#162032" stroke="rgba(255,255,255,0.08)" stroke-width="0.8" />
        <!-- Face droite -->
        <polygon points="0,20 38,0 38,14 0,34" fill="#0d1424" stroke="rgba(255,255,255,0.08)" stroke-width="0.8" />
        <!-- Face supérieure (plateau) -->
        <polygon
          points="0,-20 38,0 0,20 -38,0"
          :fill="node.primary || activeNode?.id === node.id ? '#3a201a' : '#1e293b'"
          :stroke="node.primary || activeNode?.id === node.id ? '#ff7844' : 'rgba(255,255,255,0.22)'"
          stroke-width="1.2"
        />
        <!-- Indicateur LED -->
        <circle cx="0" cy="-2" r="3.5" :fill="node.primary ? '#ff7844' : '#38bdf8'" />
        <!-- Label -->
        <text x="0" y="-28" text-anchor="middle" class="iso-label">{{ node.label }}</text>
      </g>
    </svg>

    <!-- Légende interactive en bas -->
    <div class="soc-iso-caption" aria-live="polite">
      <span class="soc-iso-dot"></span>
      <span>
        <strong>{{ activeNode ? activeNode.label : 'Lab SOC 5 VMs' }}</strong>
        — {{ activeNode ? activeNode.role : 'Survolez un nœud pour inspecter son rôle' }}
      </span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const activeId = ref(null);

const nodes = [
  { id: 'siem', label: 'Wazuh SIEM', role: 'Corrélation des logs, règles YARA & détection d’intrusions', x: 220, y: 102, primary: true },
  { id: 'fw', label: 'PfSense', role: 'Pare-feu périmétrique, filtrage NAT & segmentation VLAN', x: 126, y: 118, primary: false },
  { id: 'soar', label: 'Shuffle SOAR', role: 'Automatisation des playbooks & réponse aux incidents', x: 314, y: 118, primary: false },
  { id: 'ids', label: 'Suricata IDS', role: 'Inspection réseau temps réel & génération d’alertes', x: 218, y: 170, primary: false },
  { id: 'lan', label: 'Endpoints', role: 'Postes Linux / Windows supervisés par agents Wazuh', x: 220, y: 234, primary: false },
];

const activeNode = computed(() => nodes.find((n) => n.id === activeId.value) || null);
</script>

<style scoped>
.soc-iso-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 20px;
  border-radius: 18px;
  background: rgba(10, 14, 23, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.12);
}

.soc-iso-svg {
  width: 100%;
  max-width: 420px;
  height: auto;
  overflow: visible;
}

.iso-node {
  cursor: pointer;
  transition: transform 0.25s cubic-bezier(0.23, 1, 0.32, 1);
  outline: none;
}

.iso-node:hover,
.iso-node:focus-visible,
.iso-node.is-active {
  filter: drop-shadow(0 8px 16px rgba(233, 84, 32, 0.35));
}

.iso-label {
  fill: #f8fafc;
  font-family: var(--font-mono, monospace);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.02em;
  pointer-events: none;
}

.soc-iso-caption {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: rgba(248, 250, 252, 0.9);
  font-size: 12.5px;
  line-height: 1.35;
}

.soc-iso-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #ff7844;
  flex-shrink: 0;
}

@media (prefers-reduced-motion: reduce) {
  .iso-pulse {
    display: none;
  }
}
</style>
