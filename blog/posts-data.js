/**
 * RADHIKA BAROT — BLOG CONTENT REGISTRY
 * Maintainable article catalog for filtering, pagination, and future publishing.
 * To publish a new article:
 *   1. Create /blog/<your-slug>.html using an existing article page as a template.
 *   2. Add a new entry object to RADHIKA_BLOG_POSTS below.
 *   3. Add the URL to /sitemap.xml and vite.config.ts.
 */
window.RADHIKA_BLOG_POSTS = [
  {
    slug: 'seo-basics-for-small-businesses',
    url: '/blog/seo-basics-for-small-businesses.html',
    title: "SEO Basics for Small Businesses: A Beginner's Guide",
    excerpt:
      'Learn how search engine optimization helps small businesses improve online visibility and reach potential customers.',
    category: 'SEO',
    filterCategories: ['SEO', 'Website & Analytics'],
    author: 'Radhika Barot',
    datePublished: '2026-12-01',
    dateDisplay: 'December 1, 2026',
    readingTime: '7 min read',
    image: '/assets/images/seo-basics-small-businesses-guide.jpg',
    imageAlt:
      'SEO analytics dashboard and keyword research workspace illustrating SEO basics for small businesses',
    featured: true,
  },
  {
    slug: 'google-business-profile-optimization-tips',
    url: '/blog/google-business-profile-optimization-tips.html',
    title: 'Google Business Profile Optimization Tips for Local SEO',
    excerpt:
      'Discover practical ways to optimize your Google Business Profile and improve your local online presence.',
    category: 'Local SEO',
    filterCategories: ['Local SEO', 'SEO'],
    author: 'Radhika Barot',
    datePublished: '2026-12-01',
    dateDisplay: 'December 1, 2026',
    readingTime: '6 min read',
    image: '/assets/images/google-business-profile-local-seo-tips.jpg',
    imageAlt:
      'Local search map optimization workspace showing Google Business Profile fields and local SEO structure',
    featured: true,
  },
  {
    slug: 'google-ads-vs-meta-ads',
    url: '/blog/google-ads-vs-meta-ads.html',
    title: 'Google Ads vs Meta Ads: Which Is Right for Your Business?',
    excerpt:
      'Understand the differences between Google Ads and Meta Ads and how to choose the right advertising platform for your business goals.',
    category: 'Paid Advertising',
    filterCategories: ['Google Ads', 'Meta Ads'],
    author: 'Radhika Barot',
    datePublished: '2026-12-01',
    dateDisplay: 'December 1, 2026',
    readingTime: '7 min read',
    image: '/assets/images/google-ads-vs-meta-ads-comparison.jpg',
    imageAlt:
      'Digital advertising comparison dashboard contrasting Google Ads search intent metrics and Meta Ads audience targeting',
    featured: true,
  },
];
