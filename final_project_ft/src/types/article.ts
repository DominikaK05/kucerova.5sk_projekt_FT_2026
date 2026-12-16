export interface ArticlePhoto {
  src: string
  alt: string
  source?: string
}

// odsek textu alebo fotka s popisom
export type ArticleBlock =
  | { type: 'text'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'list'; ordered?: boolean; items: string[] }
  | ({ type: 'image'; caption?: string } & ArticlePhoto)

export interface Article {
  id: number
  title: string
  excerpt: string
  category: string
  author: string
  date: string
  readTime: number
  cover: ArticlePhoto
  content: ArticleBlock[]
}