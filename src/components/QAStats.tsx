"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import ScrollReveal from "./ScrollReveal";

export default function QAStats() {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedValues, setAnimatedValues] = useState<Record<string, number>>({
    "safety-hours": 0,
    "structural-durability": 0,
    "completed-structures": 0,
    "earthquake-resilience": 0
  });

  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const steps = 60;
    const intervalTime = duration / steps;
    let stepCount = 0;

    const timer = setInterval(() => {
      stepCount++;
      const progress = stepCount / steps;
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

      setAnimatedValues({
        "safety-hours": +(easeProgress * 4.8).toFixed(1),
        "structural-durability": Math.floor(easeProgress * 100),
        "completed-structures": Math.floor(easeProgress * 260),
        "earthquake-resilience": +(easeProgress * 9.0).toFixed(1)
      });

      if (stepCount >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isVisible]);

  return (
    <section
      ref={sectionRef}
      id="qa"
      className="relative py-28 bg-brand-steel-deep text-white overflow-hidden border-t border-brand-steel/30"
    >
      <div className="absolute right-10 top-10 text-[9px] font-mono text-brand-slate/40 hidden md:block">
        INTEG_CALIBRATION // CALIPERS_LOADED
      </div>

      {/* Blueprint Grid Background */}
      <div className="absolute inset-0 blueprint-grid opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20">
            <div>
              <span className="text-[10px] font-tech text-brand-orange tracking-[0.3em] block mb-2">
                // TELEMETRY & LIFECYCLE ASSURANCE
              </span>
              <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
                Quality Calibration.
              </h2>
            </div>
            <p className="text-sm text-brand-concrete max-w-md mt-4 md:mt-0 leading-relaxed">
              All structural frameworks are verified against strict safety and durability metrics. Our real-time diagnostics guarantee tolerances down to 1.5mm.
            </p>
          </div>
        </ScrollReveal>

        {/* Dynamic Construction-Tool Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* STAT 1: SAFETY MAN-HOURS (Tape Measure / Ruler) */}
          <ScrollReveal delay={0}>
            <div className="p-8 rounded-2xl bg-[#EAF0EB] text-brand-steel border border-slate-300 shadow-2xl flex flex-col justify-between h-[290px]">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[8px] font-tech text-brand-orange">HSE.STAT_01 // METRIC</span>
                  <h3 className="text-lg font-bold text-brand-steel mt-1">
                    Safe Man-Hours Logged
                  </h3>
                </div>
                <Icon name="HardHat" className="text-brand-orange" size={20} />
              </div>

              {/* Tape Measure Instrument */}
              <div className="my-6">
                <div className="relative h-10 bg-[#DDE5DE] rounded border border-slate-300 overflow-hidden flex items-center shadow-inner">
                  <div className="absolute inset-0 flex justify-between px-2 opacity-35 pointer-events-none select-none text-[6px] font-mono text-brand-slate">
                    <span>|</span><span>|</span><span>|</span><span>|</span><span>|</span><span>|</span><span>|</span><span>|</span><span>|</span><span>|</span><span>|</span><span>|</span><span>|</span><span>|</span><span>|</span>
                  </div>
                  
                  <div 
                    className="h-full bg-brand-orange flex items-center justify-end px-3 transition-all duration-75 relative shadow-[inset_-4px_0_10px_rgba(0,0,0,0.2)]"
                    style={{ width: `${(animatedValues["safety-hours"] / 4.8) * 100}%` }}
                  >
                    <div className="absolute right-0 top-0 bottom-0 w-1 bg-black border-l border-brand-gold" />
                    <span className="text-[10px] font-tech text-white font-bold tracking-normal z-10 shrink-0">
                      {animatedValues["safety-hours"]}M HRS
                    </span>
                  </div>
                </div>
                
                <div className="flex justify-between text-[8px] font-mono text-brand-slate mt-2">
                  <span>0.0M HOURS</span>
                  <span>2.4M LIMIT</span>
                  <span>4.8M RECORD</span>
                </div>
              </div>

              <p className="text-xs text-brand-slate leading-relaxed">
                Zero structural site lost-time incidents recorded across our heavy infrastructure portfolio over the last 15 consecutive quarters.
              </p>
            </div>
          </ScrollReveal>

          {/* STAT 2: LIFESPAN GUARANTEE (Concrete Drilling Depth Gauge) */}
          <ScrollReveal delay={150}>
            <div className="p-8 rounded-2xl bg-[#EAF0EB] text-brand-steel border border-slate-300 shadow-2xl flex flex-col justify-between h-[290px]">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[8px] font-tech text-brand-orange">INTEG.LIFE // METRIC</span>
                  <h3 className="text-lg font-bold text-brand-steel mt-1">
                    Guaranteed Lifespan Design
                  </h3>
                </div>
                <Icon name="Anchor" className="text-brand-orange" size={20} />
              </div>

              {/* Depth indicator */}
              <div className="my-4 flex items-center gap-6">
                <div className="w-12 h-20 bg-[#DDE5DE] rounded border border-slate-300 relative overflow-hidden flex flex-col justify-between py-1 shadow-inner">
                  <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 flex flex-col justify-between h-full text-[6px] font-mono text-brand-slate/40">
                    <span>-</span><span>-</span><span>-</span><span>-</span><span>-</span><span>-</span><span>-</span>
                  </div>

                  <div 
                    className="w-full bg-brand-orange transition-all duration-75 relative rounded-b shadow-[0_0_8px_#F97316]"
                    style={{ height: `${animatedValues["structural-durability"]}%` }}
                  />
                </div>

                <div className="flex-1 flex flex-col justify-center">
                  <span className="text-3xl font-black text-brand-steel tracking-tight font-mono">
                    {animatedValues["structural-durability"]} <span className="text-brand-orange text-lg">YEARS</span>
                  </span>
                  <span className="text-[9px] font-mono text-brand-slate">
                    VERIFIED DESIGN LIFECYCLE // BASE_100_COEFF
                  </span>
                </div>
              </div>

              <p className="text-xs text-brand-slate leading-relaxed">
                We anchor structural foundations directly to bedrocks using custom marine-grade epoxy rebar, guaranteeing centennial structural integrity.
              </p>
            </div>
          </ScrollReveal>

          {/* STAT 3: COMPLEX PROJECTS DELIVERED (Angle Compass Dial) */}
          <ScrollReveal delay={100}>
            <div className="p-8 rounded-2xl bg-[#EAF0EB] text-brand-steel border border-slate-300 shadow-2xl flex flex-col justify-between h-[290px]">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[8px] font-tech text-brand-orange">PROJ.INDEX // METRIC</span>
                  <h3 className="text-lg font-bold text-brand-steel mt-1">
                    Complex Projects Delivered
                  </h3>
                </div>
                <Icon name="Compass" className="text-brand-orange" size={20} />
              </div>

              {/* Rotary Compass dial */}
              <div className="my-4 flex items-center gap-6">
                <div className="w-20 h-20 rounded-full border border-slate-300 bg-[#DDE5DE] flex items-center justify-center relative overflow-hidden shadow-inner">
                  <div className="absolute inset-1 rounded-full border border-dashed border-brand-slate/20 animate-spin-slow" />
                  
                  <div 
                    className="absolute w-1 h-16 bg-brand-orange transition-transform duration-75 relative rounded"
                    style={{ transform: `rotate(${(animatedValues["completed-structures"] / 260) * 180}deg)` }}
                  >
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-brand-orange border border-white" />
                  </div>
                </div>

                <div className="flex-1 flex flex-col justify-center">
                  <span className="text-3xl font-black text-brand-steel tracking-tight font-mono">
                    {animatedValues["completed-structures"]}<span className="text-brand-orange text-lg">+</span>
                  </span>
                  <span className="text-[9px] font-mono text-brand-slate">
                    STRUCTURES COMMISSIONED // METROPOLIS_GEO
                  </span>
                </div>
              </div>

              <p className="text-xs text-brand-slate leading-relaxed">
                From commercial diagrid skyscrapers to massive cable-stayed highway bridge decks, we deliver complex infrastructure.
              </p>
            </div>
          </ScrollReveal>

          {/* STAT 4: EARTHQUAKE RESILIENCE (Seismic Wave Needle) */}
          <ScrollReveal delay={250}>
            <div className="p-8 rounded-2xl bg-[#EAF0EB] text-brand-steel border border-slate-300 shadow-2xl flex flex-col justify-between h-[290px]">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[8px] font-tech text-brand-orange">PHYSICS.SEISMIC // METRIC</span>
                  <h3 className="text-lg font-bold text-brand-steel mt-1">
                    Seismic Safety Capacity
                  </h3>
                </div>
                <Icon name="Activity" className="text-brand-orange" size={20} />
              </div>

              {/* Seismic wave needle visualization */}
              <div className="my-4 flex items-center gap-6">
                <div className="flex-1 h-20 bg-[#DDE5DE] rounded border border-slate-300 relative overflow-hidden flex items-center px-4 shadow-inner">
                  <svg className="w-full h-12 stroke-brand-orange fill-none stroke-[1.5] opacity-80">
                    <path 
                      d={isVisible 
                        ? `M 0 24 Q 20 5, 40 40 T 80 10 T 120 40 T 160 20 T 200 24`
                        : "M 0 24 L 200 24"
                      }
                      className={isVisible ? "animate-pulse" : ""}
                    />
                  </svg>
                  <div className="absolute top-0 bottom-0 left-0 w-0.5 bg-brand-orange/40 animate-ping" />
                </div>

                <div className="w-32 flex flex-col justify-center">
                  <span className="text-3xl font-black text-brand-steel tracking-tight font-mono">
                    {animatedValues["earthquake-resilience"]} <span className="text-brand-orange text-lg">Mw</span>
                  </span>
                  <span className="text-[9px] font-mono text-brand-slate">
                    RICHTER SCALE ABSORPTION // MAX_CAP
                  </span>
                </div>
              </div>

              <p className="text-xs text-brand-slate leading-relaxed">
                Our structures incorporate high-grade elastomeric bearings and hydraulic dampers to decouple building structures from ground motions.
              </p>
            </div>
          </ScrollReveal>

        </div>

      </div>
    </section>
  );
}
