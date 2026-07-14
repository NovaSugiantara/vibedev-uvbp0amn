<template>
  <form
    @submit.prevent="submit"
    class="planner-surface rounded-[2rem] p-5 sm:p-6 lg:p-7"
  >
    <div class="flex flex-col gap-5">
      <div class="flex items-start justify-between gap-4">
        <div>
          <p class="planner-kicker">Add to a load</p>
          <h2 class="mt-2 text-2xl font-semibold tracking-tight">
            Drop in one more item.
          </h2>
          <p class="mt-2 text-sm leading-6 text-stone-600 max-w-xl">
            Pick a category, name the piece, and keep building until the group
            is ready.
          </p>
        </div>
        <span
          class="hidden rounded-full border border-stone-200 bg-white/70 px-3 py-1 text-xs font-semibold text-stone-500 sm:inline-flex"
        >
          Ready at 3
        </span>
      </div>

      <div
        class="grid gap-3 lg:grid-cols-[minmax(0,1.3fr)_minmax(13rem,0.75fr)_auto] lg:items-end"
      >
        <label class="sr-only" for="item-name">Item name</label>
        <input
          id="item-name"
          ref="inputRef"
          v-model.trim="name"
          type="text"
          placeholder="Add a clothing item..."
          class="planner-input"
        />

        <label class="sr-only" for="item-category">Category</label>
        <select id="item-category" v-model="category" class="planner-select">
          <option v-for="c in categories" :key="c.id" :value="c.id">
            {{ c.label }}
          </option>
        </select>

        <button type="submit" :disabled="!name" class="planner-button">
          Add
        </button>
      </div>
    </div>
  </form>
</template>

<script setup lang="ts">
import type { CategoryId } from "~/utils/categories";
import { CATEGORIES } from "~/utils/categories";

const emit = defineEmits<{ add: [name: string, category: CategoryId] }>();
const categories = CATEGORIES;

const name = ref("");
const category = ref<CategoryId>(CATEGORIES[0].id);
const inputRef = ref<HTMLInputElement>();

function submit() {
  if (!name.value.trim()) return;
  emit("add", name.value, category.value);
  name.value = "";
  inputRef.value?.focus();
}

onMounted(() => inputRef.value?.focus());
</script>
