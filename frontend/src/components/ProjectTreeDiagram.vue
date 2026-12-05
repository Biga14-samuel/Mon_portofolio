<template>
  <div class="project-tree-container" aria-label="Visualisation en arborescence du projet">
    <!-- Barre de commandes de l'arborescence -->
    <div class="tree-toolbar">
      <div class="tree-toolbar__left">
        <span class="tree-badge">
          <FolderTree :size="15" />
          <span>Arborescence Interactive</span>
        </span>
        <div class="tree-view-tabs" role="tablist">
          <button
            class="tree-view-tab"
            :class="{ active: activeMode === 'architecture' }"
            type="button"
            role="tab"
            :aria-selected="activeMode === 'architecture'"
            @click="setMode('architecture')"
          >
            <Network :size="14" />
            <span>Architecture &amp; Composants</span>
          </button>
          <button
            class="tree-view-tab"
            :class="{ active: activeMode === 'workflow' }"
            type="button"
            role="tab"
            :aria-selected="activeMode === 'workflow'"
            @click="setMode('workflow')"
          >
            <Workflow :size="14" />
            <span>Phases &amp; Étapes Clés</span>
          </button>
        </div>
      </div>

      <div class="tree-toolbar__right">
        <!-- Recherche rapide de nœud -->
        <div class="tree-search">
          <Search :size="13" class="search-icon" aria-hidden="true" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Filtrer un composant..."
            aria-label="Filtrer l'arbre"
          />
          <button
            v-if="searchQuery"
            type="button"
            class="search-clear"
            @click="searchQuery = ''"
            aria-label="Effacer le filtre"
          >
            <X :size="12" />
          </button>
        </div>

        <button
          class="tree-tool-btn"
          type="button"
          :title="allExpanded ? 'Tout replier' : 'Tout déplier'"
          @click="toggleAllExpanded"
        >
          <component :is="allExpanded ? Minimize2 : Maximize2" :size="14" />
          <span>{{ allExpanded ? 'Replier tout' : 'Déplier tout' }}</span>
        </button>
      </div>
    </div>

    <!-- Conteneur principal de l'arbre et du panneau d'inspection -->
    <div class="tree-main-layout">
      <!-- Zone graphique de l'arbre -->
      <div class="tree-canvas-wrapper" ref="canvasWrapper">
        <div class="tree-root-wrapper">
          <!-- Nœud Racine (Le Projet) -->
          <div
            class="tree-node tree-node--root"
            :class="{ 'is-selected': selectedNodeId === currentTreeData.id }"
            @click="selectNode(currentTreeData)"
          >
            <div class="node-root-badge">
              <Sparkles :size="14" />
              <span>PROJET RACINE</span>
            </div>
            <h3 class="node-root-title">{{ currentTreeData.title }}</h3>
            <p v-if="currentTreeData.subtitle" class="node-root-subtitle">{{ currentTreeData.subtitle }}</p>
            <div class="node-meta-counter">
              <span>{{ currentTreeData.children?.length || 0 }} branches principales</span>
            </div>
          </div>

          <!-- Ligne de départ SVG -->
          <div class="tree-trunk-line" aria-hidden="true"></div>

          <!-- Branches de niveau 1 -->
          <div class="tree-branches-container">
            <div
              v-for="branch in filteredBranches"
              :key="branch.id"
              class="tree-branch"
              :class="{ 'is-collapsed': isCollapsed(branch.id) }"
            >
              <!-- Ligne de raccordement SVG vers la branche -->
              <div class="tree-connector-line" aria-hidden="true"></div>

              <!-- Carte du nœud de branche -->
              <div
                class="tree-node tree-node--branch"
                :class="[
                  `node-tone--${branch.tone || 'orange'}`,
                  { 'is-selected': selectedNodeId === branch.id },
                  { 'is-highlighted': isNodeMatched(branch) }
                ]"
                @click="selectNode(branch)"
              >
                <div class="node-header">
                  <div class="node-icon-wrapper">
                    <component :is="getToneIcon(branch.tone)" :size="16" />
                  </div>
                  <div class="node-title-group">
                    <span class="node-category-tag">{{ branch.tag || 'DOMAINE' }}</span>
                    <h4 class="node-branch-title">{{ branch.title }}</h4>
                  </div>
                  <button
                    v-if="branch.children?.length"
                    type="button"
                    class="node-toggle-btn"
                    :aria-label="isCollapsed(branch.id) ? 'Déplier la branche' : 'Replier la branche'"
                    @click.stop="toggleCollapse(branch.id)"
                  >
                    <ChevronDown
                      :size="15"
                      class="toggle-chevron"
                      :class="{ 'chevron-rotate': isCollapsed(branch.id) }"
                    />
                  </button>
                </div>

                <p v-if="branch.summary" class="node-summary">{{ branch.summary }}</p>

                <div v-if="branch.children?.length" class="node-footer">
                  <span class="node-child-count">
                    {{ branch.children.length }} sous-composant{{ branch.children.length > 1 ? 's' : '' }}
                  </span>
                </div>
              </div>

              <!-- Nœuds enfants (Niveau 2 / Feuilles) -->
              <div
                v-if="branch.children?.length && !isCollapsed(branch.id)"
                class="tree-children-container"
              >
                <div
                  v-for="leaf in branch.children"
                  :key="leaf.id"
                  class="tree-leaf-wrapper"
                >
                  <div class="tree-sub-connector" aria-hidden="true"></div>
                  <div
                    class="tree-node tree-node--leaf"
                    :class="[
                      { 'is-selected': selectedNodeId === leaf.id },
                      { 'is-highlighted': isNodeMatched(leaf) }
                    ]"
                    @click="selectNode(leaf, branch)"
                  >
                    <div class="leaf-header">
                      <component :is="leaf.icon ? getNamedIcon(leaf.icon) : CheckCircle2" :size="14" class="leaf-icon" />
                      <span class="leaf-title">{{ leaf.title }}</span>
                      <span v-if="leaf.status" class="leaf-status-tag" :class="`status--${leaf.status.toLowerCase().replace(/[^a-z0-9]/g, '')}`">
                        {{ leaf.status }}
                      </span>
                    </div>
                    <p v-if="leaf.detail" class="leaf-detail">{{ leaf.detail }}</p>
                    <div v-if="leaf.tags?.length" class="leaf-tags">
                      <span v-for="tg in leaf.tags" :key="tg" class="leaf-tag-pill">{{ tg }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Tiroir / Panneau d'inspection du nœud sélectionné -->
      <aside v-if="activeSelectedNode" class="tree-inspector-panel">
        <div class="inspector-header">
          <div class="inspector-badge">
            <component :is="inspectorIcon" :size="15" />
            <span>Détail du composant</span>
          </div>
          <button
            type="button"
            class="inspector-close"
            @click="selectedNodeId = null"
            aria-label="Fermer l'inspection"
          >
            <X :size="16" />
          </button>
        </div>

        <div class="inspector-body">
          <span v-if="activeSelectedNode.tag" class="inspector-tag">{{ activeSelectedNode.tag }}</span>
          <h3 class="inspector-title">{{ activeSelectedNode.title }}</h3>
          <p v-if="activeSelectedNode.subtitle" class="inspector-subtitle">{{ activeSelectedNode.subtitle }}</p>

          <div class="inspector-section">
            <span class="inspector-label">Description &amp; Rôle technique :</span>
            <p class="inspector-desc">
              {{ activeSelectedNode.detail || activeSelectedNode.summary || activeSelectedNode.description || 'Composant fonctionnel du projet validé et opérationnel.' }}
            </p>
          </div>

          <div v-if="activeSelectedNode.tags?.length" class="inspector-section">
            <span class="inspector-label">Technologies &amp; Protocoles associés :</span>
            <div class="inspector-pills">
              <span v-for="t in activeSelectedNode.tags" :key="t" class="inspector-pill">{{ t }}</span>
            </div>
          </div>

          <div v-if="activeSelectedNode.impact" class="inspector-section">
            <span class="inspector-label">Bénéfice &amp; Métrique :</span>
            <p class="inspector-impact">{{ activeSelectedNode.impact }}</p>
          </div>

          <div v-if="activeSelectedNode.children?.length" class="inspector-section">
            <span class="inspector-label">Sous-éléments reliés ({{ activeSelectedNode.children.length }}) :</span>
            <ul class="inspector-sublist">
              <li v-for="c in activeSelectedNode.children" :key="c.id" @click="selectNode(c)">
                <ChevronRight :size="13" />
                <span>{{ c.title }}</span>
              </li>
            </ul>
          </div>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, reactive } from 'vue';
