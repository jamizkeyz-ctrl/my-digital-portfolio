import { getPostBySlug, getAllPosts } from '@/lib/posts';
import ReactMarkdown from 'react-markdown';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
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
        <span className="text-xs font-mono text-teal-400">{post.meta.date}</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">{post.meta.title}</h1>
        {post.meta.description && (
          <p className="text-slate-400 text-base">{post.meta.description}</p>
        )}
      </header>

      <article className="prose prose-invert max-w-none text-slate-300 leading-relaxed space-y-4 font-sans">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </article>
    </main>
  );
}