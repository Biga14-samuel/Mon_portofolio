<template>
  <section class="content-section" id="realisations" aria-labelledby="realisations-title">
    <!-- Heading -->
    <div class="section-heading">
      <h2 id="realisations-title">Mes réalisations</h2>
    </div>

    <!-- État de chargement (Skeleton style YouTube / Média) -->
    <div v-if="loading" class="cards-grid" aria-label="Chargement des réalisations...">
      <div v-for="n in 3" :key="n" class="skeleton-card" style="border-radius: 20px; overflow: hidden;">
        <!-- Miniature / Thumbnail -->
        <div class="skeleton-img skeleton-shimmer" style="height: 190px; width: 100%;"></div>
        <!-- Contenu -->
        <div class="skeleton-content" style="padding: 20px; gap: 14px;">
          <div style="display: flex; gap: 8px;">
            <div class="skeleton-pill skeleton-shimmer" style="width: 80px; height: 22px;"></div>
            <div class="skeleton-pill skeleton-shimmer" style="width: 60px; height: 22px;"></div>
          </div>
          <div class="skeleton-pill skeleton-shimmer" style="width: 75%; height: 22px;"></div>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            <div class="skeleton-pill skeleton-shimmer" style="width: 100%; height: 14px;"></div>
            <div class="skeleton-pill skeleton-shimmer" style="width: 80%; height: 14px;"></div>
            <div class="skeleton-pill skeleton-shimmer" style="width: 50%; height: 14px;"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Grid -->
    <div v-else-if="items.length" class="realisations-outer" aria-label="Grille des projets">
      <div class="cards-grid">
        <TransitionGroup name="card-reveal" tag="div" class="cards-grid-inner">
          <ProjectCard
            v-for="(item) in visibleItems"
            :key="item.id"
            :item="item"
            :editable="editable"
            :card-size="cardSizeMap.get(item.id) || 'medium'"
            class="realisations-grid__item"
            @edit="$emit('edit', $event)"
            @delete="$emit('delete', $event)"
            @view-case="$emit('view-case', $event)"
          />
        </TransitionGroup>
      </div>

      <!-- Bouton "Voir plus" -->
      <div v-if="hasMore" class="load-more-wrapper" aria-live="polite">
        <button
          class="load-more-btn"
          type="button"
          @click="loadMore"
          :aria-label="`Afficher ${remainingCount} projet${remainingCount > 1 ? 's' : ''} supplémentaire${remainingCount > 1 ? 's' : ''}`"
        >
          <span>Voir plus</span>
          <span class="load-more-count">+{{ remainingCount }}</span>
          <span class="load-more-icon">
            <ChevronDown :size="16" />
          </span>
        </button>
      </div>
    </div>

    <!-- Empty state -->
    <div v-else class="empty-state-card">
      <SearchX class="empty-icon" :size="48" />
      <p>Aucune réalisation publiée pour le moment.</p>
      <button
        v-if="editable"
        class="button primary"
        type="button"
        @click="$emit('add')"
      >
        Ajouter un projet
      </button>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue';
import { SearchX, ChevronDown } from 'lucide-vue-next';
import ProjectCard from './ProjectCard.vue';

const PAGE_SIZE = 6;

const props = defineProps({
  items:    { type: Array,   required: true },
  loading:  { type: Boolean, default: false },
  editable: { type: Boolean, default: false },
});

defineEmits(['edit', 'delete', 'view-case', 'add']);

// Nombre d'items actuellement affichés
const displayedCount = ref(PAGE_SIZE);

// Items visibles selon la pagination front
const visibleItems = computed(() => props.items.slice(0, displayedCount.value));

// Reste-t-il des items à afficher ?
const hasMore = computed(() => displayedCount.value < props.items.length);

// Combien d'items restent cachés ?
const remainingCount = computed(() => props.items.length - displayedCount.value);

// Afficher la tranche suivante
function loadMore() {
  displayedCount.value = Math.min(displayedCount.value + PAGE_SIZE, props.items.length);
}

// Taille des cartes calculée UNE SEULE FOIS (computed map, pas recalculé à chaque render)
const pattern = ['medium', 'small', 'medium', 'large', 'small', 'medium'];
const cardSizeMap = computed(() => {
  const map = new Map();
  props.items.forEach((item, idx) => {
    if (item?.featured) {
      map.set(item.id, 'large');
    } else {
      map.set(item.id, pattern[idx % pattern.length]);
    }
  });
  return map;
});
</script>

<style scoped>
.realisations-grid__item {
  width: 100%;
}

/* Inner wrapper pour TransitionGroup — display:contents pour hériter de la grid parente */
.cards-grid-inner {
  display: contents;
}

.realisations-outer {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* Bouton Voir plus */
.load-more-wrapper {
  display: flex;
  justify-content: center;
  padding-top: 8px;
}

.load-more-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 28px;
  border-radius: 999px;
  border: 1.5px solid var(--outline);
  background: transparent;
  color: var(--text);
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.25s, border-color 0.25s, color 0.25s, transform 0.25s, box-shadow 0.25s;
}

.load-more-btn:hover {
  background: var(--ubuntu-orange-dark, #e95420);
  border-color: var(--ubuntu-orange-dark, #e95420);
  color: #fff;
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(233, 84, 32, 0.28);
}

.load-more-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 26px;
  height: 26px;
  padding: 0 7px;
  border-radius: 999px;
  background: rgba(233, 84, 32, 0.12);
  color: var(--ubuntu-orange-dark, #e95420);
  font-size: 0.78rem;
  font-weight: 700;
  transition: background 0.2s, color 0.2s;
}

.load-more-btn:hover .load-more-count {
  background: rgba(255, 255, 255, 0.2);
  color: #fff;
}

.load-more-icon {
  display: flex;
  align-items: center;
  animation: bounce-y 1.6s ease-in-out infinite;
}

@keyframes bounce-y {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(4px); }
}

/* Animation d'entrée des nouvelles cartes */
.card-reveal-enter-active {
  transition: opacity 0.38s ease, transform 0.38s cubic-bezier(0.23, 1, 0.32, 1);
}
.card-reveal-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

:global([data-theme="dark"]) .load-more-btn {
  border-color: rgba(255, 255, 255, 0.15);
  color: #e2e8f0;
}

:global([data-theme="dark"]) .load-more-btn:hover {
  background: var(--ubuntu-orange-dark, #e95420);
  border-color: var(--ubuntu-orange-dark, #e95420);
  color: #fff;
}
</style>