import {
  FolderTree,
  Network,
  Workflow,
  Search,
  X,
  Maximize2,
  Minimize2,
  Sparkles,
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  Shield,
  Cpu,
  Server,
  Terminal,
  Activity,
  Layers,
  FileCode,
  HardDrive
} from 'lucide-vue-next';
import { playClick, playHover } from '../services/sounds';

const props = defineProps({
  item: { type: Object, required: true },
  activeCaseStudy: { type: Array, default: () => [] },
  stack: { type: Array, default: () => [] },
  isSoc: { type: Boolean, default: false }
});

const activeMode = ref('architecture');
const searchQuery = ref('');
const collapsedMap = reactive({});
const selectedNodeId = ref(null);
const allExpanded = ref(true);

function setMode(mode) {
  playClick();
  activeMode.value = mode;
  selectedNodeId.value = null;
}

function isCollapsed(id) {
  return Boolean(collapsedMap[id]);
}

function toggleCollapse(id) {
  playClick();
  collapsedMap[id] = !collapsedMap[id];
}

function toggleAllExpanded() {
  playClick();
  allExpanded.value = !allExpanded.value;
  const targetState = !allExpanded.value;
  currentTreeData.value.children?.forEach((branch) => {
    collapsedMap[branch.id] = targetState;
  });
}

