"use client";

import { useState } from "react";
import { testimonials } from "@/src/data/content";
import Icon from "./Icon";
import ScrollReveal from "./ScrollReveal";

export default function ClientTestimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[activeIndex];

  return (
    <section id="testimonials" className="relative py-24 bg-[#DDE5DE] text-brand-steel overflow-hidden border-t border-slate-300/80">
      {/* Background blueprint grid */}
      <div className="absolute inset-0 blueprint-grid opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <ScrollReveal>
          <div className="mb-20 text-center max-w-2xl mx-auto">
            <span className="text-[10px] font-tech text-brand-orange tracking-[0.3em] block mb-2">
              // CLIENT ASSESSMENT
            </span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4 text-brand-steel">
              Legacy Partnerships.
            </h2>
            <p className="text-sm text-brand-slate leading-relaxed">
              We don't simply deliver concrete and steel. We build trust that spans generations, proven by testimonials from leading global architectural and development planning bodies.
            </p>
          </div>
        </ScrollReveal>

        {/* Carousel slide container */}
        <div className="max-w-4xl mx-auto">
          <ScrollReveal delay={150}>
            <div className="relative p-8 md:p-12 rounded-3xl border border-brand-steel/50 bg-brand-steel-dark text-white shadow-2xl overflow-hidden blueprint-grid-fine">
              
              {/* Quote design accents */}
              <span className="absolute top-6 left-6 text-brand-orange/10 text-9xl font-serif select-none pointer-events-none">
                “
              </span>
              <div className="absolute bottom-3 right-6 text-[8px] font-mono text-brand-slate">
                TEST_REF_0{activeIndex + 1} // SECURE_HANDOVER
              </div>

              <div className="relative z-10 flex flex-col gap-6">
                
                {/* Rating stars */}
                <div className="flex gap-1.5 text-brand-orange">
                  {[...Array(current.rating)].map((_, i) => (
                    <Icon key={i} name="Star" size={14} className="fill-brand-orange" />
                  ))}
                </div>

                {/* Quote block */}
                <blockquote className="text-base md:text-xl text-brand-concrete leading-relaxed font-medium italic">
                  "{current.quote}"
                </blockquote>

                <div className="h-[1px] bg-brand-steel/50 my-2" />

                {/* Author profile & Project ref */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex flex-col">
                    <span className="text-lg font-black text-white">{current.author}</span>
                    <span className="text-xs text-brand-slate">
                      {current.role} // <span className="text-brand-orange">{current.company}</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-2 bg-brand-steel/40 border border-brand-steel/60 py-1.5 px-4 rounded-lg self-start md:self-auto shadow-md">
                    <Icon name="HardHat" className="text-brand-orange" size={12} />
                    <span className="text-[10px] font-tech text-white">
                      PROJECT: {current.project.toUpperCase()}
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </ScrollReveal>

          {/* Carousel controls */}
          <ScrollReveal delay={250}>
            <div className="flex justify-center gap-4 mt-8">
              <button
                onClick={prev}
                className="w-12 h-12 rounded-xl bg-[#EAF0EB] border border-slate-300 text-brand-slate hover:text-brand-orange flex items-center justify-center shadow-[4px_4px_10px_rgba(0,0,0,0.03)] hover:shadow-none hover:translate-y-[1px] transition-all"
              >
                <Icon name="ArrowRight" size={16} className="rotate-180 text-brand-orange" />
              </button>
              <button
                onClick={next}
                className="w-12 h-12 rounded-xl bg-[#EAF0EB] border border-slate-300 text-brand-slate hover:text-brand-orange flex items-center justify-center shadow-[4px_4px_10px_rgba(0,0,0,0.03)] hover:shadow-none hover:translate-y-[1px] transition-all"
              >
                <Icon name="ArrowRight" size={16} className="text-brand-orange" />
              </button>
            </div>
          </ScrollReveal>
        </div>

      </div>
    </section>
  );
}
