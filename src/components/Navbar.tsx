"use client";

import { useState, useEffect } from "react";
import { companyInfo, navigation } from "@/src/data/content";
import Icon from "./Icon";

export default function Navbar() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#DDE5DE]/95 dark:bg-brand-steel-dark/95 border-b border-slate-300/85 dark:border-brand-steel/50 backdrop-blur-md py-3 shadow-sm"
          : "bg-transparent py-6"
      }`}
    >
      {/* Scroll Progress Tape Measure */}
      <div className="absolute bottom-0 left-0 w-full h-[3px] bg-slate-300/50 dark:bg-brand-steel/30">
        <div
          className="h-full bg-brand-orange transition-all duration-75 ease-out relative"
          style={{ width: `${scrollProgress}%` }}
        >
          <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-brand-orange border border-white shadow-[0_0_8px_#F97316]" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo with Structural Icon */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-lg bg-[#EAF0EB] dark:bg-brand-steel flex items-center justify-center border border-slate-300 dark:border-brand-orange/50 shadow-inner group-hover:border-brand-orange transition-colors">
            <Icon name="HardHat" className="text-brand-orange animate-pulse" size={20} />
          </div>
          <div className="flex flex-col">
            <span className="text-xs md:text-sm lg:text-base font-black tracking-wider text-brand-steel dark:text-white group-hover:text-brand-orange transition-colors">
              {companyInfo.name}
            </span>
            <span className="text-[8px] font-tech text-brand-slate tracking-[0.2em]">
              EST. {companyInfo.founded} // SECURE_BUILD
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="px-4 py-2 text-xs font-tech text-brand-steel dark:text-brand-concrete hover:text-brand-orange dark:hover:text-white transition-colors relative group"
            >
              <span>{item.label}</span>
              <span className="absolute bottom-0 left-2 right-2 h-[2px] bg-brand-orange scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
              <span className="absolute top-1 left-1 text-[7px] text-brand-orange opacity-0 group-hover:opacity-100 transition-opacity">
                [
              </span>
              <span className="absolute bottom-1 right-1 text-[7px] text-brand-orange opacity-0 group-hover:opacity-100 transition-opacity">
                ]
              </span>
            </a>
          ))}
        </nav>

        {/* Call to Action */}
        <div className="hidden sm:flex items-center gap-4">
          <a
            href="#contact"
            className="px-5 py-2.5 rounded-lg bg-[#EAF0EB] dark:bg-brand-steel text-xs font-tech text-brand-steel dark:text-white border border-slate-300 dark:border-brand-steel/60 shadow-[4px_4px_10px_rgba(0,0,0,0.03),-2px_-2px_6px_#ffffff] dark:shadow-none hover:shadow-none hover:translate-y-[1px] transition-all flex items-center gap-2 group border-t-brand-orange/30"
          >
            <span className="group-hover:text-brand-orange transition-colors">BOOK CONSULTATION</span>
            <Icon
              name="ArrowRight"
              className="text-brand-slate group-hover:text-brand-orange transition-all group-hover:translate-x-1"
              size={14}
            />
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg bg-[#EAF0EB] dark:bg-brand-steel/50 border border-slate-300 dark:border-brand-steel text-brand-steel dark:text-white flex items-center justify-center"
        >
          <Icon name={mobileMenuOpen ? "X" : "Menu"} size={20} />
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-[#DDE5DE] dark:bg-brand-steel-dark/95 border-b border-slate-300 dark:border-brand-steel shadow-2xl py-6 px-6 backdrop-blur-lg flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-2">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 px-4 rounded-lg hover:bg-slate-200/50 dark:hover:bg-brand-steel/30 text-sm font-tech text-brand-steel dark:text-brand-concrete hover:text-brand-orange dark:hover:text-white transition-all flex items-center justify-between"
              >
                <span>{item.label}</span>
                <span className="text-brand-orange font-mono text-[10px]">{"//"} SELECT</span>
              </a>
            ))}
          </div>
          <div className="h-[1px] bg-slate-300 dark:bg-brand-steel/40 my-2" />
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="py-3.5 w-full rounded-lg bg-brand-orange text-center text-xs font-tech text-white hover:bg-brand-orange/80 transition-all block shadow-[0_4px_12px_rgba(249,115,22,0.3)]"
          >
            BOOK CONSULTATION
          </a>
        </div>
      )}
    </header>
  );
}
