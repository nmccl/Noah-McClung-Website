const WORDS_PER_MINUTE = 220

export function readingTime(markdown: string): string {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length
  const minutes = Math.max(1, Math.round(words / WORDS_PER_MINUTE))
  return `${minutes} min read`
}

export const formatDate = (date: string, month: 'short' | 'long' = 'short') =>
  new Date(date + 'T00:00:00').toLocaleDateString('en-US', { month, day: 'numeric', year: 'numeric' })
