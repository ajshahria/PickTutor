import { request } from '@/lib/api';
import { siteUrl } from '@/lib/site';

export const revalidate = 86400;

async function tutorSlugs() {
  const slugs = [];
  for (let page = 1, pages = 1; page <= pages; page += 1) {
    const result = await request(`/tutors?page=${page}`, { next: { revalidate } });
    slugs.push(...result.tutors.map((tutor) => tutor.slug));
    pages = result.pages;
  }
  return slugs;
}

export default async function sitemap() {
  const pages = ['', '/tutors', '/how-it-works', '/faq', '/about', '/privacy', '/terms'];
  // The fixed pages are still listed when the API is not reachable.
  const slugs = await tutorSlugs().catch(() => []);
  return [...pages, ...slugs.map((slug) => `/tutors/${slug}`)].map((path) => ({ url: `${siteUrl}${path}` }));
}
