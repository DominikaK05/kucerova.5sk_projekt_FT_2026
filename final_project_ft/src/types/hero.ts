import type { RouteLocationRaw } from 'vue-router'

export interface HeroSlide {
  id: string
  kicker?: string
  title: string
  text: string
  image?: string
  imageAlt?: string
  to: RouteLocationRaw
  button: string
}