"use client";

import { useState } from "react";
import { clientSegments, services } from "@/src/data/content";
import Icon from "./Icon";
import ScrollReveal from "./ScrollReveal";

export default function Philosophy() {
  const [activeSegmentIndex, setActiveSegmentIndex] = useState(0);

  return (
    <section id="engineering" className="relative py-24 bg-brand-steel-deep text-white overflow-hidden border-t border-brand-steel/30">
      {/* Structural annotation marker */}
      <div className="absolute top-0 right-10 text-[9px] font-mono text-brand-slate/40 hidden md:block">
        REF_DOC: ENG_PHILOSOPHY_v1.09 // CLASSIFIED
      </div>

      {/* Blueprint Grid Background */}
      <div className="absolute inset-0 blueprint-grid opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* ====================================================
            PART 1: WHO WE BUILD FOR (INTERACTIVE SELECTOR)
           ==================================================== */}
        <div className="mb-28">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
              <div>
                <span className="text-[10px] font-tech text-brand-orange tracking-[0.3em] block mb-2">
                  // STAKEHOLDER MATRIX
                </span>
                <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
                  Architectural Alignment.
                </h2>
              </div>
              <p className="text-sm text-brand-concrete max-w-md mt-4 md:mt-0 leading-relaxed">
                Every building represents a unique convergence of aesthetic intent, financial viability, and engineering physics. We speak the language of each stakeholder.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Interactive Buttons */}
            <div className="lg:col-span-5 flex flex-col gap-4 justify-center">
              {clientSegments.map((segment, idx) => {
                const isActive = activeSegmentIndex === idx;
                return (
                  <ScrollReveal key={segment.title} delay={idx * 100}>
                    <button
                      onClick={() => setActiveSegmentIndex(idx)}
                      className={`w-full text-left p-5 rounded-xl border transition-all relative overflow-hidden flex items-center justify-between ${
                        isActive
                          ? "bg-brand-steel-dark text-white border-brand-orange/60 shadow-[inset_3px_3px_6px_rgba(0,0,0,0.5)]"
                          : "bg-brand-steel/40 border-brand-steel/50 text-brand-concrete hover:border-brand-orange/30 shadow-[4px_4px_12px_rgba(0,0,0,0.15)]"
                      }`}
                    >
                      <div className="flex flex-col gap-1">
                        <span className={`text-[8px] font-tech ${isActive ? "text-brand-orange" : "text-brand-slate"}`}>
                          SECTOR_0{idx + 1}
                        </span>
                        <span className="text-base font-bold tracking-tight">{segment.title}</span>
                      </div>

                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center border transition-all ${
                        isActive ? "bg-brand-orange border-none text-white shadow-[0_0_8px_#F97316]" : "bg-brand-steel-dark border-brand-steel text-brand-slate"
                      }`}>
                        <Icon name={isActive ? "Check" : "ArrowRight"} size={14} />
                      </div>

                      {isActive && (
                        <span className="absolute top-0 left-0 w-1 h-full bg-brand-orange" />
                      )}
                    </button>
                  </ScrollReveal>
                );
              })}
            </div>

            {/* Right Column: Dynamic Spec Sheet */}
            <div className="lg:col-span-7">
              <ScrollReveal delay={200}>
                <div className="p-8 h-full rounded-2xl bg-[#EAF0EB] text-brand-steel border border-slate-300 shadow-2xl relative blueprint-grid-fine">
                  {/* Corner crosshairs */}
                  <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-brand-orange/40" />
                  <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-brand-orange/40" />
                  <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-brand-orange/40" />
                  <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-brand-orange/40" />

                  <div className="flex flex-col gap-6 relative z-10 h-full justify-between">
                    <div className="flex items-center justify-between border-b border-slate-300 pb-4">
                      <span className="text-[10px] font-tech text-brand-orange">
                        TECHNICAL SPECIFICATION SHEET
                      </span>
                      <span className="text-[10px] font-mono text-brand-slate">
                        VERIFIED // STRUCT_OK
                      </span>
                    </div>

                    <div className="flex flex-col gap-2 my-4">
                      <h3 className="text-2xl font-black text-brand-steel">
                        {clientSegments[activeSegmentIndex].title}
                      </h3>
                      <p className="text-sm text-brand-slate leading-relaxed">
                        {clientSegments[activeSegmentIndex].desc}
                      </p>
                    </div>

                    <div className="bg-[#DDE5DE]/60 p-4 rounded-lg border border-slate-300">
                      <span className="block text-[8px] font-tech text-brand-orange mb-1">
                        KEY ENGINEERING METRIC
                      </span>
                      <p className="text-xs font-mono text-brand-steel font-bold">
                        {clientSegments[activeSegmentIndex].metrics}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-[10px] font-mono text-brand-slate border-t border-slate-300 pt-4 mt-2">
                      <div>
                        <span className="block text-brand-orange font-tech font-bold">LIFECYCLE GAIN</span>
                        <span>100+ Year Base</span>
                      </div>
                      <div>
                        <span className="block text-brand-orange font-tech font-bold">COMPLIANCE</span>
                        <span>ISO 9001 / IBC 2026</span>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>

        {/* ====================================================
            PART 2: CORE ENGINEERING SERVICES (MODULAR PANELS)
           ==================================================== */}
        <div>
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
              <div>
                <span className="text-[10px] font-tech text-brand-orange tracking-[0.3em] block mb-2">
                  // SYSTEM CAPABILITIES
                </span>
                <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
                  High-Performance Delivery.
                </h2>
              </div>
              <p className="text-sm text-brand-concrete max-w-md mt-4 md:mt-0 leading-relaxed">
                We specialize in complex physical structural challenges. Our capability matrix merges deep metallurgical engineering with advanced concrete science.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, idx) => (
              <ScrollReveal key={service.id} delay={idx * 100}>
                <div
                  className="group h-full relative rounded-2xl bg-[#EAF0EB] text-brand-steel border border-slate-300 p-6 flex flex-col justify-between hover:border-brand-orange/55 hover:-translate-y-1 transition-all shadow-md"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[8px] font-tech text-brand-slate group-hover:text-brand-orange transition-colors">
                      {service.technicalLabel}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-slate-200/50 flex items-center justify-center text-brand-orange border border-slate-300 group-hover:bg-brand-orange group-hover:text-white transition-all shadow-sm">
                      <Icon name={service.icon} size={16} />
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    <h3 className="text-lg font-bold tracking-tight text-brand-steel group-hover:text-brand-orange transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs text-brand-slate leading-relaxed mb-4">
                      {service.description}
                    </p>
                  </div>

                  <div className="border-t border-slate-300 pt-4 mt-auto">
                    <span className="block text-[8px] font-tech text-brand-orange mb-2">
                      STRESS TESTING FEATURES
                    </span>
                    <ul className="flex flex-col gap-1.5 text-[9px] font-mono text-brand-slate">
                      {service.specs.map((spec) => (
                        <li key={spec} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-brand-orange/50 rounded-full group-hover:bg-brand-orange transition-colors" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
