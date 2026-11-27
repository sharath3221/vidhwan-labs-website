import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Brain,
  Code2,
  Terminal,
  Cpu,
  Layers,
  Lightbulb,
  CheckCircle2,
  BookOpen,
  ArrowRight,
  Sparkles,
  Users2,
  Compass,
  Trophy,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Learning & Development | Vidhwan Techno Solution",
  description:
    "Beyond Degrees. Beyond Textbooks. Beyond Expectations. Future-ready technical training in AI, Machine Learning, Python, and Design Thinking.",
};

export default function LearningDevelopmentPage() {
  const technicalTraining = [
    {
      title: "Artificial Intelligence & Generative AI",
      summary: "Foundations of modern AI, LLM architectures, diffusion models, and generative application development.",
      highlights: ["Transformer architectures", "Retrieval-Augmented Generation (RAG)", "Autonomous Agent frameworks"],
    },
    {
      title: "Machine Learning & Deep Learning",
      summary: "Supervised and unsupervised learning, convolutional neural networks, model training, and evaluation metrics.",
      highlights: ["Statistical modeling & regression", "Computer vision & NLP", "Model optimization & tuning"],
    },
    {
      title: "Python Programming & AI App Development",
      summary: "Writing clean, idiomatic Python, building asynchronous backend APIs, and deploying production-grade AI microservices.",
      highlights: ["Object-oriented & functional Python", "FastAPI / modern asynchronous runtimes", "Docker containerization"],
    },
    {
      title: "Prompt Engineering & Large Language Models",
      summary: "Systematic prompt design, few-shot conditioning, structured JSON output enforcement, and semantic caching.",
      highlights: ["Chain-of-thought prompting", "Deterministic guardrails", "Token & latency optimization"],
    },
    {
      title: "Data Analytics & Intelligent Applications",
      summary: "Exploratory data analysis, automated data pipelines, predictive feature engineering, and executive dashboards.",
      highlights: ["Pandas, NumPy & Polars dataframes", "Predictive modeling", "Interactive visual analytics"],
    },
    {
      title: "Emerging Technology Trends",
      summary: "Tracking the edge of technology innovation: edge AI deployment, multi-modal systems, and autonomous robotics.",
      highlights: ["Edge compute & quantization", "Multi-modal model integration", "Synthetic data generation"],
    },
  ];

  const thinkingPrograms = [
    {
      title: "Design Thinking",
      description: "Human-centric problem decomposition, user empathy mapping, rapid low-fidelity prototyping, and empirical iteration.",
    },
    {
      title: "Problem Solving",
      description: "Deconstructing ambiguous dilemmas into solvable algorithmic sub-problems, managing constraints, and root-cause analysis.",
    },
    {
      title: "Critical Thinking",
      description: "Evaluating technical trade-offs, questioning underlying assumptions, and validating algorithmic validity.",
    },
    {
      title: "Logical & Analytical Thinking",
      description: "Mathematical reasoning, formal verification of logic trees, inductive and deductive problem-solving drills.",
    },
    {
      title: "Creative Thinking & Innovation",
      description: "Divergent ideation, lateral thinking exercises, and cross-pollinating concepts across disparate scientific disciplines.",
    },
  ];

  const fourStages = [
    {
      step: "01",
      name: "Learn",
      title: "Conceptual Grounding",
      description:
        "Students build mental models through structured, rigorous foundational lectures, live demonstrations, and interactive conceptual breakdowns.",
    },
    {
      step: "02",
      name: "Apply",
      title: "Targeted Hands-On Practice",
      description:
        "Immediate reinforcement of concepts through guided coding labs, algorithmic drills, and scaffolded exercises with real-time feedback.",
    },
    {
      step: "03",
      name: "Build",
      title: "Real-World Engineering",
      description:
        "Multidisciplinary teams tackle unscripted industry problem statements, building functional software, systems, and AI pipelines.",
    },
    {
      step: "04",
      name: "Present",
      title: "Technical Defence & Poise",
      description:
        "Students defend their architecture, explain design decisions, and present their working prototypes before engineering mentors.",
    },
  ];

  const programFormats = [
    "Intensive Technical Bootcamps",
    "Hands-On Weekend Workshops",
    "Semester-Long Project-Based Learning Modules",
    "Industry-Style Problem Hackathons",
    "Collaborative Team Sprints",
    "Personalized 1-on-1 & Small-Group Mentorship",
    "Placement Accelerator Regimens",
  ];

  return (
    <div className="flex flex-col w-full pt-28 pb-20">
      {/* =========================================================================
          HERO SECTION
          Headline: "Beyond Degrees. Beyond Textbooks. Beyond Expectations."
          ========================================================================= */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-7xl mx-auto w-full">
        <div className="max-w-4xl space-y-6">
          <Badge variant="blue">Vidhwan Techno Solution • Learning & Development</Badge>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.15]">
            Beyond Degrees. <br />
            Beyond Textbooks. <br />
            <span className="text-gradient-cyan">Beyond Expectations.</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed">
            In a fast-accelerating technology landscape, memorizing static textbooks is insufficient.
            We equip learners with practical engineering intuition, algorithmic fluency, and design-thinking
            frameworks that produce real-world professional readiness.
          </p>
        </div>
      </section>

      {/* =========================================================================
          THE 4-STAGE METHODOLOGY
          Learn → Apply → Build → Present
          ========================================================================= */}
      <section id="methodology" className="px-4 sm:px-6 lg:px-8 py-20 bg-midnight-950 border-t border-b border-slate-800">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="max-w-3xl space-y-3">
            <Badge variant="mint">Our Proven Methodology</Badge>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              The 4-Stage Learning Architecture
            </h2>
            <p className="text-sm text-slate-400">
              A structured pedagogical flow that bridges the gap between passive theoretical exposure and
              active engineering mastery: Learn → Apply → Build → Present.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {fourStages.map((st) => (
              <div
                key={st.step}
                className="p-6 rounded-2xl bg-midnight-900 border border-slate-800 hover:border-brand-cyan/40 transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-mono font-bold text-brand-cyan">
                      {st.step}
                    </span>
                    <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                      Stage {st.step}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-white">
                    {st.name}
                  </h3>
                  <div className="text-xs font-medium text-brand-cyan">
                    {st.title}
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {st.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          TECHNICAL TRAINING CURRICULA
          ========================================================================= */}
      <section id="technical" className="px-4 sm:px-6 lg:px-8 py-20 max-w-7xl mx-auto w-full space-y-12">
        <div className="max-w-3xl space-y-3">
          <Badge variant="cyan">Technical Excellence</Badge>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Advanced Technical Training Curricula
          </h2>
          <p className="text-sm text-slate-400">
            Intensive, hands-on tracks delivered in collaboration with partner engineering colleges and technical institutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {technicalTraining.map((tech) => (
            <div
              key={tech.title}
              className="p-6 rounded-2xl bg-midnight-950 border border-slate-800 hover:border-brand-blue/50 transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <h3 className="text-base font-bold text-white">{tech.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {tech.summary}
                </p>
                <ul className="space-y-1.5 pt-2 border-t border-slate-800 text-[11px] text-slate-300">
                  {tech.highlights.map((h, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          THINKING & INNOVATION PROGRAMMES
          ========================================================================= */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-midnight-950 border-t border-b border-slate-800">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="max-w-3xl space-y-3">
            <Badge variant="mint">Cognitive Frameworks</Badge>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              Thinking & Innovation Programmes
            </h2>
            <p className="text-sm text-slate-400">
              Cultivating the analytical mindset required to navigate unstructured problems, design resilient systems, and lead technological innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {thinkingPrograms.map((prog) => (
              <div
                key={prog.title}
                className="p-6 rounded-2xl bg-midnight-900 border border-slate-800 hover:border-brand-mint/40 transition-all"
              >
                <h3 className="text-base font-bold text-white mb-2">{prog.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {prog.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          PROGRAMME FORMATS & ACADEMIC COLLABORATION
          ========================================================================= */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 max-w-7xl mx-auto w-full">
        <div className="p-8 sm:p-10 rounded-3xl bg-midnight-900 border border-slate-800 space-y-8">
          <div className="max-w-3xl space-y-3">
            <Badge variant="slate">Delivery Models</Badge>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
              Flexible Programme Formats
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              We collaborate with colleges, departments, and educational organizations to tailor delivery
              schedules to academic semesters and placement timelines.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {programFormats.map((fmt, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-midnight-950 border border-slate-800 flex items-center gap-3 text-xs text-slate-200"
              >
                <CheckCircle2 className="w-4 h-4 text-brand-cyan shrink-0" />
                <span>{fmt}</span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-slate-400">
              Interested in scheduling a technical training cohort or campus bootcamp?
            </span>
            <Button href="/contact?type=Student+Training" variant="primary">
              Discuss Academic Collaboration
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
