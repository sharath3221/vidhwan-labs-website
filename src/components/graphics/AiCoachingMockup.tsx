"use client";

import React, { useState } from "react";
import {
  Code,
  BookOpen,
  MessageSquare,
  CheckCircle2,
  TrendingUp,
  BrainCircuit,
  Sparkles,
  Target,
  Clock,
  ChevronRight,
  Award,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";

export const AiCoachingMockup: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"placement" | "school" | "adult">("placement");

  return (
    <div className="w-full bg-midnight-950/90 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden backdrop-blur-md">
      {/* Top Application Header Bar */}
      <div className="px-5 py-3.5 bg-midnight-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <div className="h-4 w-px bg-slate-800" />
          <div className="flex items-center gap-2">
            <BrainCircuit className="w-4 h-4 text-brand-cyan" />
            <span className="text-xs font-mono font-medium text-slate-200">
              Vidhwan AI Coaching Platform Prototype
            </span>
          </div>
        </div>

        {/* Global Platform Development Status Indicator */}
        <div className="flex items-center gap-2">
          <Badge variant="amber" size="sm" dot>
            Development Prototype
          </Badge>
          <span className="text-[11px] text-slate-400 font-mono hidden sm:inline">
            Status: Internal Verification
          </span>
        </div>
      </div>

      {/* Audience Selector Tabs */}
      <div className="px-5 pt-4 bg-midnight-900/60 border-b border-slate-800 flex flex-wrap items-center gap-2">
        <button
          onClick={() => setActiveTab("placement")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-t-lg text-xs font-medium transition-all border-b-2 ${
            activeTab === "placement"
              ? "text-brand-cyan border-brand-cyan bg-midnight-850 font-semibold"
              : "text-slate-400 border-transparent hover:text-slate-200 hover:bg-midnight-850/50"
          }`}
        >
          <Code className="w-3.5 h-3.5" />
          <span>Placement Preparation</span>
          <span className="px-1.5 py-0.2 rounded text-[10px] bg-emerald-500/20 text-emerald-300 font-mono ml-1">
            Piloted (30+ Students)
          </span>
        </button>

        <button
          onClick={() => setActiveTab("school")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-t-lg text-xs font-medium transition-all border-b-2 ${
            activeTab === "school"
              ? "text-brand-cyan border-brand-cyan bg-midnight-850 font-semibold"
              : "text-slate-400 border-transparent hover:text-slate-200 hover:bg-midnight-850/50"
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>School Revision</span>
          <span className="px-1.5 py-0.2 rounded text-[10px] bg-brand-cyan/20 text-brand-cyan font-mono ml-1">
            Proof Pack
          </span>
        </button>

        <button
          onClick={() => setActiveTab("adult")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-t-lg text-xs font-medium transition-all border-b-2 ${
            activeTab === "adult"
              ? "text-brand-cyan border-brand-cyan bg-midnight-850 font-semibold"
              : "text-slate-400 border-transparent hover:text-slate-200 hover:bg-midnight-850/50"
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Adult Skills & English</span>
          <span className="px-1.5 py-0.2 rounded text-[10px] bg-amber-500/20 text-amber-300 font-mono ml-1">
            Small Pilot
          </span>
        </button>
      </div>

      {/* Main Interface Content Area */}
      <div className="p-5 sm:p-6 space-y-6">
        {/* Audience-Specific Header Description */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-midnight-850/80 border border-slate-800">
          <div>
            <h4 className="text-sm font-semibold text-white flex items-center gap-2">
              {activeTab === "placement" && "Placement & Technical Career Preparation Track"}
              {activeTab === "school" && "Intelligent School Revision & Concept Clarification"}
              {activeTab === "adult" && "Adult Professional Communication & Spoken English"}
            </h4>
            <p className="text-xs text-slate-400 mt-0.5">
              {activeTab === "placement" &&
                "Targeted cognitive coaching for algorithmic DSA, aptitude mastery, and technical interview simulations."}
              {activeTab === "school" &&
                "Structured topic-based quizzes, step-by-step AI concept explanations, and revision scheduling."}
              {activeTab === "adult" &&
                "Interactive conversational role-play, pronunciation guidance, and personalized business English sessions."}
            </p>
          </div>

          <div className="shrink-0">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono px-3 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
              <span className="w-2 h-2 rounded-full bg-brand-cyan" />
              {activeTab === "placement" && "Status: Built & 30+ Student Pilot Complete"}
              {activeTab === "school" && "Status: Proof Pack Experimental Prototype"}
              {activeTab === "adult" && "Status: Proof Pack & Small Pilot In-Progress"}
            </span>
          </div>
        </div>

        {/* Dashboard Grid Modules */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Column 1: Daily Learning Plan & Progress */}
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-midnight-900 border border-slate-800">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5 text-brand-cyan" /> Daily Learning Plan
                </span>
                <span className="text-[10px] font-mono text-brand-cyan">Day 14 of 30</span>
              </div>

              <div className="space-y-2">
                {activeTab === "placement" ? (
                  <>
                    <div className="p-2.5 rounded-lg bg-midnight-800/80 border border-slate-700/60 flex items-center justify-between text-xs">
                      <span className="text-slate-200">Binary Tree Traversals</span>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div className="p-2.5 rounded-lg bg-midnight-800/80 border border-brand-cyan/40 flex items-center justify-between text-xs">
                      <span className="text-brand-cyan font-medium">Dynamic Programming: Memoization</span>
                      <span className="text-[10px] font-mono text-brand-cyan animate-pulse">In Progress</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-midnight-800/40 border border-slate-800 flex items-center justify-between text-xs text-slate-400">
                      <span>Quantitative Aptitude: Probability</span>
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                    </div>
                  </>
                ) : activeTab === "school" ? (
                  <>
                    <div className="p-2.5 rounded-lg bg-midnight-800/80 border border-slate-700/60 flex items-center justify-between text-xs">
                      <span className="text-slate-200">Cellular Respiration Quiz</span>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div className="p-2.5 rounded-lg bg-midnight-800/80 border border-brand-cyan/40 flex items-center justify-between text-xs">
                      <span className="text-brand-cyan font-medium">Quadratic Equations & Roots</span>
                      <span className="text-[10px] font-mono text-brand-cyan animate-pulse">Up Next</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-midnight-800/40 border border-slate-800 flex items-center justify-between text-xs text-slate-400">
                      <span>Electromagnetism Formulas</span>
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="p-2.5 rounded-lg bg-midnight-800/80 border border-slate-700/60 flex items-center justify-between text-xs">
                      <span className="text-slate-200">Professional Email Tone Analysis</span>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div className="p-2.5 rounded-lg bg-midnight-800/80 border border-brand-cyan/40 flex items-center justify-between text-xs">
                      <span className="text-brand-cyan font-medium">Client Meeting Role-play</span>
                      <span className="text-[10px] font-mono text-brand-cyan animate-pulse">Active Session</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-midnight-800/40 border border-slate-800 flex items-center justify-between text-xs text-slate-400">
                      <span>Vocabulary: Nuanced Negotiation</span>
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Quick Metrics */}
            <div className="p-4 rounded-xl bg-midnight-900 border border-slate-800">
              <span className="text-xs font-semibold text-slate-200 flex items-center gap-1.5 mb-3">
                <TrendingUp className="w-3.5 h-3.5 text-brand-blue" /> Adaptive Progress
              </span>
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-slate-400">Concept Mastery</span>
                    <span className="text-brand-cyan font-mono font-medium">78%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-brand-cyan to-brand-blue w-[78%]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-slate-400">Problem Retention Rate</span>
                    <span className="text-brand-mint font-mono font-medium">84%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-mint w-[84%]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Topic-wise Progress & Skill Mastery Matrix */}
          <div className="p-4 rounded-xl bg-midnight-900 border border-slate-800 space-y-4">
            <span className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-brand-cyan" /> Skill Mastery Matrix
            </span>

            <div className="space-y-3">
              {activeTab === "placement" ? (
                <>
                  <div className="p-3 rounded-lg bg-midnight-850 border border-slate-800">
                    <div className="flex justify-between items-center text-xs mb-1.5">
                      <span className="font-medium text-slate-200">Data Structures & Algorithms</span>
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                        Proficient
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      Strong recursion & graphs; recommended reinforcement in Segment Trees.
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-midnight-850 border border-slate-800">
                    <div className="flex justify-between items-center text-xs mb-1.5">
                      <span className="font-medium text-slate-200">Technical Interview Poise</span>
                      <span className="text-[10px] font-mono text-brand-blue bg-brand-blue/10 px-1.5 py-0.5 rounded">
                        Developing
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      Edge-case articulation improved by 42% over 6 mock sessions.
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-midnight-850 border border-slate-800">
                    <div className="flex justify-between items-center text-xs mb-1.5">
                      <span className="font-medium text-slate-200">Core CS Fundamentals</span>
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                        Mastered
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      OS concurrency, memory management, and ACID transactions verified.
                    </p>
                  </div>
                </>
              ) : activeTab === "school" ? (
                <>
                  <div className="p-3 rounded-lg bg-midnight-850 border border-slate-800">
                    <div className="flex justify-between items-center text-xs mb-1.5">
                      <span className="font-medium text-slate-200">Mathematics: Algebra & Calculus</span>
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                        Strong
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      92% accuracy on polynomial factorization; revision scheduled.
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-midnight-850 border border-slate-800">
                    <div className="flex justify-between items-center text-xs mb-1.5">
                      <span className="font-medium text-slate-200">Physics: Mechanics</span>
                      <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded">
                        Needs Review
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      Free-body diagram coordinate transformations require additional practice.
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="p-3 rounded-lg bg-midnight-850 border border-slate-800">
                    <div className="flex justify-between items-center text-xs mb-1.5">
                      <span className="font-medium text-slate-200">Spoken Fluency & Cadence</span>
                      <span className="text-[10px] font-mono text-brand-cyan bg-brand-cyan/10 px-1.5 py-0.5 rounded">
                        Accelerating
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      Filler words decreased from 12/min to 3/min during simulation.
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-midnight-850 border border-slate-800">
                    <div className="flex justify-between items-center text-xs mb-1.5">
                      <span className="font-medium text-slate-200">Executive Vocabulary</span>
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                        Proficient
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      High retention of professional transition phrases in cross-functional dialogue.
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Column 3: Real-Time AI Feedback Stream */}
          <div className="p-4 rounded-xl bg-midnight-900 border border-slate-800 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-brand-cyan" /> Intelligent AI Feedback
                </span>
                <span className="text-[10px] font-mono text-brand-mint bg-brand-mint/10 px-2 py-0.5 rounded">
                  Live Coach
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-midnight-950/80 border border-brand-cyan/20 space-y-2 text-xs">
                <div className="flex items-center gap-2 text-brand-cyan font-mono text-[11px]">
                  <BrainCircuit className="w-3.5 h-3.5" />
                  <span>Cognitive Diagnostic Agent:</span>
                </div>
                <p className="text-slate-300 leading-relaxed text-[11px]">
                  {activeTab === "placement" &&
                    "\"You correctly identified the greedy sub-structure in problem #412. However, consider the worst-case space complexity when recursion depth exceeds 10^4. Can we eliminate auxiliary call-stack frames with an iterative two-pointer state?\""}
                  {activeTab === "school" &&
                    "\"Great work isolating the variable! Notice that when multiplying both sides of an inequality by a negative coefficient, the directional operator must invert. Let's try this similar practice question.\""}
                  {activeTab === "adult" &&
                    "\"In your negotiation role-play, stating 'I propose we align on the initial timeline' sounds noticeably more authoritative than 'I was thinking maybe we could finish early'. Excellent tonal recalibration!\""}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
              <span className="text-[11px] text-slate-400">Scaffolded hint available</span>
              <button className="inline-flex items-center gap-1 text-xs text-brand-cyan hover:underline font-medium">
                <span>View Hint (Level 1)</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
