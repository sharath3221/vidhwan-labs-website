import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Sparkles,
  Target,
  Compass,
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  GraduationCap,
  Users2,
  Cpu,
  ArrowRight,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/MotionWrapper";

export const metadata: Metadata = {
  title: "About Us | Vidhwan Labs & Vidhwan Techno Solution",
  description:
    "Founded in 2022 by women entrepreneurs, Vidhwan Techno Solution and Vidhwan Labs engineer intelligent AI solutions, student empowerment programs, and organizational excellence.",
};

export default function AboutPage() {
  const coreValues = [
    {
      title: "Innovation",
      meaning: "Continuously explore better ways of solving problems.",
      icon: <Lightbulb className="w-5 h-5 text-brand-cyan" />,
      description:
        "We reject dogma and complacency. Innovation at Vidhwan is disciplined inquiry—embracing experimentation, prototyping with urgency, and engineering technology that delivers tangible real-world progress.",
    },
    {
      title: "Integrity",
      meaning: "Act with transparency, accountability and responsibility.",
      icon: <ShieldCheck className="w-5 h-5 text-brand-blue" />,
      description:
        "We are honest about what our software does, the maturity of our prototypes, and the realities of technology adoption. We maintain uncompromising transparency with students, partners, and enterprise clients.",
    },
    {
      title: "Learning",
      meaning: "Embrace curiosity, experimentation and continuous improvement.",
      icon: <GraduationCap className="w-5 h-5 text-brand-mint" />,
      description:
        "Continuous intellectual growth is the heartbeat of our organization. We champion deep cognitive friction, design thinking, and practical problem-solving over passive absorption.",
    },
    {
      title: "Empowerment",
      meaning: "Unlock the potential of individuals and organisations.",
      icon: <Users2 className="w-5 h-5 text-brand-cyan" />,
      description:
        "True technology amplifies human potential rather than displacing it. We build systems that give students professional confidence, educators pedagogical insights, and teams organizational clarity.",
    },
    {
      title: "Impact",
      meaning: "Create measurable value through meaningful work.",
      icon: <Target className="w-5 h-5 text-brand-blue" />,
      description:
        "We measure our success not by vanity metrics or hype cycles, but by measurable outcomes: students placed, skill gaps closed, and organizational processes streamlined.",
    },
  ];

  const missionPillars = [
    "Develop accessible and impactful technology solutions that address authentic human and societal needs.",
    "Empower students with future-ready skills, practical engineering experience, and technical confidence.",
    "Encourage structured problem-solving, design thinking, and grassroots innovation across all disciplines.",
    "Help growing organisations improve HR processes, workplace culture, and modern people operations.",
    "Build long-term, mutually empowering collaborations with academic institutions and progressive industry leaders.",
  ];

  return (
    <div className="flex flex-col w-full pt-28 pb-20">
      {/* =========================================================================
          HERO SECTION
          Headline: "More Than Technology. A Vision to Create Impact."
          ========================================================================= */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-7xl mx-auto w-full">
        <div className="max-w-4xl space-y-6">
          <Badge variant="cyan">Our Heritage & Purpose</Badge>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.15]">
            More Than Technology. <br />
            <span className="text-gradient-cyan">A Vision to Create Impact.</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed">
            Founded in 2022 by women entrepreneurs, Vidhwan Techno Solution was established with a conviction
            that technology, education, and human development must converge to unlock genuine societal potential.
          </p>
        </div>
      </section>

      {/* =========================================================================
          COMPANY INTRODUCTION & ROLES
          ========================================================================= */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-midnight-950 border-t border-b border-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <Badge variant="blue">Origins & Evolution</Badge>
            <h2 className="font-display font-bold text-3xl text-white tracking-tight">
              A Journey Rooted in Purpose
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              From our inception in 2022, Vidhwan has focused on bridging critical divides—between theoretical degrees
              and technical employability, and between legacy workplace practices and agile people operations.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-6 text-slate-300 text-sm sm:text-base leading-relaxed">
            <p>
              <strong className="text-white font-semibold">Vidhwan Techno Solution</strong> was established in 2022
              by women entrepreneurs with a vision to build an enterprise that champions technical excellence,
              ethical pedagogy, and inclusive leadership.
            </p>
            <p>
              As the organization grew across Learning & Development and HR Consulting, the imperative for an
              autonomous, rapid-prototyping technology initiative became apparent. In response,{" "}
              <strong className="text-brand-cyan font-semibold">Vidhwan Labs</strong> was established as our dedicated
              innovation and technology brand.
            </p>
            <p>
              While Vidhwan Techno Solution engages directly with colleges, universities, and enterprise clients,
              Vidhwan Labs operates as the laboratory—researching artificial intelligence, modeling cognitive feedback
              loops, and building intelligent digital experiences that power our broader mission.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          VISION & MISSION STATEMENTS
          ========================================================================= */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Vision Card */}
          <div className="p-8 rounded-2xl bg-midnight-900 border border-brand-cyan/30 shadow-xl relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-48 h-48 bg-brand-cyan/10 rounded-full blur-2xl pointer-events-none" />
            <div className="space-y-4 relative z-10">
              <div className="flex items-center gap-2">
                <Compass className="w-5 h-5 text-brand-cyan" />
                <span className="text-xs font-mono font-semibold text-brand-cyan uppercase tracking-wider">
                  Our Vision
                </span>
              </div>
              <blockquote className="font-display font-bold text-2xl sm:text-3xl text-white leading-snug">
                "To create a future where technology empowers people, innovation solves meaningful problems
                and learning opens doors to limitless possibilities."
              </blockquote>
            </div>
            <div className="pt-6 relative z-10 text-xs text-slate-400 font-mono">
              Adopted 2022 • Vidhwan Techno Solution
            </div>
          </div>

          {/* Mission Card */}
          <div className="p-8 rounded-2xl bg-midnight-900 border border-slate-800 shadow-xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-brand-blue" />
                <span className="text-xs font-mono font-semibold text-brand-blue uppercase tracking-wider">
                  Our Mission
                </span>
              </div>
              <h3 className="font-display font-bold text-xl text-white">
                Five Strategic Imperatives
              </h3>
              <ul className="space-y-3">
                {missionPillars.map((pillar, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan mt-1.5 shrink-0" />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          CORE VALUES
          Innovation, Integrity, Learning, Empowerment and Impact
          ========================================================================= */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-midnight-950 border-t border-b border-slate-800">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="max-w-2xl space-y-3">
            <Badge variant="mint">Foundational Principles</Badge>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              Our Five Core Values
            </h2>
            <p className="text-sm text-slate-400">
              Principles that govern our engineering decisions, pedagogical standards, and client partnerships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((val) => (
              <div
                key={val.title}
                className="p-6 rounded-2xl bg-midnight-900 border border-slate-800 hover:border-brand-cyan/40 transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-midnight-800 border border-slate-700/60 flex items-center justify-center">
                    {val.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{val.title}</h3>
                    <p className="text-xs text-brand-cyan font-medium mt-1">
                      "{val.meaning}"
                    </p>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed pt-2 border-t border-slate-800/80">
                    {val.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          BRAND RELATIONSHIP & STRUCTURE
          ========================================================================= */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 max-w-7xl mx-auto w-full">
        <div className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <Badge variant="slate">Organizational Architecture</Badge>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              Brand Hierarchy & Endorsement Structure
            </h2>
            <p className="text-sm text-slate-400">
              Clear distinction between parent enterprise governance and specialized innovation arms.
            </p>
          </div>

          <div className="max-w-4xl mx-auto p-8 rounded-2xl bg-midnight-900 border border-slate-800 space-y-8">
            {/* Parent Level */}
            <div className="p-6 rounded-xl bg-midnight-850 border border-slate-700 text-center space-y-2">
              <span className="text-[11px] font-mono text-brand-cyan uppercase tracking-wider font-semibold">
                Parent Enterprise • Established 2022
              </span>
              <h3 className="font-display font-bold text-2xl text-white">
                Vidhwan Techno Solution
              </h3>
              <p className="text-xs text-slate-400 italic">
                "Empowering Minds. Engineering Intelligence. Transforming Tomorrow."
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-2 text-xs">
                <span className="px-3 py-1 rounded bg-midnight-950 text-slate-300 border border-slate-800">
                  Learning & Development
                </span>
                <span className="px-3 py-1 rounded bg-midnight-950 text-slate-300 border border-slate-800">
                  HR Consulting & Advisory
                </span>
              </div>
            </div>

            {/* Connecting visual stem */}
            <div className="flex flex-col items-center">
              <div className="w-px h-8 bg-brand-cyan/60" />
              <div className="px-3 py-1 rounded-full bg-midnight-950 border border-brand-cyan/40 text-[10px] font-mono text-brand-cyan">
                Endorses & Powers
              </div>
              <div className="w-px h-8 bg-brand-cyan/60" />
            </div>

            {/* Labs Level */}
            <div className="p-6 rounded-xl bg-gradient-to-b from-midnight-850 to-midnight-950 border border-brand-cyan/50 text-center space-y-2 shadow-lg shadow-brand-cyan/5">
              <span className="text-[11px] font-mono text-brand-cyan uppercase tracking-wider font-semibold">
                Independent Innovation Brand
              </span>
              <h3 className="font-display font-bold text-2xl text-white">
                Vidhwan <span className="text-brand-cyan">Labs</span>
              </h3>
              <p className="text-xs text-brand-cyan font-mono">
                "Think. Experiment. Innovate."
              </p>
              <p className="text-xs text-slate-300 max-w-lg mx-auto leading-relaxed pt-2">
                Dedicated research and engineering laboratory focusing on Artificial Intelligence,
                adaptive learning algorithms, and intelligent application development.
              </p>
            </div>
          </div>

          <div className="text-center pt-4">
            <Button href="/contact" variant="primary" rightIcon={<ArrowRight className="w-4 h-4" />}>
              Connect With Our Team
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
