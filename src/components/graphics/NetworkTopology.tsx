"use client";

import React from "react";

export const NetworkTopology: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`relative w-full aspect-square max-w-[500px] mx-auto ${className}`}>
      {/* Background ambient radial gradients */}
      <div className="absolute inset-0 bg-gradient-to-tr from-brand-cyan/20 via-brand-blue/15 to-transparent rounded-full blur-3xl" />
      <div className="absolute inset-10 bg-brand-cyan/10 rounded-full blur-2xl animate-pulse-subtle" />

      {/* SVG Topology Art */}
      <svg
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full h-full text-brand-cyan"
      >
        <defs>
          <linearGradient id="cyanBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#35D5C5" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#3987FF" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id="meshGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#35D5C5" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#3987FF" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#B8F3E7" stopOpacity="0.1" />
          </linearGradient>
          <filter id="glowFilter" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Orbit Rings */}
        <circle
          cx="250"
          cy="250"
          r="190"
          stroke="currentColor"
          strokeOpacity="0.15"
          strokeWidth="1.5"
          strokeDasharray="4 6"
        />
        <circle
          cx="250"
          cy="250"
          r="140"
          stroke="url(#cyanBlueGrad)"
          strokeOpacity="0.3"
          strokeWidth="1.5"
        />
        <circle
          cx="250"
          cy="250"
          r="80"
          stroke="currentColor"
          strokeOpacity="0.2"
          strokeWidth="1"
          strokeDasharray="2 4"
        />

        {/* Interconnected Network Polyline Mesh */}
        <polygon
          points="250,80 370,170 330,330 170,330 130,170"
          fill="url(#meshGrad)"
          stroke="url(#cyanBlueGrad)"
          strokeWidth="1.5"
          className="transition-transform duration-700 hover:scale-105"
        />
        <polygon
          points="250,140 330,200 300,290 200,290 170,200"
          fill="none"
          stroke="#3987FF"
          strokeWidth="1"
          strokeDasharray="3 3"
          strokeOpacity="0.5"
        />

        {/* Diagonal Ray Connectors */}
        <line x1="250" y1="80" x2="250" y2="250" stroke="#35D5C5" strokeWidth="1" strokeOpacity="0.4" />
        <line x1="370" y1="170" x2="250" y2="250" stroke="#3987FF" strokeWidth="1" strokeOpacity="0.4" />
        <line x1="330" y1="330" x2="250" y2="250" stroke="#35D5C5" strokeWidth="1" strokeOpacity="0.4" />
        <line x1="170" y1="330" x2="250" y2="250" stroke="#3987FF" strokeWidth="1" strokeOpacity="0.4" />
        <line x1="130" y1="170" x2="250" y2="250" stroke="#35D5C5" strokeWidth="1" strokeOpacity="0.4" />

        {/* Outer Peripheral Satellite Nodes */}
        <line x1="370" y1="170" x2="430" y2="130" stroke="#35D5C5" strokeWidth="1" strokeOpacity="0.3" />
        <line x1="130" y1="170" x2="70" y2="130" stroke="#3987FF" strokeWidth="1" strokeOpacity="0.3" />
        <line x1="330" y1="330" x2="390" y2="400" stroke="#35D5C5" strokeWidth="1" strokeOpacity="0.3" />
        <line x1="170" y1="330" x2="110" y2="400" stroke="#3987FF" strokeWidth="1" strokeOpacity="0.3" />

        {/* Node Points & Glowing Elements */}
        {/* Core Center Node */}
        <circle cx="250" cy="250" r="14" fill="#0B1220" stroke="#35D5C5" strokeWidth="2.5" />
        <circle cx="250" cy="250" r="6" fill="#35D5C5" filter="url(#glowFilter)" />

        {/* Vertex Nodes */}
        <circle cx="250" cy="80" r="7" fill="#0B1220" stroke="#35D5C5" strokeWidth="2" />
        <circle cx="250" cy="80" r="3" fill="#35D5C5" />

        <circle cx="370" cy="170" r="8" fill="#0B1220" stroke="#3987FF" strokeWidth="2" />
        <circle cx="370" cy="170" r="3.5" fill="#3987FF" />

        <circle cx="330" cy="330" r="7" fill="#0B1220" stroke="#35D5C5" strokeWidth="2" />
        <circle cx="330" cy="330" r="3" fill="#35D5C5" />

        <circle cx="170" cy="330" r="8" fill="#0B1220" stroke="#3987FF" strokeWidth="2" />
        <circle cx="170" cy="330" r="3.5" fill="#3987FF" />

        <circle cx="130" cy="170" r="7" fill="#0B1220" stroke="#35D5C5" strokeWidth="2" />
        <circle cx="130" cy="170" r="3" fill="#35D5C5" />

        {/* Outer Satellites */}
        <circle cx="430" cy="130" r="4" fill="#35D5C5" fillOpacity="0.7" />
        <circle cx="70" cy="130" r="4" fill="#3987FF" fillOpacity="0.7" />
        <circle cx="390" cy="400" r="4.5" fill="#35D5C5" fillOpacity="0.7" />
        <circle cx="110" cy="400" r="4.5" fill="#3987FF" fillOpacity="0.7" />

        {/* Data Stream Particle Accents */}
        <circle cx="250" cy="190" r="2" fill="#B8F3E7" />
        <circle cx="290" cy="220" r="2" fill="#B8F3E7" />
        <circle cx="210" cy="270" r="2" fill="#B8F3E7" />
        <circle cx="280" cy="290" r="2" fill="#B8F3E7" />
      </svg>
    </div>
  );
};
