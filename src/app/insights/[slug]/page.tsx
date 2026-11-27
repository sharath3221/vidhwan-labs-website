import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Clock,
  Calendar,
  Share2,
  CheckCircle2,
  Bookmark,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { INSIGHT_ARTICLES } from "@/lib/insights-data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return INSIGHT_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = INSIGHT_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return {
      title: "Perspective Not Found | Vidhwan Labs",
    };
  }

  return {
    title: `${article.title} | Vidhwan Labs Insights`,
    description: article.summary,
    openGraph: {
      title: article.title,
      description: article.summary,
      type: "article",
      publishedTime: article.publishedDate,
      authors: [article.author],
    },
  };
}

export default async function InsightDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const article = INSIGHT_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = INSIGHT_ARTICLES.filter((a) => a.slug !== slug).slice(0, 2);

  return (
    <div className="flex flex-col w-full pt-28 pb-20">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-10">
        {/* Breadcrumb / Back Link */}
        <div>
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-brand-cyan transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Insights & Perspectives</span>
          </Link>
        </div>

        {/* Article Header */}
        <header className="space-y-6 border-b border-slate-800 pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="cyan">{article.category}</Badge>
            <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> {article.readTime}
            </span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-[1.2]">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            {article.summary}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 text-xs text-slate-400">
            <div>
              <span className="block font-semibold text-white text-sm">
                {article.author}
              </span>
              <span>{article.role} • {article.publishedDate}</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-slate-400 font-mono text-[11px]">Share:</span>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=https://vidhwanlabs.com/insights/${article.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1 rounded bg-midnight-950 border border-slate-800 hover:border-brand-cyan hover:text-brand-cyan transition-colors"
              >
                X / Twitter
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=https://vidhwanlabs.com/insights/${article.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1 rounded bg-midnight-950 border border-slate-800 hover:border-brand-cyan hover:text-brand-cyan transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </header>

        {/* Key Takeaways Callout Box */}
        <div className="p-6 rounded-2xl bg-midnight-950 border border-brand-cyan/30 space-y-3">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-brand-cyan flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            Executive Takeaways
          </h3>
          <ul className="space-y-2">
            {article.keyTakeaways.map((point, i) => (
              <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-brand-cyan shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Article Body Content */}
        <div className="prose prose-invert max-w-none text-slate-300 text-base sm:text-lg leading-relaxed space-y-6">
          {article.content.map((paragraph, index) => (
            <p key={index} className="leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Bottom Editorial Bio & CTA */}
        <div className="p-6 rounded-2xl bg-midnight-950 border border-slate-800 space-y-4">
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-white">About the Vidhwan Labs Research Group</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Vidhwan Labs is the dedicated innovation and technology brand of Vidhwan Techno Solution.
              We investigate cognitive artificial intelligence architectures, algorithmic pedagogy, and organizational efficiency.
            </p>
          </div>
          <div className="pt-2 flex flex-wrap gap-3">
            <Button href="/contact" size="sm" variant="primary">
              Connect With the Authors
            </Button>
            <Button href="/insights" size="sm" variant="outline">
              Explore More Articles
            </Button>
          </div>
        </div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <div className="space-y-6 pt-10 border-t border-slate-800">
            <h3 className="font-display font-bold text-xl text-white">
              Related Perspectives
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedArticles.map((rel) => (
                <div
                  key={rel.slug}
                  className="p-5 rounded-2xl bg-midnight-950 border border-slate-800 hover:border-brand-cyan/40 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono text-brand-cyan">
                      {rel.category}
                    </span>
                    <h4 className="font-bold text-base text-white hover:text-brand-cyan transition-colors">
                      <Link href={`/insights/${rel.slug}`}>{rel.title}</Link>
                    </h4>
                    <p className="text-xs text-slate-400 line-clamp-2">
                      {rel.summary}
                    </p>
                  </div>
                  <div className="pt-4 text-xs font-semibold text-brand-cyan">
                    <Link href={`/insights/${rel.slug}`}>Read Article →</Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
