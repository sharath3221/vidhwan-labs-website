import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Terms & Conditions | Vidhwan Techno Solution & Vidhwan Labs",
  description:
    "Terms and Conditions governing the use of Vidhwan Techno Solution and Vidhwan Labs web services.",
};

export default function TermsPage() {
  return (
    <div className="flex flex-col w-full pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-8">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-brand-cyan transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Home</span>
          </Link>
        </div>

        <div className="space-y-4 border-b border-slate-800 pb-8">
          <Badge variant="cyan">Legal & Terms</Badge>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Terms & Conditions
          </h1>
          <p className="text-xs font-mono text-slate-400">
            Last Updated: 2026 • Vidhwan Techno Solution
          </p>
        </div>

        <div className="prose prose-invert max-w-none text-slate-300 text-sm leading-relaxed space-y-6">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">1. Acceptance of Terms</h2>
            <p>
              By accessing and using this website, you accept and agree to be bound by the terms and provisions
              of this agreement. If you do not agree to these terms, please do not use this site.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">2. Proprietary Rights</h2>
            <p>
              All materials, design systems, algorithms, articles, and prototypes featured on this website are the
              intellectual property of Vidhwan Techno Solution and Vidhwan Labs, unless otherwise indicated.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">3. Prototype Disclaimer & Development Status</h2>
            <p>
              The AI Coaching Platform and related technologies presented on this site are prototypes in active development.
              No warranties, representations, or guarantees are made regarding commercial availability until explicit
              written agreements are established.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">4. Modifications to Service</h2>
            <p>
              Vidhwan Techno Solution reserves the right to modify or discontinue any program, course format, or
              advisory offering without prior notice.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
