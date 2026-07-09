"use client";

import { useState } from "react";
import { materials } from "@/src/data/content";
import Icon from "./Icon";
import ScrollReveal from "./ScrollReveal";

export default function Materials() {
  const [activeMaterialId, setActiveMaterialId] = useState(materials[0].id);

  const activeMaterial = materials.find(m => m.id === activeMaterialId) || materials[0];

  return (
    <section id="materials" className="relative py-24 bg-[#DDE5DE] text-brand-steel overflow-hidden border-t border-slate-300/80">
      {/* Background blueprint grid */}
      <div className="absolute inset-0 blueprint-grid opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <ScrollReveal>
          <div className="mb-16 text-center max-w-2xl mx-auto">
            <span className="text-[10px] font-tech text-brand-orange tracking-[0.3em] block mb-2">
              // METALLURGIC & CHEMICAL COMPOSITION
            </span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4 text-brand-steel">
              Industrial Material Science.
            </h2>
            <p className="text-sm text-brand-slate leading-relaxed">
              We don't build with off-the-shelf components. We engineer high-specification materials designed to withstand immense compression forces, chemical corrosion, and seismic activity.
            </p>
          </div>
        </ScrollReveal>

        {/* Skeuomorphic Tab Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Industrial Neumorphic Buttons */}
          <div className="lg:col-span-5 flex flex-col gap-4 justify-center">
            {materials.map((mat, idx) => {
              const isActive = activeMaterialId === mat.id;
              return (
                <ScrollReveal key={mat.id} delay={idx * 80}>
                  <button
                    onClick={() => setActiveMaterialId(mat.id)}
                    className={`w-full text-left p-5 rounded-xl border transition-all duration-200 relative overflow-hidden flex items-center justify-between ${
                      isActive
                        ? "bg-brand-steel text-white border-brand-orange/60 shadow-[inset_4px_4px_10px_rgba(0,0,0,0.5)]"
                        : "bg-[#EAF0EB] border-slate-300 text-brand-steel hover:border-brand-orange/30 shadow-[4px_4px_12px_rgba(0,0,0,0.02)]"
                    }`}
                  >
                    <div className="flex flex-col gap-1">
                      <span className={`text-[8px] font-tech ${isActive ? "text-brand-orange" : "text-brand-slate"}`}>
                        MAT_GRADE // {mat.grade.split(" ")[0]}
                      </span>
                      <span className="text-base font-bold tracking-tight">{mat.name}</span>
                    </div>

                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center border transition-all ${
                      isActive 
                        ? "bg-brand-orange border-none text-white shadow-[0_0_8px_#F97316]" 
                        : "bg-slate-200 border-slate-300 text-brand-slate"
                    }`}>
                      <Icon name={mat.icon} size={16} />
                    </div>
                  </button>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Right Column: Premium Material Spec Panel (Dark Blue Contrast) */}
          <div className="lg:col-span-7">
            <ScrollReveal delay={200}>
              <div className="h-full rounded-2xl border border-brand-steel/50 bg-brand-steel-deep text-white p-8 relative overflow-hidden flex flex-col justify-between shadow-2xl">
                {/* Fine grids and technical labels */}
                <div className="absolute inset-0 blueprint-grid-fine opacity-10 pointer-events-none" />
                <div className="absolute bottom-2 left-6 text-[8px] font-mono text-brand-slate">UNISTRIX_LABS // CHEMICAL_VALIDATION_PASSED</div>
                <div className="absolute top-2 right-6 text-[8px] font-mono text-brand-slate">SPECIFICATION_SHEET_REF: {activeMaterial.id.toUpperCase()}</div>

                <div className="relative z-10 flex flex-col gap-6">
                  <div className="flex justify-between items-start border-b border-brand-steel/50 pb-4">
                    <div>
                      <span className="text-[10px] font-tech text-brand-orange block mb-1">
                        // MATERIAL COMPONENT REPORT
                      </span>
                      <h3 className="text-2xl font-black tracking-tight text-white">
                        {activeMaterial.name}
                      </h3>
                    </div>
                    <div className="text-right">
                      <span className="block text-[8px] font-tech text-brand-slate">STRUCTURAL RATING</span>
                      <span className="text-xs font-mono text-brand-orange font-bold">
                        {activeMaterial.strength}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="text-[8px] font-tech text-brand-slate uppercase">Composition & Mechanics</span>
                    <p className="text-sm text-brand-concrete leading-relaxed">
                      {activeMaterial.description}
                    </p>
                  </div>

                  {/* Highlights & Nanotech specifications */}
                  <div className="border-t border-brand-steel/50 pt-4">
                    <span className="block text-[9px] font-tech text-brand-orange mb-3">
                      NANOTECH INTEGRATION HIGHLIGHTS
                    </span>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[10px] font-mono text-brand-slate">
                      {activeMaterial.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-start gap-2 bg-brand-steel/30 p-2.5 rounded border border-brand-steel/40">
                          <Icon name="Activity" size={12} className="text-brand-orange shrink-0 mt-0.5" />
                          <span className="text-brand-concrete">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Physical Load vector simulation */}
                  <div className="mt-4 pt-4 border-t border-brand-steel/50 flex items-center justify-between text-[8px] font-mono text-brand-slate">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span>LOAD_CELL: 100% NOMINAL</span>
                    </div>
                    <span>TEMP_RATING: -40°C to +80°C</span>
                    <span>VECTOR_RESILIENCE: MAXIMUM</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

        </div>

      </div>
    </section>
  );
}
