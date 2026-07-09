"use client";

import { useEffect, useRef, useState } from "react";
import { journeySteps } from "@/src/data/content";
import Icon from "./Icon";
import ScrollReveal from "./ScrollReveal";

function getSvgDrawing(stepIndex: number) {
  switch (stepIndex) {
    case 0: // Survey
      return (
        <g stroke="#F97316" strokeWidth="1.5" fill="none">
          {/* Land survey grid mesh */}
          <path d="M 10 70 Q 30 50, 50 80 T 90 60" className="animate-draw-cad" />
          <path d="M 10 80 Q 40 60, 60 90 T 90 70" opacity="0.3" className="animate-draw-cad" />
          <line x1="20" y1="20" x2="20" y2="65" strokeDasharray="3,3" stroke="#94A3B8" />
          <circle cx="20" cy="20" r="3" fill="#F97316" />
          <circle cx="20" cy="20" r="6" stroke="#F97316" strokeWidth="0.5" className="animate-ping" />
          <line x1="50" y1="20" x2="50" y2="80" strokeDasharray="3,3" stroke="#94A3B8" />
          <circle cx="50" cy="20" r="3" fill="#F97316" />
          <line x1="80" y1="20" x2="80" y2="65" strokeDasharray="3,3" stroke="#94A3B8" />
          <circle cx="80" cy="20" r="3" fill="#F97316" />
          <circle cx="80" cy="20" r="6" stroke="#F97316" strokeWidth="0.5" className="animate-ping" />
        </g>
      );
    case 1: // BIM Blueprint
      return (
        <g stroke="#F97316" strokeWidth="1.5" fill="none">
          {/* Isometric wireframe cube */}
          <polygon points="50,15 85,32 50,50 15,32" className="animate-draw-cad" />
          <polygon points="50,50 85,67 50,85 15,67" className="animate-draw-cad" />
          <line x1="50" y1="15" x2="50" y2="50" className="animate-draw-cad" />
          <line x1="85" y1="32" x2="85" y2="67" className="animate-draw-cad" />
          <line x1="15" y1="32" x2="15" y2="67" className="animate-draw-cad" />
          <line x1="50" y1="50" x2="50" y2="85" className="animate-draw-cad" />
          {/* measurement bounds */}
          <line x1="10" y1="32" x2="10" y2="67" stroke="#94A3B8" strokeWidth="0.75" />
          <line x1="5" y1="32" x2="15" y2="32" stroke="#94A3B8" strokeWidth="0.75" />
          <line x1="5" y1="67" x2="15" y2="67" stroke="#94A3B8" strokeWidth="0.75" />
        </g>
      );
    case 2: // Seismic
      return (
        <g stroke="#F97316" strokeWidth="1.5" fill="none">
          {/* Diagrid core with seismic dampers */}
          <line x1="35" y1="90" x2="35" y2="15" className="animate-draw-cad" />
          <line x1="65" y1="90" x2="65" y2="15" className="animate-draw-cad" />
          <line x1="35" y1="15" x2="65" y2="15" className="animate-draw-cad" />
          <line x1="35" y1="50" x2="65" y2="50" className="animate-draw-cad" />
          <line x1="35" y1="90" x2="65" y2="90" className="animate-draw-cad" />
          {/* Cross braces */}
          <line x1="35" y1="15" x2="65" y2="50" className="animate-draw-cad" />
          <line x1="65" y1="15" x2="35" y2="50" className="animate-draw-cad" />
          <line x1="35" y1="50" x2="65" y2="90" className="animate-draw-cad" />
          <line x1="65" y1="50" x2="35" y2="90" className="animate-draw-cad" />
          {/* Wind force load vector arrows */}
          <path d="M 5 25 L 25 25 M 20 20 L 25 25 L 20 30" stroke="#EF4444" className="animate-draw-cad" />
          <path d="M 5 65 L 25 65 M 20 60 L 25 65 L 20 70" stroke="#EF4444" className="animate-draw-cad" />
        </g>
      );
    case 3: // Foundation
      return (
        <g stroke="#F97316" strokeWidth="1.5" fill="none">
          {/* Bedrock piles and foundation pad */}
          <rect x="25" y="45" width="50" height="15" className="animate-draw-cad" />
          <line x1="35" y1="60" x2="35" y2="95" className="animate-draw-cad" />
          <line x1="50" y1="60" x2="50" y2="95" className="animate-draw-cad" />
          <line x1="65" y1="60" x2="65" y2="95" className="animate-draw-cad" />
          {/* Pile steel ties */}
          <line x1="30" y1="75" x2="40" y2="75" strokeWidth="1" stroke="#94A3B8" />
          <line x1="45" y1="75" x2="55" y2="75" strokeWidth="1" stroke="#94A3B8" />
          <line x1="60" y1="75" x2="70" y2="75" strokeWidth="1" stroke="#94A3B8" />
          <line x1="10" y1="45" x2="90" y2="45" stroke="#94A3B8" strokeDasharray="3,3" />
        </g>
      );
    case 4: // Core Assembly
      return (
        <g stroke="#F97316" strokeWidth="1.5" fill="none">
          {/* Core frame with climbing formwork and crane */}
          <rect x="35" y="30" width="30" height="60" className="animate-draw-cad" />
          <line x1="35" y1="60" x2="65" y2="60" className="animate-draw-cad" />
          {/* Crane mast */}
          <line x1="20" y1="90" x2="20" y2="15" stroke="#94A3B8" className="animate-draw-cad" />
          <line x1="10" y1="15" x2="55" y2="15" stroke="#94A3B8" className="animate-draw-cad" />
          <line x1="50" y1="15" x2="50" y2="35" stroke="#EF4444" className="animate-draw-cad" />
        </g>
      );
    case 5: // Envelope
      return (
        <g stroke="#F97316" strokeWidth="1.5" fill="none">
          {/* Curved steel facade mesh panel */}
          <rect x="25" y="15" width="50" height="75" rx="5" className="animate-draw-cad" />
          <line x1="25" y1="35" x2="75" y2="35" className="animate-draw-cad" />
          <line x1="25" y1="55" x2="75" y2="55" className="animate-draw-cad" />
          <line x1="25" y1="75" x2="75" y2="75" className="animate-draw-cad" />
          <line x1="40" y1="15" x2="40" y2="90" className="animate-draw-cad" />
          <line x1="60" y1="15" x2="60" y2="90" className="animate-draw-cad" />
        </g>
      );
    case 6: // Interior
      return (
        <g stroke="#F97316" strokeWidth="1.5" fill="none">
          {/* Floorplan walls and doorways */}
          <rect x="15" y="15" width="70" height="70" className="animate-draw-cad" />
          <line x1="50" y1="15" x2="50" y2="85" className="animate-draw-cad" />
          <line x1="15" y1="50" x2="40" y2="50" className="animate-draw-cad" />
          <line x1="60" y1="50" x2="85" y2="50" className="animate-draw-cad" />
          {/* Door swings */}
          <path d="M 40 50 A 10 10 0 0 1 50 60" stroke="#94A3B8" strokeDasharray="2,2" />
        </g>
      );
    case 7: // Handover
      return (
        <g stroke="#F97316" strokeWidth="1.5" fill="none">
          {/* Completed tower silhouette with telemetry checkmarks */}
          <polygon points="50,10 65,30 65,90 35,90 35,30" className="animate-draw-cad" />
          <circle cx="50" cy="50" r="18" stroke="#10B981" strokeDasharray="3,3" className="animate-spin-slow" />
          <path d="M 45 50 L 48 53 L 55 46" stroke="#10B981" strokeWidth="2.5" className="animate-draw-cad" />
        </g>
      );
    default:
      return null;
  }
}