function selectNode(node) {
  playClick();
  selectedNodeId.value = node.id;
}

function isNodeMatched(node) {
  if (!searchQuery.value) return false;
  const q = searchQuery.value.toLowerCase();
  const title = (node.title || '').toLowerCase();
  const detail = (node.detail || node.summary || '').toLowerCase();
  const tags = (node.tags || []).join(' ').toLowerCase();
  return title.includes(q) || detail.includes(q) || tags.includes(q);
}

function getToneIcon(tone) {
  switch (tone) {
    case 'red': return Shield;
    case 'blue': return Cpu;
    case 'green': return Activity;
    case 'purple': return Terminal;
    case 'indigo': return Server;
    default: return Layers;
  }
}

function getNamedIcon(name) {
  switch (name) {
    case 'server': return Server;
    case 'terminal': return Terminal;
    case 'shield': return Shield;
    case 'cpu': return Cpu;
    case 'hard-drive': return HardDrive;
    default: return FileCode;
  }
}

// ─────────────────────────────────────────────────────────────
// ARBORESCENCE DYNAMIQUE
// ─────────────────────────────────────────────────────────────

const currentTreeData = computed(() => {
  if (activeMode.value === 'architecture') {
    return buildArchitectureTree();
  }
  return buildWorkflowTree();
});

const filteredBranches = computed(() => {
  const branches = currentTreeData.value.children || [];
  if (!searchQuery.value) return branches;
  const q = searchQuery.value.toLowerCase();
  return branches.filter((branch) => {
    if (isNodeMatched(branch)) return true;
    return branch.children?.some((child) => isNodeMatched(child));
  });
});

const activeSelectedNode = computed(() => {
  if (!selectedNodeId.value) return null;
  if (currentTreeData.value.id === selectedNodeId.value) return currentTreeData.value;
  for (const branch of currentTreeData.value.children || []) {
    if (branch.id === selectedNodeId.value) return branch;
    for (const child of branch.children || []) {
      if (child.id === selectedNodeId.value) return child;
    }
  }
  return null;
});

const inspectorIcon = computed(() => {
  if (!activeSelectedNode.value) return FolderTree;
  if (activeSelectedNode.value.tone) return getToneIcon(activeSelectedNode.value.tone);
  return CheckCircle2;
});

