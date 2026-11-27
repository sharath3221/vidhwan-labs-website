import React from "react";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-midnight-950 border-t border-slate-800 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand & Mission Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-2xl tracking-tight text-white">
                  Vidhwan <span className="text-brand-cyan">Labs</span>
                </span>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono font-medium bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20">
                  INNOVATION
                </span>
              </div>
              <p className="text-xs text-brand-cyan font-mono tracking-wide">
                "Think. Experiment. Innovate."
              </p>
            </div>

            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              An independent innovation brand of{" "}
              <strong className="text-slate-200 font-semibold">Vidhwan Techno Solution</strong>.
              We explore artificial intelligence to engineer intelligent applications, adaptive learning
              platforms, and transformative digital experiences.
            </p>

            <div className="pt-2 text-xs text-slate-400">
              <span className="block text-slate-300 font-medium">Vidhwan Techno Solution (Est. 2022)</span>
              <span className="italic text-slate-400">
                "Empowering Minds. Engineering Intelligence. Transforming Tomorrow."
              </span>
            </div>
          </div>

          {/* Nav Column 1: Core Navigation */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-brand-cyan transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-brand-cyan transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/ai-solutions" className="hover:text-brand-cyan transition-colors">
                  AI Solutions / Vidhwan Labs
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-brand-cyan transition-colors">
                  Research & Insights
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-cyan transition-colors">
                  Contact & Enquiries
                </Link>
              </li>
            </ul>
          </div>

          {/* Nav Column 2: Parent Capabilities */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-4">
              Enterprise Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/learning-development" className="hover:text-brand-cyan transition-colors">
                  Learning & Development
                </Link>
              </li>
              <li>
                <Link href="/learning-development#technical" className="hover:text-brand-cyan transition-colors">
                  AI & Technical Training
                </Link>
              </li>
              <li>
                <Link href="/learning-development#methodology" className="hover:text-brand-cyan transition-colors">
                  Learn-Apply-Build-Present
                </Link>
              </li>
              <li>
                <Link href="/hr-consulting" className="hover:text-brand-cyan transition-colors">
                  HR Consulting & Advisory
                </Link>
              </li>
              <li>
                <Link href="/hr-consulting#hrms" className="hover:text-brand-cyan transition-colors">
                  HRMS Advisory & Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Nav Column 3: Collaboration & Verification */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-4">
              Engage
            </h3>
            <div className="space-y-3">
              <p className="text-xs text-slate-400 leading-relaxed">
                Connect with our product and advisory teams for custom AI solutions, student bootcamps, or HR transformation.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-cyan hover:underline"
              >
                <span>Initiate a Conversation</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>

              <div className="pt-3 border-t border-slate-800/80">
                <div className="flex items-start gap-2 text-[11px] text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-brand-cyan shrink-0 mt-0.5" />
                  <span>
                    Official company symbol logo marked as client launch dependency. Authentic representations enforced.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="space-y-1 text-center sm:text-left">
            <div className="font-mono text-[11px] text-brand-cyan tracking-wider uppercase">
              Technology • Innovation • Learning • People
            </div>
            <p>
              © 2026 Vidhwan Techno Solution. All Rights Reserved. Vidhwan Labs is an innovation brand of Vidhwan Techno Solution (Est. 2022 by women entrepreneurs).
            </p>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-brand-cyan transition-colors">
              Privacy Policy
            </Link>
            <span className="text-slate-700">•</span>
            <Link href="/terms" className="hover:text-brand-cyan transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
