import { companyInfo } from "@/src/data/content";
import Icon from "./Icon";

export default function Footer() {
  return (
    <footer className="relative bg-[#EAF0EB] dark:bg-brand-steel-deep text-brand-steel dark:text-white border-t border-slate-300 dark:border-brand-steel/30 pt-16 pb-8 overflow-hidden">
      {/* Background fine grid */}
      <div className="absolute inset-0 blueprint-grid-fine opacity-[0.05] dark:opacity-[0.03] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-white dark:bg-brand-steel flex items-center justify-center border border-slate-300 dark:border-brand-orange/40 shadow-sm">
                <Icon name="HardHat" className="text-brand-orange" size={18} />
              </div>
              <span className="text-sm font-black tracking-wider text-brand-steel dark:text-white">
                {companyInfo.name}
              </span>
            </div>
            
            <p className="text-xs text-brand-slate leading-relaxed">
              We design and construct high-performance environments engineered to stand across generations.
            </p>

            <div className="flex items-center gap-3 mt-2">
              {companyInfo.socials.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  className="w-8 h-8 rounded-lg bg-white dark:bg-brand-steel/50 border border-slate-300 dark:border-brand-steel flex items-center justify-center text-brand-slate hover:text-brand-orange dark:hover:text-brand-orange hover:border-brand-orange dark:hover:border-brand-orange transition-colors shadow-sm"
                >
                  <span className="text-[10px] font-tech font-bold">
                    {social.platform[0]}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Technical Divisions Sitemap */}
          <div className="flex flex-col gap-4">
            <span className="text-[9px] font-tech text-brand-orange">
              // TECHNICAL DIVISIONS
            </span>
            <ul className="flex flex-col gap-2.5 text-xs text-brand-slate">
              <li>
                <a href="#engineering" className="hover:text-brand-orange dark:hover:text-white transition-colors">
                  FEA Structural Diagnostics
                </a>
              </li>
              <li>
                <a href="#journey" className="hover:text-brand-orange dark:hover:text-white transition-colors">
                  Geotechnical Subsoil Profiling
                </a>
              </li>
              <li>
                <a href="#materials" className="hover:text-brand-orange dark:hover:text-white transition-colors">
                  Advanced Composite Metallurgy
                </a>
              </li>
              <li>
                <a href="#qa" className="hover:text-brand-orange dark:hover:text-white transition-colors">
                  LEED Environmental Calibration
                </a>
              </li>
            </ul>
          </div>

          {/* Corporate Sitemap */}
          <div className="flex flex-col gap-4">
            <span className="text-[9px] font-tech text-brand-orange">
              // OPERATIONS & RESOURCES
            </span>
            <ul className="flex flex-col gap-2.5 text-xs text-brand-slate">
              <li>
                <a href="#portfolio" className="hover:text-brand-orange dark:hover:text-white transition-colors">
                  Active Diagrid Skyscraper Port
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-brand-orange dark:hover:text-white transition-colors">
                  Stakeholder Case Archives
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-brand-orange dark:hover:text-white transition-colors">
                  Intake Information Protocol
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-brand-orange dark:hover:text-white transition-colors">
                  Technical Bid Tenders
                </a>
              </li>
            </ul>
          </div>

          {/* Core Specifications Address */}
          <div className="flex flex-col gap-4">
            <span className="text-[9px] font-tech text-brand-orange">
              // GLOBAL BASE COORDINATES
            </span>
            <div className="flex flex-col gap-3 text-xs text-brand-slate leading-relaxed">
              <p>{companyInfo.address}</p>
              <div>
                <span className="block text-[8px] font-tech text-brand-orange">INT_COMMS_LINK</span>
                <span className="text-brand-steel dark:text-brand-concrete">{companyInfo.email}</span>
              </div>
              <div>
                <span className="block text-[8px] font-tech text-brand-orange">DIRECT_SECURE_DIAL</span>
                <span className="text-brand-steel dark:text-brand-concrete">{companyInfo.phone}</span>
              </div>
            </div>
          </div>

        </div>

        <div className="h-[1px] bg-slate-300 dark:bg-brand-steel/40 my-8" />

        {/* Footer Base Info & Operational Status */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 text-[10px] font-mono text-brand-slate">
          <div>
            © {new Date().getFullYear()} {companyInfo.name.toUpperCase()}. ALL STRUCTURES RESERVED.
            <span className="block sm:inline sm:ml-4">LIC: #NYC-STR-90924</span>
          </div>

          {/* Uptime telemetry node */}
          <div className="flex items-center gap-2 bg-white dark:bg-brand-steel-dark/50 border border-slate-300 dark:border-brand-steel px-3 py-1.5 rounded self-start sm:self-auto shadow-sm dark:shadow-none">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            <span className="text-[8px] font-tech text-brand-steel dark:text-white">
              CORE_NODES: ONLINE // 99.98% UPTIME
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