function buildArchitectureTree() {
  const root = {
    id: 'root-arch',
    title: props.item?.title || 'Projet Réalisé',
    subtitle: props.item?.subtitle || props.item?.category || 'Architecture & Composants',
    description: props.item?.description || '',
    children: []
  };

  if (props.isSoc) {
    root.children = [
      {
        id: 'soc-detection',
        tag: 'DÉTECTION & TÉLÉMÉTRIE',
        title: 'Couche Détection & Capteurs Endpoints',
        tone: 'red',
        summary: 'Collecte continue des événements réseaux et hôtes (Windows / Linux).',
        children: [
          { id: 'suricata', title: 'Suricata NIDS', status: 'Actif', detail: 'Analyseur réseau temps réel, détection signatures ET-Open et règles personnalisées.', tags: ['NIDS', 'Règles Suricata', 'PCAP'], icon: 'shield' },
          { id: 'wazuh-agent', title: 'Wazuh Agent v4.14.5', status: 'Actif', detail: 'Agents légers déployés sur Windows 10 & Debian 12 pour télémétrie système.', tags: ['Auditd', 'Sysmon', 'Log Analysis'], icon: 'server' },
          { id: 'fim-yara', title: 'FIM & YARA v4.5.1', status: 'Actif', detail: 'Surveillance d\'intégrité des fichiers critiques et scan de binaires malveillants.', tags: ['FIM', 'YARA', 'Heuristique'], icon: 'terminal' }
        ]
      },
      {
        id: 'soc-core',
        tag: 'CORRÉLATION & INTELLIGENCE',
        title: 'Moteur Wazuh Manager & IA',
        tone: 'blue',
        summary: 'Centralisation des logs, analyse contextuelle et enrichissement Cyber Threat Intelligence.',
        children: [
          { id: 'wazuh-server', title: 'Wazuh Server & Indexer', status: 'Centralisé', detail: 'Serveur central Amazon Linux 2023, indexation OpenSearch et décodage JSON.', tags: ['OpenSearch', 'Wazuh Dashboard', 'SIEM'], icon: 'server' },
          { id: 'deepseek-ai', title: 'DeepSeek AI (LLM Local)', status: 'Intégré', detail: 'Enrichissement des alertes haute sévérité par analyse automatique et recommandations.', tags: ['IA Générative', 'Prompt SecOps', 'Triage Rapide'], icon: 'cpu' },
          { id: 'misp-cti', title: 'MISP Threat Sharing', status: 'Connecté', detail: 'Plateforme Threat Intelligence contenant les flux d\'IoCs (IPs malveillantes, hashes).', tags: ['IoCs', 'Threat Intel', 'STIX/TAXII'], icon: 'hard-drive' }
        ]
      },
      {
        id: 'soc-response',
        tag: 'ORCHESTRATION & RÉPONSE',
        title: 'SOAR, Billetterie & Notifications',
        tone: 'green',
        summary: 'Automatisation des contre-mesures, ouverture de tickets et alertes instantanées.',
        children: [
          { id: 'shuffle-soar', title: 'Shuffle SOAR', status: 'Automatisé', detail: 'Moteur de playbooks no-code orchestrant l\'isolation d\'IP et la transmission d\'alertes.', tags: ['Webhooks', 'Playbooks', 'API REST'], icon: 'terminal' },
          { id: 'dfir-iris', title: 'DFIR-IRIS Case Management', status: 'Connecté', detail: 'Gestionnaire d\'incidents SOC collaboratif avec création automatique de dossiers.', tags: ['Gestion d\'Incidents', 'Preuves', 'Timeline'], icon: 'hard-drive' },
          { id: 'telegram-bot', title: 'Bot Telegram SecOps', status: 'Temps Réel', detail: 'Notifications d\'incidents critiques en moins de 3 secondes avec liens directs vers IRIS.', tags: ['Push Alerts', 'Mobile SOC', 'Astreinte'], icon: 'server' }
        ]
      },
      {
        id: 'soc-lab',
        tag: 'INFRASTRUCTURE LAB',
        title: 'Laboratoire VirtualBox (5 VMs NAT)',
        tone: 'indigo',
        summary: 'Environnement de simulation isolé 192.168.100.0/24 pour reproduction d\'attaques réelles.',
        children: [
          { id: 'vm-wazuh', title: 'wazuh-server (Amazon Linux)', status: '192.168.100.10', detail: 'Serveur principal avec Manager Wazuh, Indexer et Dashboard.', tags: ['Amazon Linux 2023', '4 vCPU', '8 GB RAM'], icon: 'server' },
          { id: 'vm-docker', title: 'soc-services (Docker)', status: '192.168.100.20', detail: 'Conteneurs MISP, Shuffle SOAR et DFIR-IRIS interconnectés.', tags: ['Docker Compose', 'Debian 12'], icon: 'server' },
          { id: 'vm-targets', title: 'Cibles Linux & Windows', status: '192.168.100.30/40', detail: 'Terminaux victimes surveillés par Sysmon et Auditd.', tags: ['Win 10', 'Debian 12'], icon: 'hard-drive' },
          { id: 'vm-kali', title: 'kali-attacker (Attaquant)', status: '192.168.100.50', detail: 'Plateforme offensive pour exécution des 4 scénarios d\'attaque réels.', tags: ['Kali Linux', 'Metasploit', 'Hydra', 'Nmap'], icon: 'terminal' }
        ]
      }
    ];
    return root;
  }

  // Pour les autres projets (découpage dynamique basé sur la stack et le contenu)
  const stack = props.stack?.length ? props.stack : (props.item?.content?.tools ? props.item.content.tools.split(',') : ['Réseaux', 'Systèmes', 'Sécurité']);
  const sections = props.activeCaseStudy?.length ? props.activeCaseStudy : [];

  root.children = [
    {
      id: 'general-tools',
      tag: 'OUTILS & TECHNOLOGIES',
      title: 'Socle Technologique & Protocoles',
      tone: 'blue',
      summary: 'Technologies maîtresses mobilisées pour la réalisation de ce projet.',
      children: stack.map((t, idx) => ({
        id: `tool-${idx}`,
        title: t.trim(),
        status: 'Validé',
        detail: `Mise en œuvre dans le cadre de : ${props.item?.title}`,
        tags: [props.item?.category || 'IT'],
        icon: 'cpu'
      }))
    },
    {
      id: 'general-arch',
      tag: 'ARCHITECTURE & LOGIQUE',
      title: 'Composants & Démarche d\'Ingénierie',
      tone: 'orange',
      summary: props.item?.content?.architecture || 'Déploiement et structuration de la solution technique.',
      children: sections.slice(1, 4).map((sec, idx) => ({
        id: `sec-arch-${idx}`,
        title: sec.title,
        status: 'Conforme',
        detail: sec.body || 'Étape validée.',
        tags: ['Architecture'],
        icon: 'server'
      }))
    },
    {
      id: 'general-results',
      tag: 'IMPACT & LIVRABLES',
      title: 'Résultats & Validation Opérationnelle',
      tone: 'green',
      summary: props.item?.content?.impact || 'Validation des performances et conformité aux spécifications.',
      children: [
        { id: 'res-obj', title: 'Objectif atteint', status: '100%', detail: props.item?.content?.objective || 'Spécifications validées.', tags: ['Résultat'], icon: 'shield' },
        { id: 'res-impact', title: 'Bénéfice opérationnel', status: 'Validé', detail: props.item?.content?.lessons || 'Compétences concrétisées.', tags: ['Impact'], icon: 'terminal' }
      ]
    }
  ];

  return root;
}

