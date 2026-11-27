import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  BrainCircuit,
  GraduationCap,
  BookOpen,
  Code2,
  BarChart3,
  Cpu,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ShieldAlert,
  Layers,
  Activity,
  Terminal,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { AiCoachingMockup } from "@/components/graphics/AiCoachingMockup";
import { FadeIn } from "@/components/motion/MotionWrapper";

export const metadata: Metadata = {
  title: "AI Solutions & Innovation | Vidhwan Labs",
  description:
    "Building intelligent applications, cognitive AI coaching platforms, and adaptive student assessment systems. Think. Experiment. Innovate.",
};

export default function AiSolutionsPage() {
  const fiveFocusAreas = [
    {
      id: "student-dev",
      number: "01",
      title: "AI for Student Development",
      summary: "Adaptive cognitive architectures designed to assist learners in overcoming conceptual bottlenecks.",
      problem:
        "Conventional learning systems deliver one-size-fits-all content without diagnosing the individual learner's underlying misconceptions.",
      approach:
        "We build dynamic knowledge graphs and diagnostic evaluators that assess learner responses, map cognitive gaps, and calibrate feedback dynamically.",
      keyCapabilities: [
        "Metacognitive diagnostic probing",
        "Conceptual error-classification algorithms",
        "Scaffolded hint generation without direct answer leakage",
        "Longitudinal retention tracking",
      ],
    },
    {
      id: "learning-platforms",
      number: "02",
      title: "Intelligent Learning Platforms",
      summary: "Active, dialectical learning software that replaces passive video consumption with interactive exploration.",
      problem:
        "Video courses suffer from high abandonment and illusion-of-competence, where students watch lectures without internalizing problem-solving skills.",
      approach:
        "Our platforms embed conversational reasoning agents directly into the code editor and problem console, challenging students to defend their architectural choices.",
      keyCapabilities: [
        "Dynamic difficulty adjustment (DDA)",
        "Dialectical code-review simulations",
        "Automated edge-case scenario generators",
        "Interactive system-design whiteboards",
      ],
    },
    {
      id: "career-prep",
      number: "03",
      title: "AI-Powered Career Preparation",
      summary: "Rigorous technical placement training combining algorithmic challenges, systems theory, and simulated interviews.",
      problem:
        "Students frequently struggle with technical interviews because university exams do not simulate the real-time communicative pressure of whiteboard coding.",
      approach:
        "We simulate real-world technical interview scenarios where an AI interviewer evaluates both algorithmic time complexity and verbal communication poise.",
      keyCapabilities: [
        "DSA problem-solving with automated AST analysis",
        "Verbal communication cadence and clarity tracking",
        "Targeted resume diagnostic scoring",
        "Structured mock interview transcripts with actionable feedback",
      ],
    },
    {
      id: "skill-assessment",
      number: "04",
      title: "AI-Based Skill Assessment",
      summary: "Multi-dimensional capability scoring that evaluates reasoning methodology beyond binary pass/fail test cases.",
      problem:
        "Traditional competitive programming portals test whether code passes unit tests, ignoring algorithmic elegance, memory safety, and readability.",
      approach:
        "We evaluate code structure, modularity, algorithmic efficiency, and edge-case resilience, providing educators with holistic competency maps.",
      keyCapabilities: [
        "Code complexity & modularity static analysis",
        "Algorithmic trade-off identification",
        "Holistic developer competency radar charts",
        "Plagiarism & synthetic-code anomaly detection",
      ],
    },
    {
      id: "app-dev",
      number: "05",
      title: "AI Application Development",
      summary: "Full-lifecycle engineering of bespoke generative and predictive AI applications for enterprise and institutional partners.",
      problem:
        "Organizations struggle to transition from isolated proof-of-concept AI notebooks to robust, low-latency production applications.",
      approach:
        "We design clean multi-agent reasoning graphs, implement deterministic guardrails, optimize vector embeddings, and deploy scalable cloud microservices.",
      keyCapabilities: [
        "Multi-agent reasoning workflows",
        "RAG (Retrieval-Augmented Generation) pipeline optimization",
        "Deterministic latency & cost budgeting",
        "Custom domain knowledge fine-tuning & evaluation harnesses",
      ],
    },
  ];

  return (
    <div className="flex flex-col w-full pt-28 pb-20">
      {/* =========================================================================
          HERO SECTION
          Headline: "Think. Experiment. Innovate."
          Subheading: "Building intelligent applications and AI-driven digital experiences."
          ========================================================================= */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-7xl mx-auto w-full">
        <div className="max-w-4xl space-y-6">
          <Badge variant="cyan" dot>Vidhwan Labs Research & Engineering</Badge>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.15]">
            Think. Experiment. <br />
            <span className="text-gradient-cyan">Innovate.</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed">
            Building intelligent applications and AI-driven digital experiences. We engineer purposeful
            technologies that transform education, career readiness, and enterprise operations.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Button href="#ai-coaching" variant="primary">
              View AI Coaching Spec
            </Button>
            <Button href="#focus-areas" variant="secondary">
              Explore 5 Focus Domains
            </Button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          FIVE INNOVATION FOCUS AREAS
          ========================================================================= */}
      <section id="focus-areas" className="px-4 sm:px-6 lg:px-8 py-20 bg-midnight-950 border-t border-b border-slate-800">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="max-w-3xl space-y-3">
            <Badge variant="blue">R&D Roadmap</Badge>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              Five Architectural Focus Domains
            </h2>
            <p className="text-sm text-slate-400">
              Each focus area represents an active engineering track within Vidhwan Labs, designed to solve
              concrete technical challenges in learning, assessment, and software intelligence.
            </p>
          </div>

          <div className="space-y-10">
            {fiveFocusAreas.map((area) => (
              <div
                key={area.id}
                className="p-8 rounded-2xl bg-midnight-900 border border-slate-800 hover:border-brand-cyan/40 transition-all grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-4 space-y-3">
                  <span className="font-mono text-xs text-brand-cyan font-bold tracking-wider">
                    FOCUS AREA {area.number}
                  </span>
                  <h3 className="font-display font-bold text-2xl text-white">
                    {area.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {area.summary}
                  </p>
                </div>

                <div className="lg:col-span-4 space-y-3 text-xs">
                  <div>
                    <span className="font-mono text-slate-400 uppercase tracking-wider block mb-1">
                      The Problem Addressed:
                    </span>
                    <p className="text-slate-300 leading-relaxed bg-midnight-950 p-3 rounded-lg border border-slate-800">
                      {area.problem}
                    </p>
                  </div>
                  <div>
                    <span className="font-mono text-brand-cyan uppercase tracking-wider block mb-1">
                      Engineering Approach:
                    </span>
                    <p className="text-slate-300 leading-relaxed bg-midnight-950 p-3 rounded-lg border border-slate-800">
                      {area.approach}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-4 space-y-2.5">
                  <span className="font-mono text-slate-400 uppercase tracking-wider text-xs block mb-1">
                    Core Technical Capabilities:
                  </span>
                  <ul className="space-y-2">
                    {area.keyCapabilities.map((cap, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-cyan shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          FEATURED PRODUCT: MULTI-PURPOSE AI COACHING PLATFORM
          Detailed Product Specification & Development Transparency
          ========================================================================= */}
      <section id="ai-coaching" className="px-4 sm:px-6 lg:px-8 py-20 max-w-7xl mx-auto w-full space-y-12">
        <div className="max-w-4xl space-y-4">
          <Badge variant="cyan" dot>Featured Technical Specification</Badge>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Multi-Purpose AI Coaching Platform
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            An intelligent, multi-track cognitive coaching system built to help learners diagnose skill gaps,
            practice with scaffolded real-time hints, and track measurable growth across specialized learning journeys.
          </p>
        </div>

        {/* Development Status Disclaimer Box */}
        <div className="p-5 rounded-2xl bg-midnight-850 border border-amber-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-xs font-mono font-bold text-amber-300 uppercase tracking-wider">
                Accurate Product Status & Development Audit
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                In strict adherence to development verification standards, this platform is an active prototype.
                The <strong>Placement Preparation Track</strong> is fully built and piloted with 30+ students.
                The <strong>School Revision</strong> and <strong>Adult Skills & English</strong> tracks are currently proof packs.
                This platform is not claimed to be generally available for public consumer signup.
              </p>
            </div>
          </div>
          <Badge variant="amber" size="sm" className="shrink-0">
            Internal Validation
          </Badge>
        </div>

        {/* Interactive Platform Mockup */}
        <div className="pt-4">
          <AiCoachingMockup />
        </div>

        {/* Deep Dive Breakdown of the 3 Learning Journeys */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
          <div className="p-6 rounded-2xl bg-midnight-950 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-brand-cyan font-bold">TRACK A</span>
              <Badge variant="emerald" size="sm">Piloted (30+)</Badge>
            </div>
            <h3 className="text-lg font-bold text-white">Placement Preparation</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Engineered for undergraduate engineers seeking competitive placement readiness.
            </p>
            <ul className="space-y-1.5 text-xs text-slate-300 pt-2 border-t border-slate-800">
              <li>• Aptitude practice drills (quant, logic, verbal)</li>
              <li>• Coding & Data Structures (DSA) scaffolding</li>
              <li>• Core CS fundamentals (OS, DBMS, Networks)</li>
              <li>• Technical interview interactive simulations</li>
              <li>• Structured resume diagnostic reviews</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-midnight-950 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-brand-blue font-bold">TRACK B</span>
              <Badge variant="cyan" size="sm">Proof Pack</Badge>
            </div>
            <h3 className="text-lg font-bold text-white">School Revision</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Designed for secondary school students tackling complex STEM curricula.
            </p>
            <ul className="space-y-1.5 text-xs text-slate-300 pt-2 border-t border-slate-800">
              <li>• Topic-based adaptive quizzes</li>
              <li>• Step-by-step AI concept explanations</li>
              <li>• Misconception correction without answers</li>
              <li>• Personalized revision calendar planning</li>
              <li>• Ongoing learning support dialogues</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-midnight-950 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-brand-mint font-bold">TRACK C</span>
              <Badge variant="amber" size="sm">Small Pilot</Badge>
            </div>
            <h3 className="text-lg font-bold text-white">Adult Skills & English</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Empowering working professionals to master executive communication and English fluency.
            </p>
            <ul className="space-y-1.5 text-xs text-slate-300 pt-2 border-t border-slate-800">
              <li>• Interactive spoken English coaching</li>
              <li>• Workplace conversational role-play</li>
              <li>• Pronunciation & cadence guidance</li>
              <li>• Micro-learning sessions (10-15 mins)</li>
              <li>• Real-time confidence & tone calibration</li>
            </ul>
          </div>
        </div>

        {/* Institutional Pilot Enquiry Callout */}
        <div className="p-8 rounded-2xl bg-midnight-900 border border-brand-cyan/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h4 className="text-xl font-bold text-white">
              Interested in an Institutional Pilot?
            </h4>
            <p className="text-xs text-slate-300 max-w-xl">
              We partner selectively with accredited engineering colleges and progressive organizations
              to run controlled student cohorts on our Placement Preparation Track.
            </p>
          </div>
          <Button href="/contact?type=AI+Solutions" variant="primary">
            Request Pilot Consultation
          </Button>
        </div>
      </section>
    </div>
  );
}
