"use client";

import { useState } from "react";
import { faqs } from "@/src/data/content";
import Icon from "./Icon";
import ScrollReveal from "./ScrollReveal";

export default function FAQSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <section id="faq" className="relative py-24 bg-brand-steel-dark text-white overflow-hidden border-t border-brand-steel/30">
      <div className="absolute left-10 top-10 text-[9px] font-mono text-brand-slate/30 hidden md:block">
        DOC_INDEX: FAQ_ARCHIVE // V2
      </div>

      {/* Blueprint Grid Background */}
      <div className="absolute inset-0 blueprint-grid opacity-15 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <ScrollReveal>
          <div className="mb-16 text-center">
            <span className="text-[10px] font-tech text-brand-orange tracking-[0.3em] block mb-2">
              // INFORMATION MATRIX
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
              Frequently Asked Queries.
            </h2>
          </div>
        </ScrollReveal>

        {/* FAQ Accordion List */}
        <div className="flex flex-col gap-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqId === faq.id;
            return (
              <ScrollReveal key={faq.id} delay={idx * 80}>
                <div
                  className="rounded-xl border border-slate-300 bg-[#EAF0EB] text-brand-steel overflow-hidden shadow-xl transition-all duration-300"
                >
                  {/* Trigger Button */}
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left p-6 flex items-center justify-between gap-4 hover:bg-[#DDE5DE]/40 transition-colors"
                  >
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[8px] font-tech text-brand-orange">
                        CAT // {faq.category.toUpperCase()}
                      </span>
                      <span className="text-base font-bold tracking-tight text-brand-steel">
                        {faq.question}
                      </span>
                    </div>
                    
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center border border-slate-300 transition-all ${
                      isOpen ? "bg-brand-orange text-white border-brand-orange shadow-[0_0_8px_#F97316]" : "bg-slate-200 text-brand-slate"
                    }`}>
                      <Icon name={isOpen ? "ChevronUp" : "ChevronDown"} size={14} />
                    </div>
                  </button>

                  {/* Collapsible Content */}
                  <div
                    className={`transition-all duration-300 ease-in-out overflow-hidden ${
                      isOpen ? "max-h-[300px] border-t border-slate-200" : "max-h-0"
                    }`}
                  >
                    <div className="p-6 bg-[#DDE5DE]/50 text-xs md:text-sm text-brand-slate leading-relaxed">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}