function buildWorkflowTree() {
  const root = {
    id: 'root-wf',
    title: props.item?.title || 'Cycle de Vie du Projet',
    subtitle: 'Étapes d\'Ingénierie & Chronologie d\'Exécution',
    children: []
  };

  if (props.isSoc) {
    root.children = [
      {
        id: 'phase-prep',
        tag: 'PHASE 01-03',
        title: 'Initialisation & Déploiement Socle',
        tone: 'blue',
        summary: 'Configuration du laboratoire NAT et installation du SIEM Wazuh.',
        children: [
          { id: 'p1', title: 'Phase 1 : Virtualisation 5 VMs', status: 'Validé', detail: 'Création du réseau NAT 192.168.100.0/24 sur VirtualBox.', tags: ['NAT', 'VirtualBox'], icon: 'server' },
          { id: 'p2', title: 'Phase 2 : Wazuh Server (Amazon Linux)', status: 'Validé', detail: 'Installation Manager Wazuh 4.14.5 + Indexer + Dashboard.', tags: ['SIEM', 'Manager'], icon: 'server' },
          { id: 'p3', title: 'Phase 3 : Enrôlement des agents', status: 'Validé', detail: 'Déploiement des agents sur Windows 10 et Debian 12.', tags: ['Agents', 'Auditd', 'Sysmon'], icon: 'hard-drive' }
        ]
      },
      {
        id: 'phase-detection',
        tag: 'PHASE 04-06',
        title: 'Détection Avancée & Threat Intel',
        tone: 'red',
        summary: 'Intégration du NIDS Suricata, règles FIM/YARA et serveur MISP.',
        children: [
          { id: 'p4', title: 'Phase 4 : Intégration NIDS Suricata', status: 'Validé', detail: 'Capture réseau promiscue et injection des alertes EVE.json dans Wazuh.', tags: ['Suricata', 'NIDS'], icon: 'shield' },
          { id: 'p5', title: 'Phase 5 : Détection FIM & YARA', status: 'Validé', detail: 'Scan automatique des fichiers déposés dans /tmp et Downloads.', tags: ['YARA', 'FIM'], icon: 'terminal' },
          { id: 'p6', title: 'Phase 6 : Déploiement MISP & DFIR-IRIS', status: 'Validé', detail: 'Plateformes Docker pour corrélation IoC et ticketing d\'incidents.', tags: ['MISP', 'DFIR-IRIS'], icon: 'hard-drive' }
        ]
      },
      {
        id: 'phase-automation',
        tag: 'PHASE 07-09',
        title: 'IA, SOAR & 4 Scénarios d\'Attaque',
        tone: 'green',
        summary: 'Playbooks Shuffle, analyse IA DeepSeek et tests en conditions réelles.',
        children: [
          { id: 'p7', title: 'Phase 7 : Enrichissement IA DeepSeek', status: 'Validé', detail: 'Synthèse des alertes et préconisation de réponse par LLM.', tags: ['DeepSeek AI'], icon: 'cpu' },
          { id: 'p8', title: 'Phase 8 : Automatisation SOAR & Telegram', status: 'Validé', detail: 'Playbook Shuffle : alerte -> isolation IP -> ticket IRIS -> Telegram.', tags: ['Shuffle', 'Telegram'], icon: 'terminal' },
          { id: 'p9', title: 'Phase 9 : 4 Tests d\'Attaque Réels', status: '4/4 Validés', detail: 'Brute-force SSH, injection SQL, Ransomware test et scan Nmap.', tags: ['Kali Linux', 'Mitre ATT&CK'], icon: 'shield' }
        ]
      }
    ];
    return root;
  }

  // Pour les autres projets : Découpage par sections d'étapes
  const sections = props.activeCaseStudy?.length ? props.activeCaseStudy : [];
  root.children = sections.map((sec, idx) => ({
    id: `wf-sec-${idx}`,
    tag: `ÉTAPE ${sec.number || String(idx + 1).padStart(2, '0')}`,
    title: sec.title,
    tone: idx % 3 === 0 ? 'orange' : idx % 3 === 1 ? 'blue' : 'green',
    summary: sec.body?.slice(0, 140) + '...',
    children: [
      {
        id: `wf-detail-${idx}`,
        title: `Réalisation : ${sec.title}`,
        status: 'Complété',
        detail: sec.body,
        tags: [props.item?.category || 'Ingénierie'],
        icon: 'terminal'
      }
    ]
  }));

  return root;
}
</script>

