import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Brain,
  GraduationCap,
  Sparkles,
  Layers,
  BarChart3,
  Code2,
  Users2,
  CheckCircle2,
  Cpu,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { FadeIn } from "@/components/motion/MotionWrapper";
import { NetworkTopology } from "@/components/graphics/NetworkTopology";
import { AiCoachingMockup } from "@/components/graphics/AiCoachingMockup";
import { InnovationPhilosophyFlow } from "@/components/graphics/ProcessFlowSvg";

export default function HomePage() {
  const focusAreas = [
    {
      id: "student-dev",
      title: "AI for Student Development",
      description:
        "Adaptive cognitive systems that model individual learning patterns, diagnose misconceptions, and provide scaffolded feedback for accelerated mastery.",
      icon: <GraduationCap className="w-5 h-5 text-brand-cyan" />,
      capabilities: ["Cognitive Task Modeling", "Misconception Diagnosis", "Personalized Pathways"],
    },
    {
      id: "learning-platforms",
      title: "Intelligent Learning Platforms",
      description:
        "Context-aware learning environments that adapt difficulty in real time, transforming passive video watching into active, dialectical practice.",
      icon: <BookOpen className="w-5 h-5 text-brand-blue" />,
      capabilities: ["Dynamic Difficulty Adjustment", "Metacognitive Prompts", "Active Recall Loops"],
    },
    {
      id: "career-prep",
      title: "AI-Powered Career Preparation",
      description:
        "Simulated technical interview environments, resume diagnostics, and structured placement regimens spanning algorithms, systems, and communication.",
      icon: <Code2 className="w-5 h-5 text-brand-mint" />,
      capabilities: ["Interactive Coding Drills", "System Design Scaffolding", "Interview Simulations"],
    },
    {
      id: "skill-assessment",
      title: "AI-Based Skill Assessment",
      description:
        "Multi-dimensional capability scoring that evaluates not just final answers, but analytical methodology, code quality, and cognitive agility.",
      icon: <BarChart3 className="w-5 h-5 text-brand-cyan" />,
      capabilities: ["Methodological Scoring", "Real-time Telemetry", "Granular Competency Maps"],
    },
    {
      id: "app-dev",
      title: "AI Application Development",
      description:
        "Architecting bespoke generative and predictive AI applications, enterprise workflow automations, and custom multi-agent reasoning topologies.",
      icon: <Cpu className="w-5 h-5 text-brand-blue" />,
      capabilities: ["Multi-Agent Reasoning", "Domain Knowledge Ingestion", "Secure Enterprise Workflows"],
    },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* =========================================================================
          SECTION 1: HERO
          Headline: "Think Beyond. Build What Matters."
          ========================================================================= */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-midnight-950">
        {/* Ambient background glow elements */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-b from-brand-cyan/10 to-brand-blue/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <FadeIn direction="down" delay={0.1}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-midnight-900 border border-slate-800 text-xs text-slate-300 font-mono">
                <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
                <span>VIDHWAN LABS • INNOVATION BRAND</span>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.2}>
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[1.1]">
                Think Beyond. <br />
                <span className="text-gradient-cyan">Build What Matters.</span>
              </h1>
            </FadeIn>

            <FadeIn direction="up" delay={0.3}>
              <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                We explore the possibilities of artificial intelligence to create intelligent
                applications, meaningful learning experiences and technology that empowers people.
              </p>
            </FadeIn>

            <FadeIn direction="up" delay={0.4}>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                <Button href="/ai-solutions" size="lg" variant="primary" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Explore Our Innovations
                </Button>
                <Button href="/contact" size="lg" variant="secondary" rightIcon={<ArrowUpRight className="w-4 h-4" />}>
                  Let's Collaborate
                </Button>
              </div>
            </FadeIn>

            {/* Endorsement badge */}
            <FadeIn direction="up" delay={0.5}>
              <div className="pt-6 border-t border-slate-800/80 flex items-center justify-center lg:justify-start gap-3 text-xs text-slate-400">
                <span className="font-medium text-slate-300">Vidhwan Techno Solution</span>
                <span className="text-slate-600">•</span>
                <span>Established 2022</span>
                <span className="text-slate-600">•</span>
                <span className="italic text-brand-cyan/80">"Empowering Minds. Engineering Intelligence."</span>
              </div>
            </FadeIn>
          </div>

          {/* Hero Right Visual: Abstract Network Intelligence Graphic */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <FadeIn direction="none" delay={0.3} className="w-full">
              <NetworkTopology />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: OUR PHILOSOPHY & THREE CORE PILLARS (BLUEPRINT PAGE 5)
          Headline: "Technology Should Create Possibilities, Not Complexity."
          ========================================================================= */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-midnight-900 border-t border-b border-slate-800">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="max-w-5xl mx-auto space-y-8">
            <FadeIn direction="up">
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="cyan">Philosophy & Intent</Badge>
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight leading-tight">
                Technology Should Create Possibilities, Not Complexity.
              </h2>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-slate-300 text-base leading-relaxed">
              <FadeIn direction="up" delay={0.1}>
                <div className="space-y-3">
                  <h3 className="font-display font-bold text-xl text-white">
                    Think Beyond. Build Beyond.
                  </h3>
                  <p>
                    Technology is evolving. Opportunities are expanding. The ability to think differently
                    has never been more important. We believe the future belongs to those who combine technical
                    knowledge with creativity, curiosity and problem-solving.
                  </p>
                </div>
              </FadeIn>

              <FadeIn direction="up" delay={0.2}>
                <p>
                  At <strong className="text-white font-semibold">Vidhwan Labs</strong>, we view artificial
                  intelligence not as a promotional buzzword, but as an engineering discipline dedicated to
                  human empowerment. As the dedicated technology innovation brand of{" "}
                  <span className="text-brand-cyan font-medium">Vidhwan Techno Solution</span>, our mandate is
                  to transform experimental research into durable, accessible tools.
                </p>
              </FadeIn>
            </div>
          </div>

          {/* Blueprint Page 5: Three Core Pillars */}
          <div className="pt-8 border-t border-slate-800">
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-brand-cyan font-semibold">
                Three Strategic Pillars
              </span>
              <h3 className="font-display font-bold text-2xl text-white">
                How Vidhwan Delivers Impact
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-midnight-950 border border-slate-800 hover:border-brand-cyan/40 transition-all space-y-3">
                <div className="w-10 h-10 rounded-xl bg-midnight-900 border border-slate-700/60 flex items-center justify-center text-brand-cyan">
                  <Cpu className="w-5 h-5" />
                </div>
                <div className="text-[11px] font-mono text-brand-cyan uppercase">Pillar 01</div>
                <h4 className="text-base font-bold text-white">AI & Technology Innovation</h4>
                <p className="text-xs text-brand-cyan font-medium">
                  "Intelligence that solves real-world problems."
                </p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Through Vidhwan Labs, develop AI-powered applications and intelligent digital experiences,
                  especially for student development.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-midnight-950 border border-slate-800 hover:border-brand-blue/40 transition-all space-y-3">
                <div className="w-10 h-10 rounded-xl bg-midnight-900 border border-slate-700/60 flex items-center justify-center text-brand-blue">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div className="text-[11px] font-mono text-brand-blue uppercase">Pillar 02</div>
                <h4 className="text-base font-bold text-white">Learning & Development</h4>
                <p className="text-xs text-brand-blue font-medium">
                  "Building skills. Developing thinkers. Creating innovators."
                </p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Equip students with emerging technology skills, practical projects, problem-solving and design thinking.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-midnight-950 border border-slate-800 hover:border-brand-mint/40 transition-all space-y-3">
                <div className="w-10 h-10 rounded-xl bg-midnight-900 border border-slate-700/60 flex items-center justify-center text-brand-mint">
                  <Users2 className="w-5 h-5" />
                </div>
                <div className="text-[11px] font-mono text-brand-mint uppercase">Pillar 03</div>
                <h4 className="text-base font-bold text-white">HR Consulting</h4>
                <p className="text-xs text-brand-mint font-medium">
                  "People are the strength of every successful organisation."
                </p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Help organisations streamline HR operations, strengthen people practices and make informed HR technology decisions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: INNOVATION FOCUS (5 AREAS)
          ========================================================================= */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-midnight-950">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <Badge variant="blue" className="mb-2">Innovation Spectrum</Badge>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
                Five Frontiers of Exploration
              </h2>
            </div>
            <p className="text-sm text-slate-400 max-w-md">
              Specialized research domains where we experiment, engineer, and validate real-world AI applications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {focusAreas.map((area, idx) => (
              <FadeIn key={area.id} direction="up" delay={idx * 0.1}>
                <div className="h-full p-6 rounded-2xl bg-midnight-900 border border-slate-800 hover:border-brand-cyan/40 hover:bg-midnight-850 transition-all duration-300 flex flex-col justify-between group">
                  <div className="space-y-4">
                    <div className="w-10 h-10 rounded-xl bg-midnight-800 border border-slate-700/60 flex items-center justify-center group-hover:scale-110 transition-transform">
                      {area.icon}
                    </div>

                    <h3 className="text-lg font-bold text-white group-hover:text-brand-cyan transition-colors">
                      {area.title}
                    </h3>

                    <p className="text-xs text-slate-400 leading-relaxed">
                      {area.description}
                    </p>

                    <div className="pt-3 border-t border-slate-800/60 flex flex-wrap gap-1.5">
                      {area.capabilities.map((cap) => (
                        <span
                          key={cap}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-midnight-950 text-slate-400 border border-slate-800"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6">
                    <Link
                      href="/ai-solutions"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-cyan group-hover:underline"
                    >
                      <span>Learn more about this domain</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: FEATURED MULTI-PURPOSE AI COACHING PLATFORM
          Headline: "One Intelligent Coaching Platform. Multiple Learning Journeys."
          ========================================================================= */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-midnight-900 border-t border-b border-slate-800">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <Badge variant="cyan" dot>Featured Platform Prototype</Badge>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              One Intelligent Coaching Platform. Multiple Learning Journeys.
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              Designed to help learners identify strengths, understand skill gaps, practise effectively,
              and track their progress towards individual professional and academic goals.
            </p>
          </div>

          {/* Interactive Platform Concept Mockup */}
          <FadeIn direction="up">
            <AiCoachingMockup />
          </FadeIn>

          {/* Product Status Disclosure (Strict Compliance with Rule 7 & Master Prompt) */}
          <div className="p-4 rounded-xl bg-midnight-950 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span>
                <strong>Development Transparency:</strong> Placement Pack is fully engineered and piloted with 30+ students; School Revision is a proof pack; Adult English is a proof pack with a small pilot. Platform is currently under active iterative development.
              </span>
            </div>
            <Button href="/ai-solutions#ai-coaching" variant="outline" size="sm">
              Explore Full Spec
            </Button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: INNOVATION PHILOSOPHY (VISUAL STORYTELLING)
          Identify → Understand → Experiment → Build → Improve
          ========================================================================= */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-midnight-950">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <Badge variant="mint">Engineering Methodology</Badge>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              From Inquiry to Engineered Impact
            </h2>
            <p className="text-sm text-slate-400">
              Our five-stage innovation cycle drives disciplined experimentation, ensuring every solution solves an authentic human challenge.
            </p>
          </div>

          <FadeIn direction="up">
            <InnovationPhilosophyFlow />
          </FadeIn>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: LEARNING & DEVELOPMENT PREVIEW
          Headline: "Beyond Learning. Towards Real-World Thinking."
          ========================================================================= */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-midnight-900 border-t border-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <Badge variant="blue">Parent Capability: L&D</Badge>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              Beyond Learning. <br />
              Towards Real-World Thinking.
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Technical training, emerging technologies, design thinking, and practical problem-solving.
              We empower learners to advance beyond theoretical regurgitation and master real-world systems engineering.
            </p>

            {/* Methodology: Learn → Apply → Build → Present */}
            <div className="p-4 rounded-xl bg-midnight-950 border border-slate-800 space-y-2">
              <span className="text-xs font-mono font-semibold text-brand-cyan uppercase">
                The 4-Stage Learning Methodology
              </span>
              <div className="grid grid-cols-4 gap-2 text-center pt-2">
                <div className="p-2 rounded bg-midnight-900 text-xs font-medium text-slate-200">
                  1. Learn
                </div>
                <div className="p-2 rounded bg-midnight-900 text-xs font-medium text-slate-200">
                  2. Apply
                </div>
                <div className="p-2 rounded bg-midnight-900 text-xs font-medium text-slate-200">
                  3. Build
                </div>
                <div className="p-2 rounded bg-midnight-900 text-xs font-medium text-slate-200">
                  4. Present
                </div>
              </div>
            </div>

            <Button href="/learning-development" variant="primary" rightIcon={<ArrowRight className="w-4 h-4" />}>
              Explore Learning & Development
            </Button>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-midnight-950 border border-slate-800 space-y-4">
            <h4 className="text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-cyan" />
              Focus Curricula & Formats
            </h4>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="p-3 rounded-lg bg-midnight-900 border border-slate-800/80">
                <strong className="text-white block mb-0.5">Generative AI & Machine Learning:</strong>
                Deep learning architectures, prompt engineering, and intelligent application deployment.
              </div>
              <div className="p-3 rounded-lg bg-midnight-900 border border-slate-800/80">
                <strong className="text-white block mb-0.5">Design Thinking & Problem Solving:</strong>
                Critical reasoning, analytical decomposition, and human-centered engineering frameworks.
              </div>
              <div className="p-3 rounded-lg bg-midnight-900 border border-slate-800/80">
                <strong className="text-white block mb-0.5">Bootcamps & Industry Hackathons:</strong>
                Collaborative team sprints on authentic industry problem statements under mentorship.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: HR CONSULTING PREVIEW
          Headline: "Building Stronger Organisations Through Better People Practices."
          ========================================================================= */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-midnight-950 border-t border-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1 p-6 sm:p-8 rounded-2xl bg-midnight-900 border border-slate-800 space-y-4">
            <h4 className="text-base font-bold text-white flex items-center gap-2">
              <Users2 className="w-4 h-4 text-brand-mint" />
              Comprehensive HR Advisory Pillars
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
              <div className="p-2.5 rounded-lg bg-midnight-850 border border-slate-800">
                HR Process Consulting
              </div>
              <div className="p-2.5 rounded-lg bg-midnight-850 border border-slate-800">
                HRMS Advisory & Support
              </div>
              <div className="p-2.5 rounded-lg bg-midnight-850 border border-slate-800">
                Recruitment & Talent
              </div>
              <div className="p-2.5 rounded-lg bg-midnight-850 border border-slate-800">
                Employee Lifecycle
              </div>
              <div className="p-2.5 rounded-lg bg-midnight-850 border border-slate-800">
                Payroll Advisory
              </div>
              <div className="p-2.5 rounded-lg bg-midnight-850 border border-slate-800">
                Policies & Documentation
              </div>
            </div>
            <div className="text-[11px] font-mono text-slate-400 pt-2 border-t border-slate-800">
              Consulting Flow: Understand → Analyse → Recommend → Enable
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <Badge variant="mint">Parent Capability: HR Consulting</Badge>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              Building Stronger Organisations Through Better People Practices.
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              From early-stage startups establishing initial governance to growing SMEs automating payroll
              and evaluating HRMS software, our advisory arm ensures people processes become a sustainable
              growth accelerator.
            </p>
            <Button href="/hr-consulting" variant="secondary" rightIcon={<ArrowRight className="w-4 h-4" />}>
              Explore HR Consulting
            </Button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 8: ABOUT THE COMPANY
          Headline: "A Vision Started in 2022."
          ========================================================================= */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-midnight-900 border-t border-slate-800">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <Badge variant="slate">Heritage & Origins</Badge>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            A Vision Started in 2022.
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            <strong className="text-white font-semibold">Vidhwan Techno Solution</strong> was founded in 2022
            by women entrepreneurs driven by a singular purpose: to create meaningful societal and organizational
            impact through technology innovation, student empowerment, and people development.
          </p>
          <p className="text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Vidhwan Labs carries forward this founding ethos by pursuing technological frontiers—anchoring
            ambitious artificial intelligence research in empirical pedagogy and accessible digital products.
          </p>
          <div className="pt-4">
            <Button href="/about" variant="outline">
              Read Our Complete Story
            </Button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 9: FINAL INTERACTIVE CTA
          Headline: "Have an Idea Worth Exploring?"
          ========================================================================= */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-midnight-950 to-midnight-900 border-t border-slate-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-cyan/5 blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-6">
          <Badge variant="cyan" dot>Collaboration & Partnerships</Badge>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight">
            Have an Idea Worth Exploring?
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Let's connect, exchange ideas and create something meaningful together. Whether you are an educational
            institution seeking student development, an enterprise optimizing HR, or an innovator exploring AI.
          </p>
          <div className="pt-4">
            <Button href="/contact" size="lg" variant="primary" rightIcon={<ArrowUpRight className="w-5 h-5" />}>
              Start a Conversation
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
