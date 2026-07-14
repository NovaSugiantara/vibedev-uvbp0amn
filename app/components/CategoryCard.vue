<template>
  <article
    :class="[
      'category-card p-5 sm:p-6 transition-transform duration-200',
      category.toneClass,
      ready && 'category-card--ready',
    ]"
  >
    <header class="flex items-start justify-between gap-3 mb-4">
      <div class="flex items-center gap-3 min-w-0">
        <span
          :class="['category-dot shrink-0', ready && 'animate-pulse-dot']"
          aria-hidden="true"
        />
        <div class="min-w-0">
          <h2 class="font-semibold text-base text-stone-900 truncate">
            {{ category.label }}
          </h2>
          <p class="text-sm text-stone-500 truncate">
            {{ category.description }}
          </p>
        </div>
      </div>
      <div class="flex flex-col items-end gap-2 shrink-0">
        <span class="category-badge tabular-nums">
          {{ count }} item<span v-if="count !== 1">s</span>
        </span>
        <span
          class="text-xs font-semibold uppercase tracking-[0.18em]"
          :style="{ color: ready ? 'var(--tone-accent)' : 'var(--page-muted)' }"
        >
          {{ ready ? "Ready" : "Building" }}
        </span>
      </div>
    </header>

    <div class="mb-4 space-y-2">
      <div
        class="flex items-center justify-between gap-2 text-xs text-stone-500"
      >
        <span>Threshold</span>
        <span class="font-medium">3 items</span>
      </div>
      <div class="category-progress" aria-hidden="true">
        <span :style="{ width: `${Math.min((count / 3) * 100, 100)}%` }" />
      </div>
    </div>

    <TransitionGroup name="item" tag="ul" class="space-y-1.5 min-h-8">
      <li
        v-for="item in items"
        :key="item.id"
        class="flex items-center justify-between gap-3 rounded-xl border border-transparent px-3 py-2 bg-white/55 hover:bg-white/80 transition-colors duration-150 group"
      >
        <span class="min-w-0 text-sm font-medium text-stone-800 truncate">{{
          item.name
        }}</span>
        <button
          type="button"
          @click="emit('remove', item.id)"
          :aria-label="`Remove ${item.name}`"
          class="planner-remove opacity-100 sm:opacity-0 sm:group-hover:opacity-100 px-2 py-1 text-xs font-semibold"
        >
          Remove
        </button>
      </li>

      <li
        v-if="items.length === 0"
        key="empty"
        class="rounded-2xl border border-dashed border-stone-200 bg-white/45 px-4 py-4 text-sm text-stone-500"
      >
        <p class="font-medium text-stone-700">Nothing here yet</p>
        <p class="mt-1 text-xs leading-5 text-stone-500">
          Add a piece to start building this load.
        </p>
      </li>
    </TransitionGroup>

    <div
      v-if="!ready && items.length > 0"
      class="mt-4 rounded-2xl border border-dashed border-stone-200 bg-white/35 px-3 py-3"
    >
      <p class="text-xs font-medium text-stone-500">
        {{ 3 - items.length }} more needed for a full load
      </p>
    </div>
    <div
      v-else-if="ready"
      class="mt-4 rounded-2xl border border-transparent px-3 py-3"
      :style="{ background: 'var(--tone-accent-soft)' }"
    >
      <p class="text-xs font-semibold" :style="{ color: 'var(--tone-accent)' }">
        Load ready
      </p>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { Category, LaundryItem } from "~/utils/categories";

const props = defineProps<{
  category: Category;
  items: LaundryItem[];
  count: number;
  ready: boolean;
}>();

const emit = defineEmits<{ remove: [id: string] }>();
</script>

<style scoped>
.item-enter-active {
  transition: all 0.25s ease-out;
}
.item-leave-active {
  transition: all 0.2s ease-in;
}
.item-enter-from {
  opacity: 0;
  transform: translateY(-0.25rem);
}
.item-leave-to {
  opacity: 0;
  transform: translateX(0.5rem);
}
</style>
