"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Compass, Sparkles, ChevronDown } from "lucide-react";

interface JourneyStep {
  currentPath: string;
  stepNumber: number;
  totalSteps: number;
  nextPath: string;
  nextTitle: string;
  nextSubtitle: string;
  nextBadge: string;
}

const JOURNEY_STEPS: JourneyStep[] = [
  {
    currentPath: "/",
    stepNumber: 1,
    totalSteps: 7,
    nextPath: "/ai-solutions",
    nextTitle: "AI Solutions / Vidhwan Labs",
    nextSubtitle: "Explore our 5 focus areas and the Multi-Purpose AI Coaching Platform specification.",
    nextBadge: "Chapter 02 / 07",
  },
  {
    currentPath: "/ai-solutions",
    stepNumber: 2,
    totalSteps: 7,
    nextPath: "/learning-development",
    nextTitle: "Learning & Development",
    nextSubtitle: "Technical training, thinking programs, and our Learn-Apply-Build-Present methodology.",
    nextBadge: "Chapter 03 / 07",
  },
  {
    currentPath: "/learning-development",
    stepNumber: 3,
    totalSteps: 7,
    nextPath: "/hr-consulting",
    nextTitle: "HR Consulting & Advisory",
    nextSubtitle: "Strategic workforce advisory, HRMS systems, and capability enablement.",
    nextBadge: "Chapter 04 / 07",
  },
  {
    currentPath: "/hr-consulting",
    stepNumber: 4,
    totalSteps: 7,
    nextPath: "/about",
    nextTitle: "About Us & Heritage",
    nextSubtitle: "Company heritage (Est. 2022), 5 mission pillars, and verified core values.",
    nextBadge: "Chapter 05 / 07",
  },
  {
    currentPath: "/about",
    stepNumber: 5,
    totalSteps: 7,
    nextPath: "/insights",
    nextTitle: "Research & Insights",
    nextSubtitle: "Explore research publications, responsible AI frameworks, and technical analysis.",
    nextBadge: "Chapter 06 / 07",
  },
  {
    currentPath: "/insights",
    stepNumber: 6,
    totalSteps: 7,
    nextPath: "/contact",
    nextTitle: "Contact & Partnerships",
    nextSubtitle: "Initiate a conversation, pilot an AI coaching track, or partner with us.",
    nextBadge: "Chapter 07 / 07",
  },
  {
    currentPath: "/contact",
    stepNumber: 7,
    totalSteps: 7,
    nextPath: "/",
    nextTitle: "Return to Home Overview",
    nextSubtitle: "Journey complete. Return to the Vidhwan Labs home experience.",
    nextBadge: "Cycle Complete",
  },
];

