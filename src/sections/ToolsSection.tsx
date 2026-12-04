import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FadeIn } from '../components/FadeIn';
import { SOFTWARE_TOOLS, type SoftwareTool } from '../data/portfolioData';

const ROW_1 = [...SOFTWARE_TOOLS.slice(0, 4), ...SOFTWARE_TOOLS.slice(0, 4), ...SOFTWARE_TOOLS.slice(0, 4)];
const ROW_2 = [...SOFTWARE_TOOLS.slice(4, 8), ...SOFTWARE_TOOLS.slice(4, 8), ...SOFTWARE_TOOLS.slice(4, 8)];

const ToolCard: React.FC<{ tool: SoftwareTool }> = ({ tool }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      tabIndex={0}
      className="group relative flex items-center gap-4 w-[250px] sm:w-[290px] shrink-0 rounded-3xl border border-[#D7E2EA]/15 bg-white/[0.04] backdrop-blur-md px-5 py-4 transition-all duration-300 hover:border-[#D7E2EA]/40 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 cursor-pointer"
      style={{
        boxShadow: hovered ? `0 12px 32px -8px ${tool.brandColor}40` : 'none',
      }}
    >
      {/* Animated Tooltip on Hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            transition={{ duration: 0.16 }}
            className="pointer-events-none absolute -top-14 left-1/2 -translate-x-1/2 z-30 w-max max-w-[260px] rounded-xl border border-white/20 bg-[#14151A] px-3.5 py-2 text-center shadow-2xl"
          >
            <span className="block text-[10px] font-semibold uppercase tracking-widest" style={{ color: tool.brandColor }}>
              {tool.category}
            </span>
            <span className="block text-xs font-light text-[#D7E2EA] truncate">
              {tool.description}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Logo: Grayscale by default -> Full Brand Color on hover */}
      <div className="relative h-12 w-12 shrink-0 rounded-2xl overflow-hidden bg-white/5 p-1.5 flex items-center justify-center">
        <img
          src={tool.logoSrc}
          alt={`${tool.name} logo`}
          loading="lazy"
          className="h-full w-full object-contain grayscale opacity-65 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 will-change-transform"
        />
      </div>

      {/* Tool Name & Category */}
      <div className="min-w-0">
        <h3 className="text-sm sm:text-base font-semibold uppercase tracking-wide text-[#D7E2EA]/80 transition-colors duration-200 group-hover:text-white truncate">
          {tool.name}
          {tool.alias && (
            <span className="ml-1.5 text-xs font-light lowercase text-[#D7E2EA]/45">
              ({tool.alias})
            </span>
          )}
        </h3>
        <span className="block text-xs font-light text-[#D7E2EA]/50 transition-colors duration-200 group-hover:text-[#D7E2EA]/80 truncate">
          {tool.category}
        </span>
      </div>
    </div>
  );
};

export const ToolsSection: React.FC = () => {
  return (
    <section
      id="tools"
      className="relative bg-[#0C0C0C] py-20 sm:py-24 md:py-28 overflow-hidden border-t border-[#D7E2EA]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 mb-12 sm:mb-16">
        <FadeIn delay={0} y={35} className="text-center">
          <span className="inline-block rounded-full border border-[#D7E2EA]/25 bg-white/5 px-4 py-1.5 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-[#BBCCD7] mb-5">
            Tools &amp; Software Stack
          </span>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(2.5rem, 8.5vw, 116px)' }}
          >
            Softwares I Know
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base font-light text-[#D7E2EA]/65">
            Hover over any platform to illuminate the stack I rely on for CRM automation, ad operations, and analytics.
          </p>
        </FadeIn>
      </div>

      {/* Dual-Row Infinite Marquee */}
      <div className="relative flex flex-col gap-5 py-6">
        {/* Soft edge fade masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 z-20 bg-gradient-to-r from-[#0C0C0C] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 z-20 bg-gradient-to-l from-[#0C0C0C] to-transparent" />

        {/* Row 1: CRM & Automation */}
        <div className="marquee-wrapper overflow-visible py-2">
          <div className="marquee-track marquee-left flex gap-4 sm:gap-5 w-max">
            {ROW_1.map((tool, idx) => (
              <ToolCard key={`r1-${tool.name}-${idx}`} tool={tool} />
            ))}
          </div>
        </div>

        {/* Row 2: Ads, Social, Analytics & Productivity */}
        <div className="marquee-wrapper overflow-visible py-2">
          <div className="marquee-track marquee-right flex gap-4 sm:gap-5 w-max">
            {ROW_2.map((tool, idx) => (
              <ToolCard key={`r2-${tool.name}-${idx}`} tool={tool} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
