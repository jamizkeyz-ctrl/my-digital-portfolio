import { getPostBySlug, getAllPosts } from '@/lib/posts';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import 'highlight.js/styles/github-dark.css';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { notFound } from 'next/navigation';

// Only pre-built post slugs exist; anything else is a 404 (no arbitrary file reads)
export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const { title, description, date } = post.meta;
  return {
    title,
    description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: 'article',
      url: `/blog/${slug}`,
      title,
      description,
      publishedTime: date ? new Date(date).toISOString() : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="max-w-3xl mx-auto px-6 pt-28 pb-16 space-y-8">
      <Link href="/#articles" className="inline-flex items-center gap-2 text-sm text-teal-400 hover:text-teal-300 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </Link>

      <header className="space-y-3 border-b border-slate-800 pb-8">
        {post.meta.date && (
          <time dateTime={post.meta.date} className="text-xs font-mono text-teal-400">
            {post.meta.date}
          </time>
        )}
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">{post.meta.title}</h1>
        {post.meta.description && (
          <p className="text-slate-400 text-base">{post.meta.description}</p>
        )}
      </header>

      <article className="prose prose-invert prose-teal max-w-none leading-relaxed prose-pre:bg-slate-900 prose-pre:border prose-pre:border-slate-800 prose-a:text-teal-400">
        <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>
          {post.content}
        </ReactMarkdown>
      </article>
    </main>
  );
}
