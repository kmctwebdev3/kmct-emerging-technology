import type { BlogPageData } from './types'
const networkHeroFallback = '/assets/about/about-hero-fallback.png'
export const DEFAULT_BLOG_POSTS = [
  {
    id: 'post-1',
    slug: 'ai-transforming-modern-engineering',
    title: 'How AI and Machine Learning are Transforming Engineering Education',
    excerpt:
      'Explore how cutting-edge AI curricula and hands-on lab projects prepare our students to engineer next-generation intelligent solutions.',
    category: { title: 'Technology' },
    publishedAt: '2024-10-15T10:00:00.000Z',
    coverImage: '/assets/department/cse-event-clinai.jpg',
  },
  {
    id: 'post-2',
    slug: 'sustainable-campus-initiatives',
    title: 'Driving Sustainable Innovation Across Campus and Local Communities',
    excerpt:
      'From solar-powered engineering labs to green robotics, discover the sustainability initiatives spearheaded by our faculty and students.',
    category: { title: 'Innovation' },
    publishedAt: '2024-10-02T12:30:00.000Z',
    coverImage: '/assets/rnd/rnd-overview.jpg',
  },
  {
    id: 'post-3',
    slug: 'industry-partnerships-shaping-careers',
    title: 'Fostering Industry-Ready Graduates Through Strategic Partnerships',
    excerpt:
      'Our collaborative programs and corporate mentorship connect students with real-world challenges and top industry recruiters.',
    category: { title: 'Campus Life' },
    publishedAt: '2024-09-20T09:15:00.000Z',
    coverImage: '/assets/about/about-intro.jpg',
  },
]

export const DEFAULT_BLOG_CATEGORIES = [
  { id: 'cat-tech', title: 'Technology', slug: 'technology' },
  { id: 'cat-innov', title: 'Innovation', slug: 'innovation' },
  { id: 'cat-campus', title: 'Campus Life', slug: 'campus-life' },
]

export const blogDefaults: BlogPageData = {
  visibility: {
    hero: true,
    grid: true,
    cta: true,
  },
  hero: {
    title: 'Insights & Blogs',
    description:
      'Explore expert articles, student success stories, industry trends, and academic insights to stay informed and inspired.',
    backgroundImage: networkHeroFallback,
    imageAlt: 'Blog Hero Background',
  },
  grid: {
    eyebrow: '',
    title: 'Latest Insights',
  },
  cta: {
    title: 'Turn Your Ideas To Successfull Ventures',
    description:
      'Join the KIIC ecosystem today and gain access to the resources, mentorship, and funding you need to scale globally.',
    buttonLabel: 'Apply NOW',
    buttonLink: '/contact',
  },
}
