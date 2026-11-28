import Link from 'next/link'
import { OptimizedImage } from '@/components/ui/image/OptimizedImage'

export function BlogCard({ post }: { post: any }) {
  const categoryTitle = typeof post.category === 'object' ? post.category?.title : 'News'
  const dateStr = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : 'Oct 22, 2024'

  return (
    <Link href={`/blog/${post.slug}`} className="group flex flex-col bg-white overflow-hidden transition-all duration-300">
      <div className="relative w-full aspect-video overflow-hidden bg-gray-100">
        <OptimizedImage
          src={post.coverImage || '/placeholder.jpg'}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="pt-5 flex flex-col grow">
        <span className="text-primary text-[10px] font-bold uppercase tracking-widest mb-2">
          {categoryTitle}
        </span>
        <h3 className="text-[17px] font-bold text-dark mb-2 leading-snug group-hover:text-primary transition-colors line-clamp-2">
          {post.title}
        </h3>
        <p className="text-muted text-[13px] leading-relaxed line-clamp-2 mb-4 grow">
          {post.excerpt}
        </p>
        <div className="mt-auto text-muted text-[11px]">
          {dateStr}
        </div>
      </div>
    </Link>
  )
}

