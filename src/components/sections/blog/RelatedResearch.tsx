import Link from 'next/link'
import Image from 'next/image'

export function RelatedResearch({ posts }: { posts: any[] }) {
  if (!posts || posts.length === 0) return null

  return (
    <div>
      <h3 className="text-xs font-bold text-gradient w-fit tracking-wider uppercase mb-4">
        Related Research
      </h3>
      <div className="space-y-4">
        {posts.map((post) => {
          const dateStr = post.publishedAt
            ? new Date(post.publishedAt).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })
            : ''
          const coverUrl = post.coverImage?.url || ''

          return (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group flex gap-4 items-start hover:bg-gray-50 p-2 -mx-2 rounded-lg transition-colors"
            >
              {coverUrl && (
                <div className="relative w-16 h-16 rounded-md overflow-hidden shrink-0 bg-gray-100">
                  <Image
                    src={coverUrl}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              )}
              <div>
                <h4 className="text-sm font-bold text-dark leading-snug group-hover:text-brand-primary transition-colors line-clamp-2">
                  {post.title}
                </h4>
                {dateStr && (
                  <span className="text-[11px] text-muted mt-1 block">
                    {dateStr}
                  </span>
                )}
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
