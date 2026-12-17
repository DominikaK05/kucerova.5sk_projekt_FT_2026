import type { Ingredient, RawIngredient } from '@/types/recipe'

// nepravidelné tvary, ktoré sa nedajú zachytiť automaticky: tvar (bez diakritiky) -> základný tvar
const SYNONYMS: Record<string, string> = {
  vajce: 'vajcia',
  vajec: 'vajcia',
  vajicko: 'vajcia',
  vajicka: 'vajcia',
  vajicok: 'vajcia',
  cukru: 'cukor',
  octu: 'ocot',
  chleba: 'chlieb',
  vlociek: 'vlocky',
  soli: 'soľ',
  citróna: 'citrón',
  banány: 'banán',
  pliecko: 'plece',
  zemiak: 'zemiaky'
}

// malé písmená, bez diakritiky, jedna medzera
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function words(text: string): string[] {
  return normalize(text)
    .split(' ')
    .filter(Boolean)
    .map((w) => SYNONYMS[w] ?? w)
}

// dve slová sú rovnaké, ak majú rovnaký začiatok (olivový / olivového, olej / oleja)
function sameWord(a: string, b: string): boolean {
  if (a === b) return true

  const min = Math.min(a.length, b.length)
  if (min < 3 || Math.abs(a.length - b.length) > 3) return false

  let prefix = 0
  while (prefix < min && a[prefix] === b[prefix]) prefix++

  return prefix >= 3 && prefix >= Math.ceil(min * 0.7)
}

// "olivový olej" = "olivového oleja"
export function sameIngredient(a: string, b: string): boolean {
  const wa = words(a)
  const wb = words(b)

  if (wa.length === 0 || wa.length !== wb.length) return false
  return wa.every((w, i) => sameWord(w, wb[i] as string))
}

export function toIngredient(raw: RawIngredient): Ingredient {
  return typeof raw === 'string' ? { name: raw } : raw
}