export const PageJourneyTransition: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();

  const [stepData, setStepData] = useState<JourneyStep | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0); // 0 to 100
  const [isNearBottom, setIsNearBottom] = useState(false);
  const [isAdvancing, setIsAdvancing] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartYRef = useRef<number | null>(null);
  const accumulatedDeltaRef = useRef(0);
  const isNavigatingRef = useRef(false);
  const decayTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Check reduced motion
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Determine current step based on pathname
  useEffect(() => {
    isNavigatingRef.current = false;
    setIsAdvancing(false);
    setScrollProgress(0);
    accumulatedDeltaRef.current = 0;

    // Direct match
    const exactMatch = JOURNEY_STEPS.find((s) => s.currentPath === pathname);
    if (exactMatch) {
      setStepData(exactMatch);
      return;
    }

    // Dynamic insights page
    if (pathname.startsWith("/insights/")) {
      setStepData({
        currentPath: pathname,
        stepNumber: 6,
        totalSteps: 7,
        nextPath: "/insights",
        nextTitle: "All Research & Insights",
        nextSubtitle: "Return to our research publications, technical perspectives, and analysis.",
        nextBadge: "Research Archive",
      });
      return;
    }

    // Hide on legal pages or unknown routes
    setStepData(null);
  }, [pathname]);

  // Navigate to next page with transition
  const triggerNavigation = useCallback(
    (targetPath: string) => {
      if (isNavigatingRef.current) return;
      isNavigatingRef.current = true;
      setIsAdvancing(true);

      const delay = reducedMotion ? 50 : 350;
      setTimeout(() => {
        router.push(targetPath);
        // Reset scroll position on destination
        window.scrollTo({ top: 0, behavior: "instant" });
      }, delay);
    },
    [router, reducedMotion]
  );

  // Listen to window scroll position to determine if user is near bottom
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // Bottom threshold: within 250px of document bottom
      const distanceToBottom = docHeight - (scrollY + windowHeight);
      const nearBottom = distanceToBottom <= 250;
      setIsNearBottom(nearBottom);

      // Reset accumulated scroll if scrolled up
      if (distanceToBottom > 400 && scrollProgress > 0) {
        setScrollProgress(0);
        accumulatedDeltaRef.current = 0;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrollProgress]);

  // Wheel listener for natural downward scroll momentum at the bottom
  useEffect(() => {
    if (!stepData) return;

    const handleWheel = (e: WheelEvent) => {
      if (!isNearBottom || isNavigatingRef.current) return;

      // Only respond to downward scroll intent (deltaY > 0)
      if (e.deltaY > 0) {
        // Accumulate downward delta
        accumulatedDeltaRef.current += e.deltaY;

        // Threshold of ~250px downward scroll delta to trigger
        const targetThreshold = 240;
        const currentPercent = Math.min(
          100,
          Math.round((accumulatedDeltaRef.current / targetThreshold) * 100)
        );

        setScrollProgress(currentPercent);

        if (currentPercent >= 100) {
          triggerNavigation(stepData.nextPath);
        } else {
          // Reset decay timer: if user stops scrolling, slowly decay back
          if (decayTimeoutRef.current) clearTimeout(decayTimeoutRef.current);
          decayTimeoutRef.current = setTimeout(() => {
            const decayInterval = setInterval(() => {
              accumulatedDeltaRef.current = Math.max(0, accumulatedDeltaRef.current - 35);
              const decayedPercent = Math.min(
                100,
                Math.round((accumulatedDeltaRef.current / targetThreshold) * 100)
              );
              setScrollProgress(decayedPercent);
              if (accumulatedDeltaRef.current <= 0) {
                clearInterval(decayInterval);
              }
            }, 30);
          }, 350);
        }
      } else if (e.deltaY < -15) {
        // Scrolled up: cancel immediately
        accumulatedDeltaRef.current = 0;
        setScrollProgress(0);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    return () => {
      window.removeEventListener("wheel", handleWheel);
      if (decayTimeoutRef.current) clearTimeout(decayTimeoutRef.current);
    };
  }, [isNearBottom, stepData, triggerNavigation]);

  // Touch listener for mobile devices
  useEffect(() => {
    if (!stepData) return;

    const handleTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isNearBottom || touchStartYRef.current === null || isNavigatingRef.current) return;

      const currentY = e.touches[0].clientY;
      const deltaY = touchStartYRef.current - currentY; // positive when pulling up (scrolling down)

      if (deltaY > 20) {
        accumulatedDeltaRef.current = deltaY * 2.5;
        const targetThreshold = 220;
        const currentPercent = Math.min(
          100,
          Math.round((accumulatedDeltaRef.current / targetThreshold) * 100)
        );
        setScrollProgress(currentPercent);

        if (currentPercent >= 100) {
          triggerNavigation(stepData.nextPath);
        }
      }
    };

    const handleTouchEnd = () => {
      touchStartYRef.current = null;
      if (scrollProgress < 100 && !isNavigatingRef.current) {
        setTimeout(() => {
          accumulatedDeltaRef.current = 0;
          setScrollProgress(0);
        }, 300);
      }
    };

    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [isNearBottom, scrollProgress, stepData, triggerNavigation]);

  if (!stepData) return null;

  // SVG circular progress calculation
  const circleRadius = 24;
  const circumference = 2 * Math.PI * circleRadius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <aside
      aria-label="Next Chapter Navigation"
      ref={containerRef}
      className={`relative w-full border-t border-slate-800/80 bg-gradient-to-b from-midnight-900 via-midnight-950 to-midnight-950 text-slate-100 transition-all duration-300 ${
        isAdvancing ? "opacity-40 scale-[0.99]" : "opacity-100 scale-100"
      }`}
    >
      {/* Background glow gradient */}
      <div className="absolute inset-0 bg-radial-gradient from-brand-cyan/5 via-transparent to-transparent pointer-events-none" />

      {/* Advancing overlay message */}
      {isAdvancing && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-midnight-950/80 backdrop-blur-sm">
          <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-midnight-900 border border-brand-cyan/40 shadow-xl text-brand-cyan font-mono text-sm animate-pulse">
            <Sparkles className="w-4 h-4" />
            <span>Advancing to {stepData.nextTitle}...</span>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 hover:border-brand-cyan/40 transition-colors shadow-2xl relative overflow-hidden group">
          {/* Subtle accent beam along the top */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-brand-cyan/40 to-transparent" />

          {/* Left: Journey context and Next Page information */}
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-medium bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/25">
                <Compass className="w-3.5 h-3.5" />
                <span>CONTINUOUS JOURNEY</span>
              </span>
              <span className="text-xs font-mono text-slate-400">
                {stepData.nextBadge}
              </span>
            </div>

            <div>
              <p className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-1">
                Up Next in Sequence
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white group-hover:text-brand-cyan transition-colors">
                {stepData.nextTitle}
              </h2>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              {stepData.nextSubtitle}
            </p>
          </div>

          {/* Right: Interactive Scroll Momentum Ring & Clickable Button */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 w-full lg:w-auto shrink-0">
            {/* Scroll Progress Ring & Indicator */}
            <div
              className={`flex items-center gap-3.5 px-4 py-3 rounded-xl border transition-all ${
                scrollProgress > 0
                  ? "bg-brand-cyan/10 border-brand-cyan/50 shadow-[0_0_20px_rgba(34,211,238,0.2)]"
                  : "bg-midnight-950/70 border-slate-800"
              }`}
            >
              <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
                <svg className="w-12 h-12 transform -rotate-90" viewBox="0 0 56 56">
                  {/* Track circle */}
                  <circle
                    cx="28"
                    cy="28"
                    r={circleRadius}
                    className="stroke-slate-800"
                    strokeWidth="3.5"
                    fill="transparent"
                  />
                  {/* Active progress circle */}
                  <circle
                    cx="28"
                    cy="28"
                    r={circleRadius}
                    className="stroke-brand-cyan transition-all duration-75"
                    strokeWidth="3.5"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    fill="transparent"
                  />
                </svg>

                {/* Center Icon or Progress Number */}
                <div className="absolute inset-0 flex items-center justify-center text-[10px] font-mono font-bold">
                  {scrollProgress > 0 ? (
                    <span className="text-brand-cyan">{scrollProgress}%</span>
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 animate-bounce" />
                  )}
                </div>
              </div>

              <div className="text-left text-xs">
                <span className="block font-semibold text-slate-200">
                  {scrollProgress > 0 ? "Releasing to advance..." : "Scroll down to advance"}
                </span>
                <span className="text-[11px] text-slate-400">
                  {scrollProgress > 0 ? "Keep scrolling down" : "Natural momentum shift"}
                </span>
              </div>
            </div>

            {/* Direct Instant Action Button */}
            <Link
              href={stepData.nextPath}
              onClick={(e) => {
                e.preventDefault();
                triggerNavigation(stepData.nextPath);
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-brand-cyan text-midnight-950 hover:bg-cyan-300 transition-all shadow-lg hover:shadow-brand-cyan/25 shrink-0 group/btn w-full sm:w-auto"
            >
              <span>Continue Now</span>
              <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
};
