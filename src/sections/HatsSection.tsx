import React, { useState } from 'react';
import {
  AnimatePresence,
  LayoutGroup,
  MotionConfig,
  motion,
  useReducedMotion,
} from 'framer-motion';
import {
  Megaphone,
  MessageCircle,
  RotateCcw,
  Share2,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { CaseStudyBlock } from '../components/CaseStudyBlock';
import { WardrobeCap } from '../components/WardrobeCap';
import { CASE_STUDIES, HAT_TABS, type HatTab } from '../data/portfolioData';

interface HatTheme {
  accentHex: string;
  spotlight: string;
  badgeText: string;
  shelfTilt: number;
  icon: React.ReactNode;
}

const HAT_THEMES: Record<HatTab['id'], HatTheme> = {
  'social-media': {
    accentHex: '#B600A8',
    spotlight: 'rgba(182, 0, 168, 0.24)',
    badgeText: '#F5D0FE',
    shelfTilt: -5,
    icon: <Share2 className="w-3.5 h-3.5 shrink-0" />,
  },
  whatsapp: {
    accentHex: '#25D366',
    spotlight: 'rgba(37, 211, 102, 0.22)',
    badgeText: '#A7F3D0',
    shelfTilt: 3,
    icon: <MessageCircle className="w-3.5 h-3.5 shrink-0" />,
  },
  'paid-campaigns': {
    accentHex: '#F97316',
    spotlight: 'rgba(249, 115, 22, 0.24)',
    badgeText: '#FED7AA',
    shelfTilt: -4,
    icon: <Megaphone className="w-3.5 h-3.5 shrink-0" />,
  },
};

export const HatsSection: React.FC = () => {
  const [selectedHat, setSelectedHat] = useState<HatTab['id'] | null>(null);
  const [hoveredHat, setHoveredHat] = useState<HatTab['id'] | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const activeCaseStudy =
    selectedHat && selectedHat !== 'paid-campaigns'
      ? CASE_STUDIES.find((cs) => cs.hatId === selectedHat) ?? null
      : null;

  const activeTab = selectedHat
    ? HAT_TABS.find((t) => t.id === selectedHat) ?? null
    : null;

  const activeTheme = selectedHat ? HAT_THEMES[selectedHat] : null;

  const capFlightTransition = prefersReducedMotion
    ? { duration: 0.01 }
    : {
        layout: {
          type: 'spring' as const,
          stiffness: 205,
          damping: 25,
          mass: 0.9,
        },
      };

  const handleShelfSelect = (hatId: HatTab['id']) => {
    setSelectedHat((prev) => (prev === hatId ? null : hatId));
  };

  return (
    <section
      id="hats"
      className="relative z-10 bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-20 sm:pb-28"
    >
      <div className="max-w-7xl mx-auto">
        {/* Intro Header */}
        <FadeIn delay={0} y={40}>
          <div className="text-center max-w-5xl mx-auto mb-10 sm:mb-14">
            <span className="inline-block rounded-full border border-[#D7E2EA]/25 bg-white/5 px-4 py-1.5 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-[#BBCCD7] mb-5">
              One Year • Multiple Roles
            </span>
            <h2
              className="hero-heading font-black uppercase leading-[0.95] tracking-tight"
              style={{ fontSize: 'clamp(2.2rem, 6.4vw, 88px)' }}
            >
              In this one year, I have worn so many hats&hellip;
            </h2>
          </div>
        </FadeIn>

        {/* Interactive Hat Wardrobe Showcase */}
        <MotionConfig reducedMotion="user">
          <LayoutGroup id="hat-wardrobe">
            <div className="rounded-[36px] sm:rounded-[44px] border border-[#D7E2EA]/15 bg-gradient-to-b from-[#13141B]/95 to-[#0E0F14]/95 p-5 sm:p-8 md:p-10 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                {/* Portrait Stage: Shown first on mobile so taps on shelves below fly up cleanly */}
                <div className="order-1 lg:order-2 lg:col-span-5 flex flex-col items-center">
                  <div className="relative w-full max-w-[290px] sm:max-w-[350px] lg:max-w-[410px] aspect-[10/11] rounded-[32px] border border-[#D7E2EA]/20 bg-[#111218] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.7)]">
                    {/* Ambient Studio Spotlight behind Anubhi */}
                    <motion.div
                      aria-hidden="true"
                      animate={{
                        background: activeTheme
                          ? `radial-gradient(circle at 50% 34%, ${activeTheme.spotlight} 0%, rgba(17,18,24,0) 68%)`
                          : 'radial-gradient(circle at 50% 36%, rgba(187, 204, 215, 0.14) 0%, rgba(17,18,24,0) 65%)',
                      }}
                      transition={{ duration: 0.45 }}
                      className="pointer-events-none absolute inset-0"
                    />

                    {/* Subtle Editorial Wardrobe Arch Frame */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-3 rounded-[24px] border border-[#D7E2EA]/10"
                    />

                    {/* Anubhi's Existing Transparent Portrait */}
                    <img
                      src="/portrait.png"
                      alt="Anubhi illustrated portrait"
                      className="absolute bottom-0 left-0 w-full h-auto object-contain select-none pointer-events-none"
                      draggable={false}
                    />

                    {/* Natural Bottom Vignette for Status Pill Legibility */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B0C10] via-[#0B0C10]/70 to-transparent"
                    />

                    {/* Head Hat Mount Slot (aligned to Anubhi's crown & hairline) */}
                    <div
                      className="pointer-events-none absolute z-20 aspect-[3/2]"
                      style={{
                        top: '-3.5%',
                        left: '17.5%',
                        width: '67%',
                      }}
                    >
                      {selectedHat && (
                        <motion.div
                          layoutId={`wardrobe-cap-${selectedHat}`}
                          transition={capFlightTransition}
                          className="w-full h-full will-change-transform"
                        >
                          <motion.div
                            initial={
                              prefersReducedMotion ? false : { rotate: -6, scale: 0.96 }
                            }
                            animate={{ rotate: -2.5, scale: 1 }}
                            transition={
                              prefersReducedMotion
                                ? { duration: 0.01 }
                                : { type: 'spring', stiffness: 220, damping: 22 }
                            }
                            className="w-full h-full"
                          >
                            <WardrobeCap
                              variant={selectedHat}
                              isWorn
                              className="w-full h-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.55)]"
                            />
                          </motion.div>
                        </motion.div>
                      )}
                    </div>

                    {/* Bottom Status / Prompt Overlay */}
                    <div className="absolute inset-x-4 bottom-4 z-30 flex justify-center">
                      <AnimatePresence mode="wait">
                        {!activeTab || !activeTheme ? (
                          <motion.div
                            key="idle-prompt"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.25 }}
                            className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/25 bg-[#0C0C0C]/85 backdrop-blur-md px-4 py-2 text-center shadow-lg"
                          >
                            <Sparkles className="w-3.5 h-3.5 shrink-0 text-[#BBCCD7]" />
                            <span className="text-xs sm:text-sm font-medium text-[#D7E2EA]">
                              Choose a hat and discover what I do.
                            </span>
                          </motion.div>
                        ) : (
                          <motion.div
                            key={`wearing-${activeTab.id}`}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.25 }}
                            className="inline-flex items-center gap-2.5 rounded-full border bg-[#0C0C0C]/90 backdrop-blur-md pl-3.5 pr-2 py-1.5 shadow-xl"
                            style={{ borderColor: `${activeTheme.accentHex}66` }}
                          >
                            <span
                              className="h-2 w-2 rounded-full shrink-0"
                              style={{ backgroundColor: activeTheme.accentHex }}
                            />
                            <span className="text-xs sm:text-sm font-medium text-white truncate max-w-[180px] sm:max-w-[220px]">
                              {activeTab.label}
                            </span>
                            <button
                              type="button"
                              onClick={() => setSelectedHat(null)}
                              aria-label="Return hat to shelf"
                              title="Return hat to shelf"
                              className="inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-white/20 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-[#D7E2EA] transition-colors cursor-pointer"
                            >
                              <RotateCcw className="w-3 h-3" />
                              <span className="hidden sm:inline">Reset</span>
                            </button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>

                {/* Wardrobe Shelves Column */}
                <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#BBCCD7]/70">
                        The Hat Wardrobe
                      </span>
                      <span className="h-1 w-1 rounded-full bg-[#D7E2EA]/30" />
                      <span className="text-xs font-light text-[#D7E2EA]/55">
                        Select a cap to try it on
                      </span>
                    </div>
                    {selectedHat && (
                      <button
                        type="button"
                        onClick={() => setSelectedHat(null)}
                        className="text-xs font-medium uppercase tracking-wider text-[#BBCCD7]/75 hover:text-white transition-colors cursor-pointer"
                      >
                        Put hat back
                      </button>
                    )}
                  </div>

                  {/* 3 Distinct Shelf Compartments */}
                  <div
                    role="radiogroup"
                    aria-label="Marketing Hats Wardrobe"
                    className="flex flex-col gap-4"
                  >
                    {HAT_TABS.map((tab) => {
                      const theme = HAT_THEMES[tab.id];
                      const isSelected = selectedHat === tab.id;
                      const isHovered = hoveredHat === tab.id;

                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          onClick={() => handleShelfSelect(tab.id)}
                          onMouseEnter={() => setHoveredHat(tab.id)}
                          onMouseLeave={() => setHoveredHat(null)}
                          onFocus={() => setHoveredHat(tab.id)}
                          onBlur={() => setHoveredHat(null)}
                          className="group relative w-full text-left rounded-[26px] border transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 cursor-pointer overflow-hidden"
                          style={{
                            borderColor: isSelected
                              ? `${theme.accentHex}88`
                              : isHovered
                              ? 'rgba(215, 226, 234, 0.34)'
                              : 'rgba(215, 226, 234, 0.14)',
                            background: isSelected
                              ? `linear-gradient(110deg, ${theme.accentHex}16 0%, rgba(18, 19, 26, 0.92) 55%)`
                              : 'rgba(18, 19, 25, 0.78)',
                          }}
                        >
                          {/* Subtle Shelf Recess Lighting */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                            style={{
                              opacity: isHovered || isSelected ? 1 : 0.35,
                              background: `radial-gradient(circle at 18% 42%, ${theme.spotlight} 0%, transparent 52%)`,
                            }}
                          />

                          <div className="relative z-10 flex items-center gap-4 sm:gap-6 px-4 py-4 sm:px-6 sm:py-5">
                            {/* Cap Display Cubby + Shelf Ledge */}
                            <div className="relative w-[112px] sm:w-[138px] shrink-0 flex flex-col items-center pt-1 pb-2.5">
                              {/* Cap Container (consistent 3/2 aspect ratio with portrait slot) */}
                              <div className="relative w-[96px] sm:w-[114px] aspect-[3/2] flex items-center justify-center">
                                {isSelected ? (
                                  /* Recessed Ghost Silhouette while Cap is on Anubhi's Head */
                                  <div className="w-full h-full flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#D7E2EA]/25 bg-white/[0.02] px-2 text-center">
                                    <span
                                      className="text-[10px] font-semibold uppercase tracking-widest"
                                      style={{ color: theme.badgeText }}
                                    >
                                      Wearing
                                    </span>
                                    <span className="text-[10px] font-light text-[#D7E2EA]/50 mt-0.5">
                                      Tap to return
                                    </span>
                                  </div>
                                ) : (
                                  <motion.div
                                    layoutId={`wardrobe-cap-${tab.id}`}
                                    transition={capFlightTransition}
                                    className="w-full h-full will-change-transform"
                                  >
                                    <motion.div
                                      animate={
                                        prefersReducedMotion
                                          ? undefined
                                          : {
                                              y: isHovered ? -6 : 0,
                                              rotate: isHovered
                                                ? theme.shelfTilt + 4
                                                : theme.shelfTilt,
                                              scale: isHovered ? 1.06 : 1,
                                            }
                                      }
                                      transition={{
                                        type: 'spring',
                                        stiffness: 280,
                                        damping: 22,
                                      }}
                                      className="w-full h-full"
                                    >
                                      <WardrobeCap
                                        variant={tab.id}
                                        className="w-full h-full drop-shadow-[0_10px_14px_rgba(0,0,0,0.65)]"
                                      />
                                    </motion.div>
                                  </motion.div>
                                )}
                              </div>

                              {/* Resting Elliptical Shadow on Shelf */}
                              <div
                                aria-hidden="true"
                                className="h-1.5 w-20 sm:w-24 rounded-full blur-[3px] transition-all duration-300 -mt-1"
                                style={{
                                  backgroundColor: isSelected
                                    ? 'rgba(0,0,0,0.18)'
                                    : 'rgba(0,0,0,0.75)',
                                  transform:
                                    isHovered && !isSelected ? 'scale(0.88)' : 'scale(1)',
                                }}
                              />

                              {/* Physical Shelf Plank / Ledge */}
                              <div
                                aria-hidden="true"
                                className="w-full h-2 rounded-full mt-1 border-t border-white/20 bg-gradient-to-b from-[#2B2E3B] to-[#14161D] shadow-[0_6px_12px_rgba(0,0,0,0.65)]"
                              />
                            </div>

                            {/* Role Editorial Label */}
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                <span
                                  className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em]"
                                  style={{
                                    borderColor: `${theme.accentHex}55`,
                                    backgroundColor: `${theme.accentHex}1A`,
                                    color: theme.badgeText,
                                  }}
                                >
                                  {theme.icon}
                                  {tab.number}
                                </span>
                                {isSelected ? (
                                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-widest text-white/90">
                                    <span
                                      className="h-1.5 w-1.5 rounded-full animate-pulse"
                                      style={{ backgroundColor: theme.accentHex }}
                                    />
                                    Active Role
                                  </span>
                                ) : (
                                  <span className="text-[11px] font-light uppercase tracking-widest text-[#D7E2EA]/40 group-hover:text-[#D7E2EA]/75 transition-colors">
                                    Try On &rarr;
                                  </span>
                                )}
                              </div>

                              <h3 className="text-lg sm:text-2xl font-bold uppercase tracking-tight text-white leading-tight">
                                {tab.label}
                              </h3>
                              <p className="mt-1 text-xs sm:text-sm font-light text-[#D7E2EA]/70 leading-relaxed line-clamp-2">
                                {tab.shortDesc}
                              </p>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </LayoutGroup>
        </MotionConfig>

        {/* Case Study Reveal Area */}
        <div className="mt-10 sm:mt-14">
          <AnimatePresence mode="wait">
            {selectedHat === null && (
              <motion.div
                key="wardrobe-empty"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="rounded-[32px] border border-dashed border-[#D7E2EA]/15 bg-white/[0.015] px-6 py-8 sm:py-10 text-center"
              >
                <p className="text-sm sm:text-base font-light text-[#D7E2EA]/65">
                  Pick any cap from the shelves above to see Anubhi wear it and unlock that role&apos;s full case study.
                </p>
              </motion.div>
            )}

            {activeCaseStudy && (
              <motion.div
                key={activeCaseStudy.id}
                initial={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 26 }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : {
                        opacity: 1,
                        y: 0,
                        transition: {
                          duration: 0.42,
                          delay: 0.14,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      }
                }
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        y: -14,
                        transition: { duration: 0.2, ease: 'easeIn' },
                      }
                }
              >
                <CaseStudyBlock data={activeCaseStudy} hidePortrait />
              </motion.div>
            )}

            {selectedHat === 'paid-campaigns' && (
              <motion.div
                key="case-paid-campaigns"
                initial={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 26 }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : {
                        opacity: 1,
                        y: 0,
                        transition: {
                          duration: 0.42,
                          delay: 0.14,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      }
                }
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        y: -14,
                        transition: { duration: 0.2, ease: 'easeIn' },
                      }
                }
                id="case-paid-campaigns"
                className="rounded-[36px] border border-dashed border-[#D7E2EA]/25 bg-white/[0.02] p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
              >
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/35 bg-orange-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-orange-300 mb-3">
                    <TrendingUp className="w-3.5 h-3.5" />
                    CASE 03 • Paid Campaigns Hat
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
                    Paid Acquisition &amp; Meta Scaling Case Study
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm sm:text-base font-light text-[#D7E2EA]/70">
                    Modular case study slot ready for Paid Campaigns creative testing, ROAS breakdowns, and Meta Business Suite funnel visuals.
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-[#D7E2EA]/20 bg-white/5 px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-[#BBCCD7]">
                  Case 3 Ready
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
