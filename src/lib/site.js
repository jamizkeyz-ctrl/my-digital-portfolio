// Central site settings. NEXT_PUBLIC_SITE_URL (set in Vercel) is the live address
// used for links, the sitemap and social previews.
export const siteConfig = {
  name: 'James',
  title: 'James | Full-Stack Developer · FlowStack Digital Labs',
  business: 'FlowStack Digital Labs',
  location: 'Ilorin, Kwara, Nigeria',
  description:
    'Full-stack developer and founder of FlowStack Digital Labs, building scalable web apps, POS and inventory systems, payment integrations and AI-enabled tools with React, Next.js, Node.js and Supabase.',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, ''),
  email: 'attehjames88@gmail.com',
  github: 'https://github.com/jamizkeyz-ctrl',
  linkedin: 'https://www.linkedin.com/in/james-atteh-dev/',
};
