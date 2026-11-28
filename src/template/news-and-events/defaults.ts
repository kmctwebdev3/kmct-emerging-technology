import type { NewsAndEventsPageData } from './types'

const networkHeroFallback = '/assets/about/about-hero-fallback.png'

export const DEFAULT_NEWS_EVENTS_CATEGORIES = [
  { id: 'cat-all', title: 'All Events', slug: '' },
  { id: 'cat-tech', title: 'Tech Fest', slug: 'tech-fest' },
  { id: 'cat-cultural', title: 'Cultural', slug: 'cultural' },
  { id: 'cat-sports', title: 'Sports', slug: 'sports' },
  { id: 'cat-academic', title: 'Academic', slug: 'academic' },
]

export const DEFAULT_NEWS_EVENTS_ITEMS = [
  {
    id: 'event-1',
    slug: 'national-tech-symposium-2024',
    title: 'National Tech Symposium: Emerging Technologies in Engineering',
    date: '2024-11-15T09:30:00.000Z',
    category: { title: 'Tech Fest' },
    type: 'event',
    location: 'Main Auditorium, KMCT CE',
    eventTime: '9:30 AM - 4:30 PM',
    coverImage: '/assets/department/cse-event-clinai.jpg',
    excerpt: 'A flagship technical conclave bringing together prominent industry leaders, researchers, and innovators.',
  },
  {
    id: 'event-2',
    slug: 'annual-sports-meet-2024',
    title: 'Inter-College Annual Sports Meet & Athletic Championship',
    date: '2024-11-28T08:00:00.000Z',
    category: { title: 'Sports' },
    type: 'event',
    location: 'KMCT Stadium Grounds',
    eventTime: '8:00 AM onwards',
    coverImage: '/assets/department/cse-event-hackathon.jpg',
    excerpt: 'Three days of spirited athletic competition, games, and team sports featuring colleges across the state.',
  },
  {
    id: 'event-3',
    slug: 'international-conference-sustainable-computing',
    title: 'International Conference on Sustainable Computing and AI Systems',
    date: '2024-12-10T10:00:00.000Z',
    category: { title: 'Academic' },
    type: 'event',
    location: 'Seminar Hall 1',
    eventTime: '10:00 AM - 5:00 PM',
    coverImage: '/assets/rnd/rnd-overview.jpg',
    excerpt: 'Showcasing peer-reviewed research papers and keynote addresses on energy-efficient computing architectures.',
  },
]

export const newsAndEventsDefaults: NewsAndEventsPageData = {
  hero: {
    title: 'Discover News and Events',
    description:
      'Explore expert articles, student success stories, industry trends, and academic insights to stay informed and inspired.',
    backgroundImage: networkHeroFallback,
    imageAlt: 'News and Events Hero Background',
  },
  grid: {
    eyebrow: '',
    title: 'Essence Culture',
  },
  visibility: {
    hero: true,
    grid: true,
  },
}
