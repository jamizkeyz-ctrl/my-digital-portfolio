import Link from 'next/link';
import ContactForm from '@/components/ContactForm';
import { getAllPosts } from '@/lib/posts';
import { siteConfig } from '@/lib/site';
import { 
  ArrowRight, Code, Layout, Server, Database, 
  Palette, CreditCard, FileText, Bot, ExternalLink, Mail, Globe, FolderGit2,
  Sparkles, ScanLine, DollarSign, FileCheck
} from 'lucide-react';

export default function HomePage() {
  const posts = getAllPosts();

  const allProjects = [
    {
      title: 'PulseFlow AEO',
      badge: 'AI & LLM Analytics',
      highlight: 'LLM Scoring Engine',
      icon: Sparkles,
      description:
        'An Answer Engine Optimization (AEO) and visibility platform designed to analyze, score, and optimize web content for generative AI search engines and LLM indexing pipelines.',
      tags: ['Next.js', 'TypeScript', 'FastAPI', 'OpenAI API', 'Tailwind CSS', 'PostgreSQL'],
      liveUrl: 'https://www.pulseflowaeo.com/',
      githubUrl: '', // add repo link when public
    },
    {
      title: 'LearnFlow',
      badge: 'EdTech Platform',
      highlight: 'Interactive Telemetry',
      icon: Layout,
      description:
        'An interactive learning management system featuring personalized roadmaps, integrated code execution sandboxes, automated assessments, and student progress telemetry.',
      tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Redis', 'Tailwind CSS'],
      liveUrl: '', // add live link when deployed
      githubUrl: '', // add repo link when public
    },
    {
      title: 'ScanFlow POS',
      badge: 'Retail & Inventory',
      highlight: 'Barcode POS',
      icon: ScanLine,
      description:
        'A multi-store point-of-sale and barcode inventory system with separate cashier and admin roles, fast barcode checkout, stock tracking and sales reporting for retail businesses.',
      tags: ['Next.js', 'Supabase', 'PostgreSQL', 'Barcode Scanning', 'Tailwind CSS'],
      liveUrl: 'https://scanflow-nine.vercel.app/',
      githubUrl: '', // add repo link when public
    },
    {
      title: 'BudgetFlow',
      badge: 'FinTech Platform',
      highlight: 'Paystack Integrated',
      icon: DollarSign,
      description:
        'A multi-currency expense tracker for freelancers and founders: log spending in USD, GBP or NGN, normalise totals with live exchange rates, sync data across devices with Supabase, and upgrade to Premium via Paystack.',
      tags: ['React', 'TypeScript', 'Vite', 'Supabase', 'Paystack', 'Tailwind CSS'],
      liveUrl: 'https://budgetflow-finance.vercel.app/',
      githubUrl: '', // add repo link when public
    },
    {
      title: 'PDF to Word Converter',
      badge: 'Client-Side Utility',
      highlight: '100% In-Browser Memory',
      icon: FileCheck,
      description:
        'A client-side web utility that parses and reconstructs complex PDF layout trees directly into formatted, editable Word (.docx) documents with zero server data storage required.',
      tags: ['JavaScript', 'PDF.js', 'docx.js', 'HTML5 Web Workers', 'Tailwind CSS'],
      liveUrl: '', // add live link when deployed
      githubUrl: '', // add repo link when public
    },
  ];

  return (
    <main className="max-w-5xl mx-auto px-6 pt-28 space-y-28">
      {/* Hero Section */}
      <section id="about" className="py-12 space-y-6">
        <span className="inline-block text-brand-400 font-mono text-sm tracking-widest uppercase">
          Full-Stack Developer · Founder, {siteConfig.business}
        </span>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
          Building scalable web applications &amp; intelligent software systems.
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl leading-relaxed">
          I craft high-performance web products, database architectures, client-side tools, and AI-enabled software systems with modern technologies like React, Next.js, Node.js, and Supabase.
        </p>

        {/* Impact Highlights */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2 max-w-xl">
          <div className="p-3.5 bg-slate-900/60 border border-slate-800 rounded-xl">
            <span className="text-2xl font-bold text-brand-400">5+</span>
            <p className="text-xs text-slate-400 mt-0.5">Production Projects</p>
          </div>
          <div className="p-3.5 bg-slate-900/60 border border-slate-800 rounded-xl">
            <span className="text-2xl font-bold text-brand-400">POS</span>
            <p className="text-xs text-slate-400 mt-0.5">Retail &amp; Inventory Systems</p>
          </div>
          <div className="p-3.5 bg-slate-900/60 border border-slate-800 rounded-xl col-span-2 sm:col-span-1">
            <span className="text-2xl font-bold text-brand-400">Full Stack</span>
            <p className="text-xs text-slate-400 mt-0.5">Architecture &amp; APIs</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 pt-4">
          <a href="#projects" className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-400 text-slate-950 font-semibold px-6 py-3 rounded-lg transition-all shadow-lg shadow-brand-500/10">
            View Projects <ArrowRight className="w-4 h-4" />
          </a>
          <a href="#contact" className="inline-flex items-center gap-2 border border-slate-700 hover:border-slate-500 text-slate-300 px-6 py-3 rounded-lg transition-all">
            Contact Me
          </a>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Technical Skills</h2>
          <p className="text-slate-400 text-sm">Tools and technologies I use to build robust products.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {[
            { icon: Code, label: 'JavaScript (ES6+)' },
            { icon: Layout, label: 'React / Next.js' },
            { icon: Server, label: 'Node.js & Express' },
            { icon: Database, label: 'Supabase & PostgreSQL' },
            { icon: Palette, label: 'Tailwind CSS' },
            { icon: CreditCard, label: 'Payment APIs (Paystack)' },
            { icon: FileText, label: 'PDF & Doc Utilities' },
            { icon: Bot, label: 'AI & LLM Integration' }
          ].map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div key={index} className="bg-slate-900 border border-slate-800/80 rounded-xl p-4 flex items-center gap-3">
                <Icon className="text-brand-400 w-5 h-5" />
                <span className="font-medium text-slate-200 text-sm">{skill.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Projects Section (All 5 Projects) */}
      <section id="projects" className="space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Featured Projects</h2>
          <p className="text-slate-400 text-sm">A selection of web applications, AI utilities, and full-stack software I&apos;ve built.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {allProjects.map((project, idx) => {
            const IconComponent = project.icon;
            return (
              <div
                key={project.title}
                className="group relative flex flex-col justify-between bg-slate-900/60 border border-slate-800 hover:border-brand-500/50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-500/5"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 bg-slate-800 border border-slate-700/60 rounded-xl text-brand-400 group-hover:scale-105 transition-transform">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono text-brand-400 bg-brand-500/10 px-2.5 py-1 rounded-full border border-brand-500/20">
                      {project.highlight}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-brand-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        className="text-[10px] font-mono bg-slate-950 text-brand-300/80 px-2 py-0.5 rounded border border-slate-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {(project.githubUrl || project.liveUrl) && (
                  <div className="flex items-center gap-3">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
                      >
                        <FolderGit2 className="w-3.5 h-3.5" />
                        <span>Code</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-brand-400 hover:text-brand-300 font-medium transition-colors ml-auto"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Dynamic Articles Section */}
      <section id="articles" className="space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Writing &amp; Articles</h2>
          <p className="text-slate-400 text-sm">Insights and tutorials on web development, backend logic, and software design.</p>
        </div>

        <div className="space-y-4">
          {posts && posts.length > 0 ? (
            posts.map((post) => (
              <Link 
                key={post.slug} 
                href={`/blog/${post.slug}`}
                className="block p-5 bg-slate-900/40 border border-slate-800/80 rounded-xl hover:bg-slate-900/80 transition-colors group"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="font-semibold text-slate-200 group-hover:text-brand-400 transition-colors">
                      {post.meta?.title || post.title}
                    </h4>
                    <p className="text-xs text-slate-400 mt-1">{post.meta?.description || post.description}</p>
                  </div>
                  <span className="text-xs text-slate-500 font-mono whitespace-nowrap">{post.meta?.date || post.date}</span>
                </div>
              </Link>
            ))
          ) : (
            <p className="text-slate-500 text-sm italic">No blog posts found.</p>
          )}
        </div>
      </section>

      {/* Interactive Contact Section */}
      <section id="contact" className="py-12 border-t border-slate-800/80 text-center space-y-8">
        <div className="space-y-3">
          <h2 className="text-3xl font-extrabold text-white">Let&apos;s Build Something Together</h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm leading-relaxed">
            Through {siteConfig.business}, I take on freelance and client projects — web apps, POS systems and SaaS. I’m also open to full-stack engineering roles and technical collaborations. Drop me a line below!
          </p>
        </div>

        {/* Web3Forms Client Component */}
        <ContactForm />

        <div className="flex justify-center gap-6 pt-4">
          <a href={`mailto:${siteConfig.email}`} className="text-slate-400 hover:text-brand-400 transition-colors flex items-center gap-2 text-sm font-medium">
            <Mail className="w-4 h-4" /> Email Me
          </a>
          <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-brand-400 transition-colors flex items-center gap-2 text-sm font-medium">
            <FolderGit2 className="w-4 h-4" /> GitHub
          </a>
          <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-brand-400 transition-colors flex items-center gap-2 text-sm font-medium">
            <Globe className="w-4 h-4" /> LinkedIn
          </a>
        </div>
      </section>
    </main>
  );
}