import { en } from './en'
import { ja } from './ja'
import type { CityId, EditionId } from '../data/editions'

export type Lang = 'ja' | 'en'
export const langs: Lang[] = ['ja', 'en']

export type Text = {
  /** The language's own name, shown on the switch that leads to it. */
  language: string
  description: string
  /** A file in public/. */
  ogImage: string
  nav: { label: string; how: string; compare: string; pause: string; play: string }
  intro: string
  github: string
  editions: Record<
    EditionId,
    {
      title: string
      lead: string
      action: string
      points: { title: string; body: string }[]
      alt: string
    }
  >
  /** Paragraphs marked as HTML may hold links and code. */
  localMusic: { title: string; body: string[] /* HTML */ }
  build: { title: string; note: string /* HTML */ }
  how: {
    title: string
    body: string[]
    videoAlt: string
    chartAlt: string
    low: string
    high: string
  }
  compare: {
    title: string
    label: string
    /** A label, then one value per edition. */
    rows: [string, string, string, string][]
  }
  cities: { title: string; body: string; names: Record<CityId, string> }
  vj: { title: string; body: string[] }
  credits: { title: string; body: string /* HTML */ }[]
}

export const texts: Record<Lang, Text> = { ja, en }

/** Japanese lives at the root and English under /en/. */
export const pathOf = (lang: Lang) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${lang === 'ja' ? '' : `${lang}/`}`
