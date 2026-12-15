import { ref, computed, watch } from 'vue'

// zobrazí zoznam po dávkach a tlačidlom "Zobraziť ďalšie" ukáže ďalšie
export function useShowMore<T>(source: () => T[], pageSize = 12) {
  const count = ref(pageSize)

  const visible = computed(() => source().slice(0, count.value))
  const remaining = computed(() => Math.max(source().length - count.value, 0))
  const hasMore = computed(() => remaining.value > 0)

  function showMore() {
    count.value += pageSize
  }

  // pri zmene filtrov sa začína odznova
  watch(source, () => {
    count.value = pageSize
  })

  return { visible, hasMore, remaining, showMore }
}