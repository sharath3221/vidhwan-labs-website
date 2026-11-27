"use client";

import React from "react";
import { Search, Compass, FlaskConical, Wrench, RefreshCw, ArrowRight } from "lucide-react";

interface Step {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const InnovationPhilosophyFlow: React.FC = () => {
  const steps: Step[] = [
    {
      title: "Identify",
      description: "Detect latent frictions, human bottlenecks, and real-world technology opportunities.",
      icon: <Search className="w-5 h-5 text-brand-cyan" />,
    },
    {
      title: "Understand",
      description: "Deep diagnostic research, cognitive modeling, and user journey mapping.",
      icon: <Compass className="w-5 h-5 text-brand-blue" />,
    },
    {
      title: "Experiment",
      description: "Rapid algorithmic prototyping, prompt iterations, and proof-of-concept tests.",
      icon: <FlaskConical className="w-5 h-5 text-brand-mint" />,
    },
    {
      title: "Build",
      description: "Robust, scalable, production-grade engineering with clean system abstractions.",
      icon: <Wrench className="w-5 h-5 text-brand-cyan" />,
    },
    {
      title: "Improve",
      description: "Empirical telemetry, learner feedback loops, and continuous model refinement.",
      icon: <RefreshCw className="w-5 h-5 text-brand-blue" />,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
      {steps.map((step, index) => (
        <div
          key={step.title}
          className="relative group p-5 rounded-2xl bg-midnight-900/90 border border-slate-800 hover:border-brand-cyan/50 transition-all duration-300 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 rounded-xl bg-midnight-800 border border-slate-700/60 group-hover:scale-110 transition-transform">
                {step.icon}
              </div>
              <span className="font-mono text-xs text-slate-500 font-bold">
                0{index + 1}
              </span>
            </div>

            <h4 className="text-base font-bold text-white mb-2 group-hover:text-brand-cyan transition-colors">
              {step.title}
            </h4>

            <p className="text-xs text-slate-400 leading-relaxed">
              {step.description}
            </p>
          </div>

          {index < steps.length - 1 && (
            <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-6 h-6 rounded-full bg-midnight-800 border border-slate-700 items-center justify-center text-slate-400">
              <ArrowRight className="w-3 h-3 text-brand-cyan" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
