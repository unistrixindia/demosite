"use client";

import { useEffect, useState, useRef } from "react";
import { companyInfo } from "@/src/data/content";
import Icon from "./Icon";
import Image from "next/image";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [techCoordinates, setTechCoordinates] = useState({ x: 1024, y: 576, z: 98.4 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const relativeX = e.clientX - rect.left;
      const relativeY = e.clientY - rect.top;
      
      const nx = (relativeX / rect.width) - 0.5;
      const ny = (relativeY / rect.height) - 0.5;
      
      setMousePos({ x: nx, y: ny });

      const cx = Math.floor(e.clientX * 2.5);
      const cy = Math.floor(e.clientY * 2.5);
      const cz = +(98.4 + (e.clientY / 100)).toFixed(2);
      setTechCoordinates({ x: cx, y: cy, z: cz });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#DDE5DE] dark:bg-brand-steel-deep pt-20"
    >
      {/* 1. Blueprint Grid Background */}
      <div 
        className="absolute inset-0 blueprint-grid opacity-30 dark:opacity-20 pointer-events-none transition-transform duration-300 ease-out" 
        style={{
          transform: `scale(1.08) translate3d(${mousePos.x * -20}px, ${mousePos.y * -20}px, 0)`,
        }}
      />
      
      {/* 2. Fine Drafting Grid */}
      <div 
        className="absolute inset-0 blueprint-grid-fine opacity-40 dark:opacity-30 pointer-events-none transition-transform duration-500 ease-out"
        style={{
          transform: `scale(1.05) translate3d(${mousePos.x * -10}px, ${mousePos.y * -10}px, 0)`,
        }}
      />

      {/* 3. Hero Visual - Parallax Architectural Rendering */}
      <div 
        className="absolute right-0 bottom-0 w-full lg:w-[50%] h-[50vh] lg:h-[85vh] opacity-30 lg:opacity-85 pointer-events-none select-none transition-transform duration-300 ease-out z-10"
        style={{
          transform: `translate3d(${mousePos.x * 15}px, ${mousePos.y * 15}px, 0) scale(1.01)`,
        }}
      >
        {/* Shadow Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#DDE5DE] via-[#DDE5DE]/90 to-transparent z-15 hidden lg:block dark:hidden" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-steel-deep via-brand-steel-deep/80 to-transparent z-15 hidden lg:block" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#DDE5DE] via-[#DDE5DE]/25 to-transparent z-15 dark:hidden" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-steel-deep via-brand-steel-deep/20 to-transparent z-15" />
        
        {/* Skyscraper Image */}
        <Image
          src="/images/skyscraper.png"
          alt="Modern Architectural Skyscraper Visualization"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-center filter saturate-75 contrast-125 dark:brightness-90"
        />

        {/* CAD SVG blueprint draft lines over the image */}
        <svg className="absolute inset-0 w-full h-full z-20 stroke-brand-orange/20 dark:stroke-brand-orange/30 stroke-1 fill-none opacity-60">
          <line x1="25%" y1="0" x2="25%" y2="100%" strokeDasharray="5,5" />
          <line x1="75%" y1="0" x2="75%" y2="100%" strokeDasharray="5,5" />
          <g className="text-[9px] font-mono fill-brand-slate/60 dark:fill-brand-orange/40 stroke-none">
            <text x="26%" y="100">EL +420.00m</text>
            <line x1="24%" y1="100" x2="26%" y2="100" stroke="rgba(249,115,22,0.4)" />
            <text x="26%" y="280">EL +280.50m</text>
            <line x1="24%" y1="280" x2="26%" y2="280" stroke="rgba(249,115,22,0.4)" />
            <text x="26%" y="460">EL +140.25m</text>
            <line x1="24%" y1="460" x2="26%" y2="460" stroke="rgba(249,115,22,0.4)" />
            <circle cx="25%" cy="280" r="6" stroke="rgba(249,115,22,0.6)" strokeWidth="1.5" />
            <circle cx="25%" cy="280" r="1.5" fill="rgba(249,115,22,0.8)" />
          </g>
        </svg>
      </div>

      {/* 4. Drafting Measuring Rulers (Top & Left Margins) */}
      <div className="absolute top-0 left-0 w-full h-6 border-b border-slate-300/60 dark:border-brand-steel/30 hidden md:flex items-center text-[8px] font-mono text-brand-slate/60 px-6 justify-between select-none z-10">
        <span>GRID_REF: A-012</span>
        <span>000.00m</span>
        <span>050.00m</span>
        <span>100.00m</span>
        <span>150.00m</span>
        <span>200.00m</span>
        <span>250.00m</span>
        <span>300.00m</span>
        <span>350.00m</span>
        <span>400.00m</span>
        <span>SCALE: 1 : 250</span>
      </div>

      <div className="absolute top-6 left-0 w-6 h-[calc(100%-1.5rem)] border-r border-slate-300/60 dark:border-brand-steel/30 hidden md:flex flex-col items-center text-[8px] font-mono text-brand-slate/60 py-6 justify-between select-none z-10">
        <span className="rotate-90 origin-left translate-x-2">Z-00</span>
        <span className="rotate-90 origin-left translate-x-2">-10m</span>
        <span className="rotate-90 origin-left translate-x-2">-20m</span>
        <span className="rotate-90 origin-left translate-x-2">-30m</span>
        <span className="rotate-90 origin-left translate-x-2">-40m</span>
        <span className="rotate-90 origin-left translate-x-2">-50m</span>
      </div>

      {/* 5. Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full py-16 flex flex-col justify-center min-h-[calc(100vh-5rem)]">
        <div className="max-w-2xl lg:max-w-3xl flex flex-col gap-6">
          
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-orange animate-ping" />
            <span className="text-[10px] font-tech text-brand-orange border border-brand-orange/30 px-3 py-1 rounded bg-brand-orange/5 tracking-[0.25em]">
              SYSTEM READY // UNISTRIX_INTAKE
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-[72px] font-black tracking-tight leading-tight text-brand-steel dark:text-white select-text">
            Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-gold">Tomorrow</span>,
            <br />
            Building Forever.
          </h1>

          <p className="text-sm sm:text-lg text-brand-slate dark:text-brand-concrete leading-relaxed max-w-xl select-text">
            {companyInfo.subTagline}
          </p>

          {/* Technical variables layout */}
          <div className="grid grid-cols-3 gap-4 py-4 max-w-md border-y border-slate-300 dark:border-brand-steel/30 text-[10px] font-mono text-brand-slate">
            <div>
              <span className="block text-brand-orange font-bold font-tech">LATENCY</span>
              <span className="dark:text-white">0.14 ms / SYS</span>
            </div>
            <div>
              <span className="block text-brand-orange font-bold font-tech">STRUCTURAL MARGIN</span>
              <span className="dark:text-white">1.8x COEFF</span>
            </div>
            <div>
              <span className="block text-brand-orange font-bold font-tech">BEARING VECTOR</span>
              <span className="text-brand-steel dark:text-white">{techCoordinates.z} G_LOAD</span>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-4">
            <a
              href="#contact"
              className="relative overflow-hidden group px-8 py-4 rounded-lg bg-brand-orange text-xs font-tech font-bold text-white shadow-[0_4px_20px_rgba(249,115,22,0.3)] hover:shadow-[0_8px_25px_rgba(249,115,22,0.5)] transition-all hover:-translate-y-0.5"
            >
              <div className="absolute inset-0 w-1/2 h-full bg-white/20 transform -skew-x-12 -translate-x-full group-hover:animate-[steel-sheen_0.8s_ease-out_forwards]" />
              <span className="relative z-10 flex items-center gap-2">
                START YOUR PROJECT
                <Icon name="ArrowRight" size={14} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </a>

            <a
              href="#portfolio"
              className="px-8 py-4 rounded-lg bg-[#EAF0EB] dark:bg-brand-steel/80 text-xs font-tech font-bold text-brand-steel dark:text-brand-concrete border border-slate-300 dark:border-brand-steel/60 hover:border-brand-orange/40 shadow-[4px_4px_10px_rgba(0,0,0,0.03)] hover:shadow-none hover:translate-y-[1px] transition-all"
            >
              EXPLORE OUR WORK
            </a>
          </div>
        </div>
      </div>

      {/* 7. Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-[9px] font-tech text-brand-slate select-none animate-bounce">
        <span>SCROLL TO CONSTRUCT</span>
        <Icon name="ChevronDown" size={12} className="text-brand-orange" />
      </div>
    </section>
  );
}
