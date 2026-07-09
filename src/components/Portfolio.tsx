"use client";

import { useState, useEffect, useRef } from "react";
import { projects, Project } from "@/src/data/content";
import Icon from "./Icon";
import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
        }
      },
      { threshold: 0.15 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className="group relative flex flex-col rounded-2xl bg-[#EAF0EB] text-brand-steel border border-slate-300 overflow-hidden shadow-2xl hover:border-brand-orange/40 transition-all duration-300"
    >
      
      {/* 1. Interactive Dual Layer Visual (Blueprint <-> Photorealistic) */}
      <div className="relative w-full h-[300px] md:h-[340px] bg-brand-steel-deep overflow-hidden select-none">
        
        {/* BASE LAYER: Blueprint CAD Grid Wireframe */}
        <div className="absolute inset-0 blueprint-grid opacity-35 flex items-center justify-center">
          <svg className="w-[85%] h-[85%] stroke-brand-orange/60 fill-none stroke-[1.5]">
            <rect x="10%" y="20%" width="80%" height="70%" strokeDasharray="3,3" />
            <line x1="50%" y1="0%" x2="50%" y2="100%" />
            <line x1="0%" y1="70%" x2="100%" y2="70%" />
            <circle cx="50%" cy="45%" r="18" strokeDasharray="2,2" />
            
            <g className="text-[7px] font-mono fill-brand-orange/60 stroke-none">
              <text x="12%" y="15%">REF_01 // SECURE_BASE</text>
              <text x="52%" y="45%">CENTER_SPAN</text>
              <text x="52%" y="78%">DUMPER_CORE</text>
            </g>
            
            <path d="M 0 0 L 100 100 M 100 0 L 0 100" stroke="rgba(249,115,22,0.15)" strokeWidth="0.5" />
          </svg>
        </div>

        {/* REVEAL LAYER: Photorealistic image revealed by sliding clip path */}
        <div 
          className="absolute inset-0 transition-all duration-[1200ms] ease-in-out"
          style={{
            clipPath: isRevealed 
              ? "polygon(0 0, 100% 0, 100% 100%, 0 100%)" 
              : "polygon(0 0, 0% 0, 0% 100%, 0 100%)"
          }}
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover object-center filter saturate-90 group-hover:scale-105 transition-transform duration-700"
          />
        </div>

        {/* SCANNING LASER SLIDER LINE */}
        <div 
          className="absolute top-0 bottom-0 w-[3px] bg-brand-orange shadow-[0_0_12px_#F97316] transition-all duration-[1200ms] ease-in-out pointer-events-none"
          style={{
            left: isRevealed ? "100%" : "0%",
            opacity: isRevealed ? 1 : 0
          }}
        />

        {/* Technical Overlay Tag */}
        <div className="absolute top-4 left-4 z-20 px-3 py-1 rounded bg-brand-steel-dark/80 backdrop-blur-sm border border-brand-steel/50 text-[8px] font-tech text-white">
          {project.category.toUpperCase()} // REF: {project.id.toUpperCase()}
        </div>
      </div>

      {/* 2. Content Info Panel */}
      <div className="p-6 md:p-8 flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-brand-slate flex items-center gap-1">
              <Icon name="MapPin" size={10} className="text-brand-orange" />
              {project.location}
            </span>
            <span className="text-[9px] font-tech text-brand-orange border border-brand-orange/30 px-2 py-0.5 rounded">
              ARCH: {project.architect.toUpperCase()}
            </span>
          </div>

          <h3 className="text-2xl font-black text-brand-steel tracking-tight group-hover:text-brand-orange transition-colors">
            {project.title}
          </h3>
          
          <p className="text-xs text-brand-slate leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Technical Specs Metric Table */}
        <div className="grid grid-cols-3 gap-2 bg-[#DDE5DE]/60 p-4 rounded-xl border border-slate-300">
          <div>
            <span className="block text-[8px] font-tech text-brand-slate">SURFACE AREA</span>
            <span className="text-xs font-mono font-bold text-brand-steel">
              {project.stats.area}
            </span>
          </div>
          <div>
            <span className="block text-[8px] font-tech text-brand-slate">CAPEX VAL</span>
            <span className="text-xs font-mono font-bold text-brand-steel">
              {project.stats.cost}
            </span>
          </div>
          <div>
            <span className="block text-[8px] font-tech text-brand-slate">ENGINEERING TIME</span>
            <span className="text-xs font-mono font-bold text-brand-steel">
              {project.stats.duration}
            </span>
          </div>
        </div>

        {/* Details list */}
        <div className="border-t border-slate-300 pt-4">
          <span className="block text-[9px] font-tech text-brand-orange mb-3">
            STRUCTURAL VALIDATION METRICS
          </span>
          <ul className="flex flex-col gap-2 text-[10px] font-mono text-brand-slate">
            {project.details.map((detail, index) => (
              <li key={index} className="flex items-start gap-2 leading-relaxed">
                <span className="w-1.5 h-1.5 bg-brand-orange rounded-full mt-1.5 shrink-0" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

    </div>
  );
}

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "Commercial", "Residential", "Infrastructure", "Interior"];

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  return (
    <section id="portfolio" className="relative py-24 bg-brand-steel-dark text-white overflow-hidden border-t border-brand-steel/30">
      {/* Structural dimensions background indicator */}
      <div className="absolute left-6 top-8 text-[9px] font-mono text-brand-slate/30 tracking-[0.2em] hidden md:block">
        PORTFOLIO // SECT_REF_009 // PLOT_ACTIVE
      </div>

      {/* Blueprint Grid Background */}
      <div className="absolute inset-0 blueprint-grid opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-[10px] font-tech text-brand-orange tracking-[0.3em] block mb-2">
                // STRUCTURED ARTIFACTS
              </span>
              <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
                Selected Portfolio.
              </h2>
            </div>
            <p className="text-sm text-brand-concrete max-w-md mt-4 md:mt-0 leading-relaxed">
              As you navigate down, structural laser scans automatically convert wireframe CAD models into physical completed architectural handovers.
            </p>
          </div>
        </ScrollReveal>

        {/* Categories Tab Selector */}
        <ScrollReveal delay={100}>
          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-lg text-xs font-tech transition-all border ${
                  selectedCategory === cat
                    ? "bg-brand-orange text-white border-brand-orange shadow-[0_4px_12px_rgba(249,115,22,0.25)]"
                    : "bg-brand-steel/50 border-brand-steel/60 text-brand-concrete hover:border-brand-orange/40"
                }`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {filteredProjects.map((project, idx) => (
            <ScrollReveal key={project.id} delay={idx * 150}>
              <ProjectCard project={project} />
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
