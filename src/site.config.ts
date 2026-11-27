// One place for your personal details. Edit these and every page updates.
export const site = {
  name: 'Your Name',
  title: 'Product Designer',
  tagline: 'I design clear, useful products where UX, engineering, and business goals meet.',
  location: 'City, Country',
  // Use a personal address, never a work one.
  email: 'you@example.com',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'GitHub', href: 'https://github.com/dreacr2' },
  ],
};

/** Build a link that works under the GitHub Pages base path (/portfolio). */
export function url(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}
