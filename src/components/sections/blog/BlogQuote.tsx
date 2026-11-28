
export interface BlogQuoteProps {
  quote?: {
    title?: string | null
    text?: string | null
  } | null
  className?: string
}

export function BlogQuote({ quote, className = '' }: BlogQuoteProps) {
  if (!quote?.text || !quote.text.trim()) {
    return null
  }

  const title = quote.title?.trim() || 'REMEMBER'

  return (
    <aside
      className={`relative mt-10 md:mt-12 bg-secondary border-l-4 border-primary rounded-r-2xl p-6 md:p-8 transition-colors ${className}`}
      aria-label={title}
    >
      <span className="block text-sm md:text-base font-bold tracking-[0.2em] uppercase text-primary mb-2.5">
        {title}
      </span>
      <p className="text-primary italic text-xs md:text-sm leading-relaxed font-normal whitespace-pre-line m-0">
        {quote.text}
      </p>
    </aside>
  )
}

export default BlogQuote
