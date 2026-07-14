<template>
  <div class="planner-shell min-h-screen">
    <NuxtRouteAnnouncer />

    <LaundryHeader
      :total="totalItems"
      :ready="readyCount"
      :has-any="hasAnyReady"
      @clear="clearReady"
    />

    <main class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <section
        class="grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(19rem,0.75fr)]"
      >
        <article class="planner-surface rounded-[2rem] p-6 sm:p-8 lg:p-10">
          <p class="planner-kicker">Single-page planner</p>
          <h2
            class="planner-heading mt-3 max-w-3xl text-4xl leading-[0.96] text-stone-950 sm:text-5xl lg:text-6xl"
          >
            Group the chaos, count the loads, and send the ready ones all at
            once.
          </h2>
          <p
            class="mt-5 max-w-2xl text-base leading-7 text-stone-600 sm:text-lg"
          >
            Add pieces to whites, lights, darks, delicates, or heavy-duty. Any
            category with three or more items becomes ready, and the header
            keeps the total and ready counts in view.
          </p>

          <div class="mt-6 flex flex-wrap gap-3">
            <span class="planner-chip">Ready at <strong>3</strong></span>
            <span class="planner-chip"
              >Saved in <strong>localStorage</strong></span
            >
            <span class="planner-chip">No backend</span>
          </div>
        </article>

        <aside class="planner-surface rounded-[2rem] p-6 sm:p-8">
          <p class="planner-kicker">How it works</p>
          <ol class="mt-4 space-y-4 text-sm leading-6 text-stone-600">
            <li class="rounded-2xl bg-white/60 p-4 shadow-sm">
              <strong class="block text-stone-900">1. Add an item.</strong>
              Name it, pick a wash category, and keep it moving.
            </li>
            <li class="rounded-2xl bg-white/60 p-4 shadow-sm">
              <strong class="block text-stone-900"
                >2. Watch the load fill.</strong
              >
              Each card shows its count, progress, and whether it is ready.
            </li>
            <li class="rounded-2xl bg-white/60 p-4 shadow-sm">
              <strong class="block text-stone-900"
                >3. Clear the done groups.</strong
              >
              One button removes every group that hit the threshold.
            </li>
          </ol>
        </aside>
      </section>

      <section class="mt-6">
        <AddItemForm @add="handleAdd" />
      </section>

      <section class="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <div class="md:col-span-2 xl:col-span-3 flex items-center justify-between gap-3 px-1">
          <div>
            <p class="planner-kicker">Loads by category</p>
            <h3 class="planner-heading mt-2 text-2xl text-stone-900">
              Five groups, one clear pass.
            </h3>
          </div>
          <p class="hidden text-sm text-stone-500 md:block">
            Each card turns ready at three items.
          </p>
        </div>
        <CategoryCard
          v-for="group in groupedCategories"
          :key="group.category.id"
          :category="group.category"
          :items="group.items"
          :count="group.count"
          :ready="group.ready"
          @remove="removeItem"
        />
      </section>

      <section
        v-if="totalItems === 0"
        class="mt-6 planner-surface rounded-[2rem] p-6 sm:p-8"
      >
        <p class="planner-kicker">Empty load</p>
        <h3 class="planner-heading mt-3 text-2xl text-stone-900">
          Start with a first piece.
        </h3>
        <p class="mt-3 max-w-2xl text-sm leading-6 text-stone-600">
          This board stays in sync as you add items. Once any category reaches
          three, that card shifts to ready and the header counts it as a load
          you can clear.
        </p>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { CATEGORIES } from "~/utils/categories";

const {
  getItems,
  countBy,
  isReady,
  addItem,
  removeItem,
  clearReady,
  totalItems,
  readyCount,
  hasAnyReady,
} = useLaundry();

useHead({
  title: "Laundry Load Planner",
  meta: [
    {
      name: "description",
      content:
        "Plan laundry loads by category, track readiness, and clear finished groups in one single-page app.",
    },
  ],
});

const groupedCategories = computed(() =>
  CATEGORIES.map((category) => ({
    category,
    items: getItems(category.id),
    count: countBy(category.id),
    ready: isReady(category.id),
  })),
);

function handleAdd(
  name: string,
  categoryId: (typeof CATEGORIES)[number]["id"],
) {
  addItem(name, categoryId);
}
</script>
