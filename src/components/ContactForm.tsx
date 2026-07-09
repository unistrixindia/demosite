"use client";

import { useState } from "react";
import Icon from "./Icon";
import ScrollReveal from "./ScrollReveal";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    projectType: "Commercial Skyscraper",
    budget: "$10M - $50M",
    scope: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStep, setSubmitStep] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const steps = [
    "Analyzing soil bearing capacity...",
    "Estimating core concrete volume...",
    "Calibrating seismic damper joints...",
    "Clash-checking structural models...",
    "Finalizing report sheet..."
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setIsSubmitting(true);
    setSubmitStep(0);

    const interval = setInterval(() => {
      setSubmitStep((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          setTimeout(() => {
            setIsSubmitting(false);
            setIsComplete(true);
          }, 600);
          return prev;
        }
      });
    }, 800);
  };

  return (
    <section id="contact" className="relative py-28 bg-[#DDE5DE] text-brand-steel overflow-hidden border-t border-slate-300/80">
      {/* Background blueprint grid */}
      <div className="absolute inset-0 blueprint-grid opacity-15 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <ScrollReveal>
          <div className="mb-16 text-center">
            <span className="text-[10px] font-tech text-brand-orange tracking-[0.3em] block mb-2">
              // PROJECT INTAKE PROTOCOL
            </span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4 text-brand-steel">
              Start Your Structure.
            </h2>
            <p className="text-sm text-brand-slate leading-relaxed max-w-xl mx-auto">
              Submit your site details, architectural plans, or initial concepts to trigger our structural engineering appraisal.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={150}>
          <div className="rounded-3xl border border-brand-steel/50 bg-brand-steel-dark text-white p-8 md:p-12 shadow-2xl relative blueprint-grid-fine">
            
            {/* Decorative Corner Anchors */}
            <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-brand-orange/40" />
            <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-brand-orange/40" />
            <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-brand-orange/40" />
            <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-brand-orange/40" />
            
            <div className="absolute top-4 right-10 text-[8px] font-mono text-brand-slate uppercase">
              FORM_REF: INT_SEC_88A
            </div>

            {!isComplete ? (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6 relative z-10">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Name */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[8px] font-tech text-brand-orange">
                      CLIENT ID // PRINCIPAL INVESTIGATOR
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="E.g., Dr. Marcus Sterling"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#EAF0EB] border border-slate-300 rounded-lg p-3 text-sm text-brand-steel placeholder-brand-slate/60 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/50 transition-colors shadow-inner"
                    />
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[8px] font-tech text-brand-orange">
                      COMMUNICATION ADDR // EMAIL
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="sterling@engineering-corp.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#EAF0EB] border border-slate-300 rounded-lg p-3 text-sm text-brand-steel placeholder-brand-slate/60 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/50 transition-colors shadow-inner"
                    />
                  </div>

                  {/* Company */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[8px] font-tech text-brand-orange">
                      AFFILIATED CORPORATION
                    </label>
                    <input
                      type="text"
                      placeholder="Sterling & Partners Holdings"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full bg-[#EAF0EB] border border-slate-300 rounded-lg p-3 text-sm text-brand-steel placeholder-brand-slate/60 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/50 transition-colors shadow-inner"
                    />
                  </div>

                  {/* Project Category */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[8px] font-tech text-brand-orange">
                      STRUCTURAL CLASSIFICATION
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full bg-[#EAF0EB] border border-slate-300 text-brand-steel rounded-lg p-3 text-sm focus:outline-none focus:border-brand-orange transition-colors shadow-inner"
                    >
                      <option>Commercial Skyscraper</option>
                      <option>Bespoke Private Residence</option>
                      <option>Heavy Transit / Infrastructure</option>
                      <option>Corporate Interior Office</option>
                    </select>
                  </div>
                </div>

                {/* Budget Range */}
                <div className="flex flex-col gap-2">
                  <label className="text-[8px] font-tech text-brand-orange">
                    CAPITAL EXPENDITURE SCALE (EST. CAPEX)
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {["<$5M", "$5M - $10M", "$10M - $50M", "$50M+"].map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setFormData({ ...formData, budget: b })}
                        className={`p-3 rounded-lg text-xs font-mono border transition-all ${
                          formData.budget === b
                            ? "bg-brand-orange text-white border-brand-orange shadow-[0_2px_10px_rgba(249,115,22,0.2)]"
                            : "bg-[#EAF0EB] border-slate-300 text-brand-slate hover:border-brand-orange/40 shadow-sm"
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Scope description */}
                <div className="flex flex-col gap-2">
                  <label className="text-[8px] font-tech text-brand-orange">
                    PHYSICAL SCOPE & STRUCTURAL REQUIREMENTS
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Outline spatial limits, cantilevers, soil parameters, or BIM twin objectives..."
                    value={formData.scope}
                    onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                    className="w-full bg-[#EAF0EB] border border-slate-300 rounded-lg p-3 text-sm text-brand-steel placeholder-brand-slate/60 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/50 transition-colors shadow-inner"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-lg bg-brand-orange text-xs font-tech font-bold text-white shadow-[0_4px_15px_rgba(249,115,22,0.2)] hover:bg-brand-orange/95 disabled:bg-brand-steel transition-colors flex items-center justify-center gap-2 group mt-4 animate-pulse-slow"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <Icon name="Activity" size={14} className="animate-spin text-white" />
                      SUBMITTING BLUEPRINT FOR EVALUATION
                    </span>
                  ) : (
                    <>
                      TRANSMIT SPEC SHEET FOR APPRAISAL
                      <Icon name="ArrowRight" size={14} className="group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>

              </form>
            ) : (
              // Success Layout
              <div className="flex flex-col items-center justify-center text-center py-10 relative z-10 animate-in fade-in zoom-in-95 duration-300">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500 mb-6">
                  <Icon name="Check" size={32} />
                </div>
                <h3 className="text-2xl font-black text-white tracking-tight mb-2">
                  Transmission Successful.
                </h3>
                <p className="text-sm text-brand-concrete max-w-md mb-8 leading-relaxed">
                  Your project parameters have been uploaded to our digital core. A structural estimator will contact your lead office in 24 hours.
                </p>
                
                <button
                  onClick={() => setIsComplete(false)}
                  className="px-6 py-2.5 rounded-lg border border-brand-steel/60 bg-brand-steel text-[10px] font-tech text-white hover:text-brand-orange shadow-sm"
                >
                  SUBMIT ANOTHER INTAKE
                </button>
              </div>
            )}

            {/* Simulation loader screen overlay */}
            {isSubmitting && (
              <div className="absolute inset-0 z-30 bg-brand-steel-dark/95 backdrop-blur-sm rounded-3xl flex flex-col items-center justify-center p-8 animate-in fade-in duration-200 text-white">
                <div className="max-w-md w-full flex flex-col gap-6 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <Icon name="Activity" size={36} className="text-brand-orange animate-pulse" />
                    <span className="text-[10px] font-tech text-brand-orange tracking-widest uppercase">
                      SEISMIC LOAD CALIBRATION CORE
                    </span>
                  </div>

                  <div className="text-sm font-mono text-white font-bold h-6">
                    {steps[submitStep]}
                  </div>

                  {/* Progress bar */}
                  <div className="w-full h-2 bg-brand-steel rounded-full overflow-hidden border border-brand-steel/50">
                    <div
                      className="h-full bg-brand-orange transition-all duration-300 ease-out"
                      style={{ width: `${((submitStep + 1) / steps.length) * 100}%` }}
                    />
                  </div>

                  <span className="text-[8px] font-mono text-brand-slate uppercase">
                    CALCULATING MASS VECTORS // GRID_REF_OK
                  </span>
                </div>
              </div>
            )}

          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