<style scoped>
.project-tree-container {
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
}

/* ── Barre de commande ── */
.tree-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  padding: 14px 22px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.2);
}

.tree-toolbar__left {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

.tree-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 6px 14px;
  border-radius: 999px;
  background: rgba(233, 84, 32, 0.16);
  color: #e95420;
  border: 1px solid rgba(233, 84, 32, 0.3);
}

.tree-view-tabs {
  display: flex;
  gap: 6px;
  background: rgba(0, 0, 0, 0.2);
  padding: 4px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.tree-view-tab {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 34px;
  padding: 0 14px;
  border-radius: 8px;
  border: none;
  background: transparent;
  color: rgba(255, 255, 255, 0.7);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.tree-view-tab:hover {
  color: #ffffff;
}

.tree-view-tab.active {
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
}

.tree-toolbar__right {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.tree-search {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 12px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.tree-search input {
  background: transparent;
  border: none;
  outline: none;
  color: #ffffff;
  font-size: 13px;
  width: 150px;
}

.tree-search input::placeholder {
  color: rgba(255, 255, 255, 0.4);
}

.search-clear {
  border: none;
  background: transparent;
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
  display: grid;
  place-items: center;
}

.tree-tool-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 36px;
  padding: 0 14px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #ffffff;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.tree-tool-btn:hover {
  background: rgba(255, 255, 255, 0.14);
}

/* ── Disposition Principale ── */
.tree-main-layout {
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 28px;
  align-items: start;
}

.tree-canvas-wrapper {
  overflow-x: auto;
  padding: 10px 4px 40px;
}

.tree-root-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  min-width: 600px;
}

/* ── Nœud Racine ── */
.tree-node--root {
  max-width: 620px;
  width: 100%;
  padding: 24px 32px;
  border-radius: 24px;
  background: rgba(17, 24, 39, 0.92);
  border: 2px solid rgba(233, 84, 32, 0.45);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.4), 0 0 24px rgba(233, 84, 32, 0.25);
  cursor: pointer;
  text-align: center;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;
  z-index: 5;
}

.tree-node--root:hover {
  transform: translateY(-3px);
  border-color: #e95420;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5), 0 0 32px rgba(233, 84, 32, 0.4);
}

.tree-node--root.is-selected {
  border-color: #ffffff;
  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.4), 0 20px 50px rgba(0, 0, 0, 0.5);
}

.node-root-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.1em;
  color: #ff7a45;
  background: rgba(0, 0, 0, 0.3);
  padding: 4px 12px;
  border-radius: 999px;
  margin-bottom: 10px;
}

.node-root-title {
  font-size: 1.45rem;
  font-weight: 800;
  color: #ffffff;
  margin: 0 0 8px;
  line-height: 1.25;
}

.node-root-subtitle {
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.8);
  margin: 0 0 12px;
}

.node-meta-counter {
  font-size: 12px;
  font-weight: 700;
  color: #e95420;
}

/* ── Ligne de tronc SVG ── */
.tree-trunk-line {
  width: 3px;
  height: 48px;
  background: #e95420;
  box-shadow: 0 0 8px rgba(233, 84, 32, 0.6);
}

