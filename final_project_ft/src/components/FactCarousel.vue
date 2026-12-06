<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import type { Fact } from '@/types/fact'

const props = defineProps<{
  facts: Fact[]
  interval?: number
}>()

const index = ref(0)
const paused = ref(false)
let timer: ReturnType<typeof setInterval> | undefined

const current = computed(() => props.facts[index.value])

function next() {
  index.value = (index.value + 1) % props.facts.length
}

function stop() {
  if (timer) clearInterval(timer)
}

function start() {
  stop()
  timer = setInterval(() => {
    if (!paused.value) next()
  }, props.interval ?? 7000)
}

// po kliknutí na bodku sa odpočet začne odznova
function goTo(i: number) {
  index.value = i
  start()
}

onMounted(start)
onBeforeUnmount(stop)
</script>

<template>
  <section
    v-if="current"
    class="facts"
    @mouseenter="paused = true"
    @mouseleave="paused = false"
  >
    <div class="facts-body" aria-live="polite">
      <Transition name="fact-fade" mode="out-in">
        <figure :key="index" class="fact">
          <blockquote class="fact-text" :class="{ 'fact-quote': current.author }">
            <template v-if="current.author">„{{ current.text }}“</template>
            <template v-else>
              <strong class="fact-intro">Vedeli ste, že</strong> {{ current.text }}
            </template>
          </blockquote>

          <figcaption v-if="current.author" class="fact-author">
            – {{ current.author }}<template v-if="current.profession">, {{ current.profession }}</template>
          </figcaption>
        </figure>
      </Transition>
    </div>

    <div class="facts-dots">
      <button
        v-for="i in facts.length"
        :key="i"
        class="facts-dot"
        :class="{ active: i - 1 === index }"
        :aria-label="`Zobraziť ${i}`"
        @click="goTo(i - 1)"
      ></button>
    </div>
  </section>
</template>