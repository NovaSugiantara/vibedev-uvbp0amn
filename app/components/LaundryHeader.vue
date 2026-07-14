<template>
  <header
    class="sticky top-0 z-20 border-b border-white/50 bg-[rgba(255,250,243,0.72)] backdrop-blur-xl"
  >
    <div
      class="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8"
    >
      <div class="min-w-0">
        <p class="planner-kicker">Laundry Load Planner</p>
        <h1
          class="planner-heading mt-1 text-2xl font-semibold text-stone-900 sm:text-3xl"
        >
          Sort the pile before it sort you.
        </h1>
      </div>

      <div
        class="flex flex-col items-start gap-3 sm:flex-row sm:items-center"
        aria-live="polite"
      >
        <span class="planner-chip">
          <strong>{{ total }}</strong>
          <span>items</span>
        </span>
        <span class="planner-chip">
          <strong>{{ ready }}</strong>
          <span>loads ready</span>
        </span>
        <button
          type="button"
          :disabled="!hasAny"
          @click="emit('clear')"
          class="planner-clear"
        >
          Clear Done
        </button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
defineProps<{ total: number; ready: number; hasAny: boolean }>();
const emit = defineEmits<{ clear: [] }>();
</script>
