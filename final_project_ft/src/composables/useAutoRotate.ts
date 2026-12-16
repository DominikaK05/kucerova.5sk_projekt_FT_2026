import { ref, onMounted, onBeforeUnmount } from 'vue'

export function useAutoRotate(count: () => number, interval = 6000) {
  const index = ref(0)
  const paused = ref(false)
  let timer: ReturnType<typeof setInterval> | undefined

  function next() {
    const total = count()
    if (total > 0) index.value = (index.value + 1) % total
  }

  function stop() {
    if (timer) clearInterval(timer)
  }

  function start() {
    stop()
    timer = setInterval(() => {
      if (!paused.value) next()
    }, interval)
  }

  // po ručnom prepnutí sa odpočet začne odznova
  function goTo(i: number) {
    index.value = i
    start()
  }

  onMounted(start)
  onBeforeUnmount(stop)

  return { index, paused, next, goTo }
}