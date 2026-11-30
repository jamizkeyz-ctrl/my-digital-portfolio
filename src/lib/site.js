// Central site settings. Set NEXT_PUBLIC_SITE_URL in Netlify to your live domain
// (e.g. https://james-dev.netlify.app) so links, the sitemap and social previews use it.
export const siteConfig = {
  name: 'James',
  title: 'James | Full-Stack Software Developer',
  description:
    'Full-stack software developer building scalable web apps, POS and inventory systems, payment integrations and AI-enabled tools with React, Next.js, Node.js and Supabase.',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, ''),
  email: 'attehjames88@gmail.com',
  github: 'https://github.com/jamizkeyz-ctrl',
  linkedin: 'https://www.linkedin.com/in/james-atteh-dev/',
};