export default function Journey() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const steps = containerRef.current.querySelectorAll(".journey-step-card");
      let currentActive = 0;
      
      steps.forEach((step, index) => {
        const rect = step.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.6) {
          currentActive = index;
        }
      });
      
      setActiveStep(currentActive);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="journey" ref={containerRef} className="relative py-32 bg-[#DDE5DE] text-brand-steel border-t border-slate-300/80">
      {/* Background blueprint grid */}
      <div className="absolute inset-0 blueprint-grid opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <ScrollReveal>
          <div className="mb-24 text-center max-w-2xl mx-auto">
            <span className="text-[10px] font-tech text-brand-orange tracking-[0.3em] block mb-2">
              // OPERATIONAL SEQUENCE
            </span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4 text-brand-steel">
              The Construction Journey.
            </h2>
            <p className="text-sm text-brand-slate leading-relaxed">
              From the initial subsoil diagnostic boreholes to final systems commissioning, explore the strict engineered phases that ensure legacy structural integrity.
            </p>
          </div>
        </ScrollReveal>

        {/* Timeline Layout */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Visual CAD Drafting Panel + Continuous Blueprint Ruler */}
          <div className="hidden lg:block lg:col-span-5 relative">
            <div className="sticky top-28 h-[450px] rounded-2xl bg-brand-steel-dark border border-brand-steel p-6 shadow-2xl overflow-hidden text-white">
              <div className="absolute inset-0 blueprint-grid-fine opacity-20" />
              
              <div className="absolute top-2 left-2 text-[8px] font-mono text-brand-slate">CAD_MODEL_VIEW // 3D_VECTOR</div>
              <div className="absolute bottom-2 right-2 text-[8px] font-mono text-brand-slate">GRID_LOCK // ACTIVE</div>

              <div className="w-full h-full flex flex-col justify-between relative z-10">
                <div className="flex justify-between items-center border-b border-brand-steel/50 pb-4">
                  <span className="text-[10px] font-tech text-brand-orange">
                    STEP 0{activeStep + 1} // DIAGRAM
                  </span>
                  <span className="text-[9px] font-mono text-brand-slate uppercase">
                    {journeySteps[activeStep].subtitle}
                  </span>
                </div>

                {/* SVG Blueprint Drawing container */}
                <div className="flex-1 w-full flex items-center justify-center py-6">
                  <svg
                    key={activeStep}
                    viewBox="0 0 100 100"
                    className="w-48 h-48 transition-all duration-500"
                  >
                    <rect x="5" y="5" width="90" height="90" stroke="rgba(100, 116, 139, 0.15)" strokeWidth="0.5" strokeDasharray="2,2" />
                    <circle cx="50" cy="50" r="40" stroke="rgba(100, 116, 139, 0.05)" strokeWidth="0.5" />

                    {getSvgDrawing(activeStep)}
                  </svg>
                </div>

                {/* Telemetry log boxes */}
                <div className="border-t border-brand-steel/50 pt-4 grid grid-cols-2 gap-2 text-[8px] font-mono text-brand-slate">
                  <div>
                    <span className="block text-brand-orange font-tech">RENDER STATUS</span>
                    <span className="text-white font-bold">STABLE_COMPILE_100%</span>
                  </div>
                  <div>
                    <span className="block text-brand-orange font-tech">SIMULATION FRAME</span>
                    <span className="text-white font-bold">60Hz_GPU_ACCEL</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Vertical drafting ruler */}
            <div className="absolute left-6 top-[480px] bottom-0 w-8 border-r border-dashed border-slate-300/80 flex flex-col justify-between py-10 text-[7px] font-mono text-brand-slate/40 select-none">
              <span>H_+50m</span>
              <span>H_+40m</span>
              <span>H_+30m</span>
              <span>H_+20m</span>
              <span>H_+10m</span>
              <span>H_0.0m</span>
            </div>
          </div>

          {/* Right Column: Step Description Cards */}
          <div className="lg:col-span-7 flex flex-col gap-12 relative pl-8 md:pl-16">
            
            {/* Vertical timeline structural wire */}
            <div className="absolute left-3 md:left-6 top-4 bottom-4 w-[2px] bg-slate-300/60">
              <div
                className="w-full bg-brand-orange rounded-full transition-all duration-300 origin-top"
                style={{
                  height: `${((activeStep) / (journeySteps.length - 1)) * 100}%`,
                }}
              />
            </div>

            {journeySteps.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <ScrollReveal key={step.stepNumber} delay={idx * 50}>
                  <div
                    className={`journey-step-card group relative p-6 md:p-8 rounded-2xl border transition-all duration-300 ${
                      isActive
                        ? "bg-[#EAF0EB] border-brand-orange/60 shadow-[0_8px_30px_rgba(249,115,22,0.08)] scale-[1.01]"
                        : "bg-[#DDE5DE]/40 border-slate-300 opacity-60 hover:opacity-90"
                    }`}
                  >
                    {/* Step Bubble Node */}
                    <div
                      className={`absolute -left-[35px] md:-left-[47px] top-8 w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center text-[10px] md:text-xs font-tech border transition-all duration-300 ${
                        isActive
                          ? "bg-brand-orange border-brand-orange text-white shadow-[0_0_12px_#F97316]"
                          : "bg-[#EAF0EB] border-slate-300 text-brand-slate"
                      }`}
                    >
                      {step.stepNumber}
                    </div>

                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                        <span className={`text-[9px] font-tech tracking-wider ${isActive ? "text-brand-orange" : "text-brand-slate"}`}>
                          {step.subtitle}
                        </span>
                        {step.status === "completed" && (
                          <span className="text-[8px] font-mono border border-emerald-500/30 text-emerald-600 bg-emerald-500/5 px-2 py-0.5 rounded">
                            COMPLETED
                          </span>
                        )}
                        {step.status === "active" && (
                          <span className="text-[8px] font-mono border border-brand-orange/30 text-brand-orange bg-brand-orange/5 px-2 py-0.5 rounded animate-pulse">
                            IN PROGRESS
                          </span>
                        )}
                        {step.status === "planned" && (
                          <span className="text-[8px] font-mono border border-slate-300 text-brand-slate bg-slate-200/40 px-2 py-0.5 rounded">
                            PLANNED
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl md:text-2xl font-black tracking-tight text-brand-steel">
                        {step.title}
                      </h3>

                      <p className="text-xs md:text-sm text-brand-slate leading-relaxed">
                        {step.description}
                      </p>

                      {/* Responsive Inline CAD drawing for mobile */}
                      <div className="block lg:hidden w-full max-w-[200px] h-[200px] mx-auto my-4 bg-brand-steel-dark p-4 rounded-xl border border-brand-steel relative overflow-hidden">
                        <div className="absolute inset-0 blueprint-grid-fine opacity-10" />
                        <div className="absolute top-1.5 left-1.5 text-[6px] font-mono text-brand-slate">CAD_PREVIEW</div>
                        <svg viewBox="0 0 100 100" className="w-full h-full">
                          <rect x="5" y="5" width="90" height="90" stroke="rgba(100, 116, 139, 0.15)" strokeWidth="0.5" strokeDasharray="2,2" />
                          {getSvgDrawing(idx)}
                        </svg>
                      </div>

                      {/* Technical Parameter Readouts */}
                      <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-slate-300">
                        {step.parameters.map((param) => (
                          <div key={param.label} className="text-left">
                            <span className="block text-[8px] font-tech text-brand-slate group-hover:text-brand-orange transition-colors">
                              {param.label}
                            </span>
                            <span className="text-[10px] font-mono text-brand-steel font-bold">
                              {param.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
