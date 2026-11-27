import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Privacy Policy | Vidhwan Techno Solution & Vidhwan Labs",
  description:
    "Privacy Policy and data governance principles for Vidhwan Techno Solution and Vidhwan Labs.",
};

export default function PrivacyPage() {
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
          <Badge variant="cyan">Governance & Compliance</Badge>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-xs font-mono text-slate-400">
            Last Updated: 2026 • Vidhwan Techno Solution
          </p>
        </div>

        <div className="prose prose-invert max-w-none text-slate-300 text-sm leading-relaxed space-y-6">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">1. Commitment to Privacy</h2>
            <p>
              Vidhwan Techno Solution and its innovation brand, Vidhwan Labs, respect and protect the privacy of all
              students, educational partners, clients, and website visitors. We collect only necessary information
              required to deliver educational training, HR advisory, and technology consultations.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">2. Information Collection & Use</h2>
            <p>
              When you submit an enquiry through our contact forms, we collect your full name, email address, optional
              phone number, organization name, and message content. This data is utilized solely for responding to your
              specific enquiry and evaluating educational or consulting partnerships.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">3. Protection of Student & AI Data</h2>
            <p>
              In our experimental AI Coaching platforms, student interaction telemetry is anonymized and used
              strictly for evaluating pedagogical hint quality and retention benchmarks. We do not sell or monetize
              student data, nor do we use student submissions for public model training without explicit consent.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">4. Data Security</h2>
            <p>
              All transmission occurs over encrypted HTTPS connections. We maintain industry-standard security
              safeguards, input sanitization, and access controls to prevent unauthorized access.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">5. Contact Information</h2>
            <p>
              For any questions regarding this Privacy Policy, please submit an enquiry through our{" "}
              <Link href="/contact" className="text-brand-cyan hover:underline">
                Contact Page
              </Link>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
