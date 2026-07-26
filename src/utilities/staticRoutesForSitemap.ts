export interface StaticSitemapRoute {
  name: string
  fullPath: string
  pageType?: string
  priority?: number | string
  changeFrequency?: string
}

export const staticRoutesForSitemap: StaticSitemapRoute[] = [
  {
    name: 'Search',
    fullPath: '/search',
    pageType: 'Search',
    priority: 0.5,
    changeFrequency: 'monthly',
  },
]