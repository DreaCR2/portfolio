import { getCollection } from 'astro:content';

/**
 * Case studies that are allowed on the site.
 * In the published site, only ones with `publicTestConfirmed: true` appear.
 * While previewing locally (npm run dev), unconfirmed ones show with a warning.
 */
export async function getVisibleCaseStudies() {
  const all = await getCollection('case-studies');
  return all
    .filter((cs) => cs.data.publicTestConfirmed || import.meta.env.DEV)
    .sort((a, b) => a.data.order - b.data.order);
}
