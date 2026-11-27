"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  Calendar,
  Clock,
  ArrowRight,
  BookOpen,
  Sparkles,
  Tag,
  Filter,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { INSIGHT_ARTICLES, INSIGHT_CATEGORIES } from "@/lib/insights-data";

export default function InsightsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredArticles = useMemo(() => {
    return INSIGHT_ARTICLES.filter((article) => {
      const matchesCategory =
        selectedCategory === "All" || article.category === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === "" ||
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.category.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const featuredArticle = INSIGHT_ARTICLES.find((a) => a.featured) || INSIGHT_ARTICLES[0];

  return (
    <div className="flex flex-col w-full pt-28 pb-20">
      {/* =========================================================================
          HERO SECTION
          Headline: "Ideas. Knowledge. Perspectives."
          ========================================================================= */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-7xl mx-auto w-full">
        <div className="max-w-4xl space-y-6">
          <Badge variant="cyan">Vidhwan Publications & Perspectives</Badge>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.15]">
            Ideas. Knowledge. <br />
            <span className="text-gradient-cyan">Perspectives.</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed">
            Explorations into cognitive AI engineering, pedagogical frameworks, workforce modernization,
            and sustainable technology innovation from the Vidhwan Labs research group.
          </p>
        </div>
      </section>

      {/* =========================================================================
          FEATURED PERSPECTIVE CALLOUT
          ========================================================================= */}
      {featuredArticle && (
        <section className="px-4 sm:px-6 lg:px-8 pb-16 max-w-7xl mx-auto w-full">
          <div className="p-8 sm:p-10 rounded-3xl bg-midnight-950 border border-brand-cyan/40 shadow-2xl relative overflow-hidden group hover:border-brand-cyan transition-all">
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-cyan/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-3xl space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="cyan" size="sm" dot>
                  Featured Research
                </Badge>
                <span className="text-xs font-mono text-slate-400">
                  {featuredArticle.category}
                </span>
                <span className="text-slate-600">•</span>
                <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {featuredArticle.readTime}
                </span>
              </div>

              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white group-hover:text-brand-cyan transition-colors">
                <Link href={`/insights/${featuredArticle.slug}`}>
                  {featuredArticle.title}
                </Link>
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {featuredArticle.summary}
              </p>

              <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800">
                <div className="text-xs text-slate-400">
                  By <strong className="text-white font-medium">{featuredArticle.author}</strong> •{" "}
                  {featuredArticle.publishedDate}
                </div>

                <Link
                  href={`/insights/${featuredArticle.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-brand-cyan hover:underline"
                >
                  <span>Read Complete Perspective</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          INTERACTIVE SEARCH & CATEGORY FILTERING BAR
          ========================================================================= */}
      <section className="px-4 sm:px-6 lg:px-8 py-8 bg-midnight-950 border-t border-b border-slate-800 sticky top-20 z-30 backdrop-blur-md bg-midnight-950/90">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {INSIGHT_CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? "bg-brand-cyan text-midnight-950 font-semibold shadow-md shadow-brand-cyan/20"
                    : "bg-midnight-900 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Live Search Input */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search perspectives..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-midnight-900 border border-slate-800 rounded-lg text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-brand-cyan focus:border-brand-cyan"
            />
          </div>
        </div>
      </section>

      {/* =========================================================================
          ARTICLE LISTING GRID
          ========================================================================= */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-7xl mx-auto w-full">
        {filteredArticles.length === 0 ? (
          <div className="text-center py-20 p-8 rounded-2xl bg-midnight-950 border border-slate-800 space-y-3">
            <BookOpen className="w-8 h-8 text-slate-500 mx-auto" />
            <h3 className="text-base font-bold text-white">No Perspectives Found</h3>
            <p className="text-xs text-slate-400">
              No articles match your query "{searchQuery}" under category "{selectedCategory}".
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <article
                key={article.slug}
                className="p-6 rounded-2xl bg-midnight-950 border border-slate-800 hover:border-brand-cyan/40 transition-all flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span className="px-2 py-0.5 rounded bg-midnight-900 border border-slate-800 text-brand-cyan">
                      {article.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {article.readTime}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-white group-hover:text-brand-cyan transition-colors leading-snug">
                    <Link href={`/insights/${article.slug}`}>
                      {article.title}
                    </Link>
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                    {article.summary}
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-800/80 mt-6 flex items-center justify-between">
                  <div className="text-[11px] text-slate-400">
                    <span className="block font-medium text-slate-300">
                      {article.author}
                    </span>
                    <span>{article.publishedDate}</span>
                  </div>

                  <Link
                    href={`/insights/${article.slug}`}
                    className="p-2 rounded-lg bg-midnight-900 border border-slate-800 text-brand-cyan group-hover:bg-brand-cyan group-hover:text-midnight-950 transition-colors"
                    aria-label={`Read ${article.title}`}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Editorial Content Disclaimer */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="p-4 rounded-xl bg-midnight-950 border border-slate-800/60 text-center text-xs text-slate-400">
          <span>
            Perspectives are authored by the Vidhwan Labs research and advisory group to illustrate architectural,
            pedagogical, and HR principles. New publications are added regularly.
          </span>
        </div>
      </section>
    </div>
  );
}
