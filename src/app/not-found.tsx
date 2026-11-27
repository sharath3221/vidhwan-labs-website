import React from "react";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-24 text-center">
      <div className="max-w-md mx-auto space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-midnight-950 border border-brand-cyan/40 flex items-center justify-center mx-auto text-brand-cyan">
          <Compass className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="font-mono text-xs text-brand-cyan uppercase tracking-wider font-semibold">
            Error 404 • Page Not Found
          </span>
          <h1 className="font-display font-bold text-3xl text-white">
            Exploration Off the Grid
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            The page or perspective you requested does not exist or may have been reorganized within our research index.
          </p>
        </div>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
          <Button href="/" variant="primary" leftIcon={<ArrowLeft className="w-4 h-4" />}>
            Return Home
          </Button>
          <Button href="/insights" variant="outline">
            Browse Insights
          </Button>
        </div>
      </div>
    </div>
  );
}