/* ── Conteneur des branches de niveau 1 ── */
.tree-branches-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  width: 100%;
  position: relative;
}

.tree-branch {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
}

.tree-connector-line {
  width: 2px;
  height: 24px;
  background: rgba(255, 255, 255, 0.2);
}

/* ── Nœud de branche (Niveau 1) ── */
.tree-node--branch {
  width: 100%;
  padding: 18px 20px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.25);
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;
  z-index: 4;
}

.tree-node--branch:hover {
  transform: translateY(-2px);
  border-color: rgba(255, 255, 255, 0.3);
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.35);
}

.tree-node--branch.is-selected {
  border-color: #e95420;
  background: rgba(233, 84, 32, 0.12);
  box-shadow: 0 0 0 2px #e95420, 0 14px 32px rgba(0, 0, 0, 0.35);
}

.tree-node--branch.is-highlighted {
  border-color: #10b981;
  box-shadow: 0 0 16px rgba(16, 185, 129, 0.4);
}

.node-header {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.node-icon-wrapper {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
}

.node-tone--red .node-icon-wrapper { background: rgba(239, 68, 68, 0.18); color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.3); }
.node-tone--blue .node-icon-wrapper { background: rgba(59, 130, 246, 0.18); color: #3b82f6; border: 1px solid rgba(59, 130, 246, 0.3); }
.node-tone--green .node-icon-wrapper { background: rgba(16, 185, 129, 0.18); color: #10b981; border: 1px solid rgba(16, 185, 129, 0.3); }
.node-tone--indigo .node-icon-wrapper { background: rgba(99, 102, 241, 0.18); color: #818cf8; border: 1px solid rgba(99, 102, 241, 0.3); }
.node-tone--orange .node-icon-wrapper { background: rgba(233, 84, 32, 0.18); color: #e95420; border: 1px solid rgba(233, 84, 32, 0.3); }

.node-title-group {
  flex: 1;
  min-width: 0;
}

.node-category-tag {
  display: block;
  font-size: 10px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.5);
  margin-bottom: 2px;
}

.node-branch-title {
  font-size: 1.05rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
  line-height: 1.3;
}

.node-toggle-btn {
  background: rgba(255, 255, 255, 0.08);
  border: none;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: #ffffff;
  cursor: pointer;
  transition: background 0.2s;
  flex-shrink: 0;
}

.node-toggle-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}

.toggle-chevron {
  transition: transform 0.25s ease;
}

.chevron-rotate {
  transform: rotate(-90deg);
}

.node-summary {
  font-size: 0.88rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.7);
  margin: 12px 0 0;
}

.node-footer {
  margin-top: 12px;
  display: flex;
  align-items: center;
}

.node-child-count {
  font-size: 11px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.8);
}

/* ── Nœuds enfants (Feuilles de niveau 2) ── */
.tree-children-container {
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 12px;
  margin-top: 12px;
}

.tree-leaf-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

.tree-sub-connector {
  width: 2px;
  height: 12px;
  background: rgba(255, 255, 255, 0.15);
}

.tree-node--leaf {
  width: 100%;
  padding: 14px 16px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid rgba(255, 255, 255, 0.08);
  cursor: pointer;
  transition: all 0.2s ease;
}

.tree-node--leaf:hover {
  transform: translateX(4px);
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.2);
}

.tree-node--leaf.is-selected {
  border-color: #e95420;
  background: rgba(233, 84, 32, 0.14);
}

.tree-node--leaf.is-highlighted {
  border-color: #10b981;
  background: rgba(16, 185, 129, 0.14);
}

.leaf-header {
  display: flex;
  align-items: center;
  gap: 8px;
}

.leaf-icon {
  color: var(--ubuntu-orange, #e95420);
  flex-shrink: 0;
}

.leaf-title {
  font-size: 0.95rem;
  font-weight: 700;
  color: #ffffff;
  flex: 1;
}

.leaf-status-tag {
  font-size: 10px;
  font-weight: 800;
  padding: 2px 7px;
  border-radius: 4px;
  text-transform: uppercase;
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
}

.status--actif, .status--validé, .status--valide, .status--100, .status--complété {
  background: rgba(16, 185, 129, 0.2);
  color: #10b981;
}

.status--automatisé, .status--intégré {
  background: rgba(59, 130, 246, 0.2);
  color: #3b82f6;
}

.leaf-detail {
  font-size: 0.82rem;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.65);
  margin: 6px 0 0 22px;
}

.leaf-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin: 8px 0 0 22px;
}

.leaf-tag-pill {
  font-size: 10px;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.06);
  color: rgba(255, 255, 255, 0.7);
}

