import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Users2,
  FileCheck2,
  Briefcase,
  UserCheck,
  Calculator,
  FileText,
  TrendingUp,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Search,
  LineChart,
  ClipboardList,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "HR Consulting & Advisory | Vidhwan Techno Solution",
  description:
    "People First. Processes Smarter. Organisations Stronger. Strategic HR process consulting, HRMS advisory, and employee lifecycle management.",
};

export default function HrConsultingPage() {
  const sevenServices = [
    {
      id: "process-consulting",
      number: "01",
      title: "HR Process Consulting",
      icon: <ClipboardList className="w-5 h-5 text-brand-cyan" />,
      description:
        "Auditing existing human resource workflows, identifying compliance bottlenecks, and engineering streamlined, repeatable operational procedures.",
      value:
        "Eliminates operational chaos, reduces administrative overhead, and establishes a scalable foundation for rapid team expansion.",
    },
    {
      id: "hrms-advisory",
      number: "02",
      title: "HRMS Advisory & Implementation Support",
      icon: <LineChart className="w-5 h-5 text-brand-blue" />,
      description:
        "Vendor-neutral evaluation, feature mapping, data migration governance, and hands-on change management during enterprise software rollouts.",
      value:
        "Prevents costly procurement mistakes, guarantees smooth adoption, and ensures software aligns with actual team workflows.",
    },
    {
      id: "recruitment",
      number: "03",
      title: "Recruitment & Talent Acquisition",
      icon: <Briefcase className="w-5 h-5 text-brand-mint" />,
      description:
        "Structured competency-based job descriptions, candidate sourcing strategies, technical screening rubrics, and structured interview loops.",
      value:
        "Reduces time-to-hire, elevates candidate quality, and creates consistent, bias-minimized hiring experiences.",
    },
    {
      id: "lifecycle",
      number: "04",
      title: "Employee Lifecycle Management",
      icon: <UserCheck className="w-5 h-5 text-brand-cyan" />,
      description:
        "Designing seamless onboarding journeys, clear probation benchmarks, role transitions, retention frameworks, and structured exit protocols.",
      value:
        "Boosts 90-day new hire retention, safeguards company intellectual property, and maintains positive employer brand equity.",
    },
    {
      id: "payroll",
      number: "05",
      title: "Payroll & HR Operations Advisory",
      icon: <Calculator className="w-5 h-5 text-brand-blue" />,
      description:
        "Salary structure advisory, statutory compliance reviews, tax withholding frameworks, leave ledger governance, and benefits design.",
      value:
        "Guarantees statutory compliance, eliminates payroll calculation errors, and establishes employee trust in compensation accuracy.",
    },
    {
      id: "policies",
      number: "06",
      title: "HR Policies & Documentation",
      icon: <FileText className="w-5 h-5 text-brand-mint" />,
      description:
        "Drafting comprehensive employee handbooks, remote-work guidelines, POSH compliance policies, code of conduct, and confidentiality agreements.",
      value:
        "Protects the organization legally, provides clear behavioral standards, and fosters a respectful, compliant workplace culture.",
    },
    {
      id: "performance",
      number: "07",
      title: "Performance & Employee Engagement",
      icon: <TrendingUp className="w-5 h-5 text-brand-cyan" />,
      description:
        "Formulating objective OKR / KPI frameworks, continuous feedback rhythms, 360-degree appraisals, and recognition initiatives.",
      value:
        "Aligns individual daily contributions with executive strategy, elevates employee motivation, and identifies high-potential leadership.",
    },
  ];

  const consultingApproach = [
    {
      step: "01",
      name: "Understand",
      summary: "Immersion into business goals, team structure, current pain points, and organizational culture.",
    },
    {
      step: "02",
      name: "Analyse",
      summary: "Comprehensive audit of existing documents, compliance status, workflow bottlenecks, and data gaps.",
    },
    {
      step: "03",
      name: "Recommend",
      summary: "Tailored strategic roadmap, policy blueprints, HRMS recommendations, and implementation timelines.",
    },
    {
      step: "04",
      name: "Enable",
      summary: "Hands-on rollout, team training, system configuration support, and ongoing review checkpoints.",
    },
  ];

  const targetOrganizations = [
    {
      category: "Early-Stage Startups (10 - 50 Team Members)",
      need: "Establishing formal policies, onboarding flows, and statutory compliance from the ground up without hiring an expensive internal HR leadership team.",
    },
    {
      category: "Scaling SMEs & Mid-Market Enterprises",
      need: "Transitioning away from spreadsheets and manual tracking towards automated HR operations and structured performance appraisal frameworks.",
    },
    {
      category: "Growing Tech & Services Companies",
      need: "Rapid talent acquisition, technical competency assessment design, and retention strategies in highly competitive labor markets.",
    },
    {
      category: "Businesses Evaluating HRMS Solutions",
      need: "Vendor-neutral software comparison, RFP management, data migration auditing, and user adoption change management.",
    },
  ];

  return (
    <div className="flex flex-col w-full pt-28 pb-20">
      {/* =========================================================================
          HERO SECTION
          Headline: "People First. Processes Smarter. Organisations Stronger."
          ========================================================================= */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-7xl mx-auto w-full">
        <div className="max-w-4xl space-y-6">
          <Badge variant="mint">Vidhwan Techno Solution • HR Advisory</Badge>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.15]">
            People First. <br />
            Processes Smarter. <br />
            <span className="text-gradient-cyan">Organisations Stronger.</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed">
            Strategic HR advisory designed to help growing enterprises, startups, and institutions transition
            from ad-hoc people management to robust, compliant, and human-centered organizational excellence.
          </p>
        </div>
      </section>

      {/* =========================================================================
          THE CONSULTING APPROACH
          Understand → Analyse → Recommend → Enable
          ========================================================================= */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-midnight-950 border-t border-b border-slate-800">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="max-w-3xl space-y-3">
            <Badge variant="cyan">Strategic Framework</Badge>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              Our 4-Step Consulting Approach
            </h2>
            <p className="text-sm text-slate-400">
              We never apply generic templates. Our engagements follow a disciplined diagnostic progression:
              Understand → Analyse → Recommend → Enable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {consultingApproach.map((app) => (
              <div
                key={app.step}
                className="p-6 rounded-2xl bg-midnight-900 border border-slate-800 hover:border-brand-mint/40 transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-mono font-bold text-brand-mint">
                      {app.step}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                      Phase {app.step}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-white">
                    {app.name}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {app.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SEVEN CORE SERVICE PILLARS
          ========================================================================= */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 max-w-7xl mx-auto w-full space-y-12">
        <div className="max-w-3xl space-y-3">
          <Badge variant="blue">Service Catalog</Badge>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Seven Pillars of HR Advisory
          </h2>
          <p className="text-sm text-slate-400">
            Comprehensive domain expertise covering the entire employee lifecycle and organizational infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sevenServices.map((svc) => (
            <div
              key={svc.id}
              className="p-6 rounded-2xl bg-midnight-950 border border-slate-800 hover:border-brand-cyan/40 transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-midnight-900 border border-slate-700/60 flex items-center justify-center">
                    {svc.icon}
                  </div>
                  <span className="font-mono text-xs text-slate-400 font-bold">
                    {svc.number}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white">{svc.title}</h3>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {svc.description}
                </p>

                <div className="p-3 rounded-lg bg-midnight-900 border border-slate-800/80 text-[11px] text-slate-300">
                  <strong className="text-brand-cyan block mb-0.5">Strategic Impact:</strong>
                  {svc.value}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          TARGET ORGANISATIONS
          ========================================================================= */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-midnight-950 border-t border-b border-slate-800">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="max-w-3xl space-y-3">
            <Badge variant="slate">Who We Serve</Badge>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              Organizations That Benefit Most
            </h2>
            <p className="text-sm text-slate-400">
              Our consulting engagements are tailored to organizations reaching key inflection points in their growth trajectory.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {targetOrganizations.map((org, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-midnight-900 border border-slate-800 flex items-start gap-4"
              >
                <div className="p-2.5 rounded-xl bg-midnight-850 border border-slate-700 shrink-0 mt-1">
                  <CheckCircle2 className="w-4 h-4 text-brand-mint" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-white">{org.category}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {org.need}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-8 rounded-2xl bg-midnight-900 border border-brand-mint/30 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <h4 className="text-lg font-bold text-white">
                Ready to Upgrade Your People Infrastructure?
              </h4>
              <p className="text-xs text-slate-300">
                Schedule a confidential diagnostic conversation with our senior HR advisory practice.
              </p>
            </div>
            <Button href="/contact?type=HR+Consulting" variant="primary">
              Book HR Advisory Consultation
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
