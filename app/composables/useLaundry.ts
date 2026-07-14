import { computed, ref, watchEffect } from 'vue'
import type { CategoryId, LaundryItem } from '~/utils/categories'
import { CATEGORIES, READY_THRESHOLD, uid } from '~/utils/categories'

const STORAGE_KEY = 'laundry-planner-v1'

function readStoredItems(): LaundryItem[] {
  if (!import.meta.client) return []

  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []

    const parsed = JSON.parse(raw)
    return Array.isArray(parsed)
      ? parsed.filter(item => item && typeof item.id === 'string' && typeof item.name === 'string' && typeof item.category === 'string')
      : []
  } catch {
    return []
  }
}

const items = import.meta.client
  ? ref<LaundryItem[]>(readStoredItems())
  : ref<LaundryItem[]>([])

if (import.meta.client) {
  watchEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value))
    } catch {
      // Ignore storage failures and keep the UI functional.
    }
  })
}

export function useLaundry() {
  function getItems(cat: CategoryId): LaundryItem[] {
    return items.value.filter(i => i.category === cat)
  }

  function countBy(cat: CategoryId): number {
    return items.value.filter(i => i.category === cat).length
  }

  function isReady(cat: CategoryId): boolean {
    return countBy(cat) >= READY_THRESHOLD
  }

  function addItem(name: string, category: CategoryId): boolean {
    const trimmed = name.trim()
    if (!trimmed) return false
    items.value.push({ id: uid(), name: trimmed, category })
    return true
  }

  function removeItem(id: string): void {
    items.value = items.value.filter(i => i.id !== id)
  }

  function clearReady(): void {
    const readyIds = new Set<CategoryId>(
      CATEGORIES.filter(c => isReady(c.id)).map(c => c.id)
    )
    if (readyIds.size === 0) return
    items.value = items.value.filter(i => !readyIds.has(i.category))
  }

  const totalItems = computed(() => items.value.length)

  const readyCount = computed(() =>
    CATEGORIES.filter(c => isReady(c.id)).length
  )

  const hasAnyReady = computed(() => readyCount.value > 0)

  return {
    items,
    categories: CATEGORIES,
    getItems,
    countBy,
    isReady,
    addItem,
    removeItem,
    clearReady,
    totalItems,
    readyCount,
    hasAnyReady,
  }
}