/* ── Tiroir d'Inspection Latéral ── */
.tree-inspector-panel {
  position: sticky;
  top: 90px;
  padding: 24px;
  border-radius: 20px;
  background: rgba(25, 14, 32, 0.95);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(16px);
  animation: inspectorSlide 250ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes inspectorSlide {
  from { opacity: 0; transform: translateX(12px); }
  to { opacity: 1; transform: translateX(0); }
}

.inspector-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.inspector-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 800;
  text-transform: uppercase;
  color: #e95420;
}

.inspector-close {
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
  display: grid;
  place-items: center;
}

.inspector-close:hover {
  color: #ffffff;
}

.inspector-tag {
  display: inline-block;
  font-size: 10px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--ubuntu-orange, #e95420);
  margin-bottom: 4px;
}

.inspector-title {
  font-size: 1.25rem;
  font-weight: 800;
  color: #ffffff;
  margin: 0 0 6px;
  line-height: 1.25;
}

.inspector-subtitle {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.65);
  margin: 0 0 16px;
}

.inspector-section {
  margin-top: 16px;
}

.inspector-label {
  display: block;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: rgba(255, 255, 255, 0.5);
  margin-bottom: 6px;
}

.inspector-desc, .inspector-impact {
  font-size: 0.88rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.85);
  margin: 0;
}

.inspector-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.inspector-pill {
  font-size: 11px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(233, 84, 32, 0.15);
  color: #e95420;
  border: 1px solid rgba(233, 84, 32, 0.3);
}

.inspector-sublist {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.inspector-sublist li {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.04);
  color: #ffffff;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.inspector-sublist li:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: translateX(3px);
}

/* ── Mode Clair ── */
html:not([data-theme="dark"]) .tree-toolbar {
  background: #ffffff;
  border-color: rgba(43, 18, 48, 0.08);
  box-shadow: 0 10px 24px rgba(43, 18, 48, 0.06);
}

html:not([data-theme="dark"]) .tree-view-tabs {
  background: #f4edf5;
}

html:not([data-theme="dark"]) .tree-view-tab {
  color: #5d4860;
}

html:not([data-theme="dark"]) .tree-view-tab.active {
  background: #ffffff;
  color: #2b1230;
}

html:not([data-theme="dark"]) .tree-search {
  background: #f8f4f9;
  border-color: rgba(43, 18, 48, 0.1);
}

html:not([data-theme="dark"]) .tree-search input {
  color: #2b1230;
}

html:not([data-theme="dark"]) .tree-tool-btn {
  background: #ffffff;
  border-color: rgba(43, 18, 48, 0.12);
  color: #2b1230;
}

html:not([data-theme="dark"]) .tree-node--root {
  background: #fff4ef;
  border-color: #e95420;
  box-shadow: 0 16px 40px rgba(43, 18, 48, 0.08);
}

html:not([data-theme="dark"]) .node-root-title {
  color: #2b1230;
}

html:not([data-theme="dark"]) .node-root-subtitle {
  color: #5d4860;
}

html:not([data-theme="dark"]) .tree-node--branch {
  background: #ffffff;
  border-color: rgba(43, 18, 48, 0.1);
  box-shadow: 0 8px 20px rgba(43, 18, 48, 0.05);
}

html:not([data-theme="dark"]) .node-branch-title {
  color: #2b1230;
}

html:not([data-theme="dark"]) .node-summary {
  color: #5d4860;
}

html:not([data-theme="dark"]) .tree-node--leaf {
  background: #ffffff;
  border-color: rgba(43, 18, 48, 0.08);
}

html:not([data-theme="dark"]) .leaf-title {
  color: #2b1230;
}

html:not([data-theme="dark"]) .leaf-detail {
  color: #6a536e;
}

html:not([data-theme="dark"]) .tree-inspector-panel {
  background: #ffffff;
  border-color: rgba(43, 18, 48, 0.12);
  box-shadow: 0 16px 40px rgba(43, 18, 48, 0.1);
}

html:not([data-theme="dark"]) .inspector-title {
  color: #2b1230;
}

html:not([data-theme="dark"]) .inspector-desc {
  color: #5d4860;
}

/* ── Responsiveness ── */
@media (max-width: 1024px) {
  .tree-main-layout {
    grid-template-columns: 1fr;
  }
  .tree-inspector-panel {
    position: static;
  }
}

@media (max-width: 768px) {
  .tree-branches-container {
    grid-template-columns: 1fr;
  }
  .tree-root-wrapper {
    min-width: 100%;
  }
}
</style>
