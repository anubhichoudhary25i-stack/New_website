import React, { useState } from 'react';
import {
  AnimatePresence,
  LayoutGroup,
  MotionConfig,
  motion,
  useReducedMotion,
} from 'framer-motion';
import { RotateCcw, Sparkles, TrendingUp } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { CaseStudyBlock } from '../components/CaseStudyBlock';
import { WardrobeCap } from '../components/WardrobeCap';
import { CASE_STUDIES, HAT_TABS, type HatTab } from '../data/portfolioData';

interface HatEditorialMeta {
  shelfLabel: string;
  accentHex: string;
  spotlight: string;
  tintText: string;
  shelfTilt: number;
}

const HAT_META: Record<HatTab['id'], HatEditorialMeta> = {
  'social-media': {
    shelfLabel: 'HAT 01 — SOCIAL MEDIA',
    accentHex: '#B600A8',
    spotlight: 'rgba(182, 0, 168, 0.24)',
    tintText: '#F5D0FE',
    shelfTilt: -4,
  },
  whatsapp: {
    shelfLabel: 'HAT 02 — WHATSAPP',
    accentHex: '#25D366',
    spotlight: 'rgba(37, 211, 102, 0.22)',
    tintText: '#A7F3D0',
    shelfTilt: 3,
  },
  'paid-campaigns': {
    shelfLabel: 'HAT 03 — PAID CAMPAIGNS',
    accentHex: '#F97316',
    spotlight: 'rgba(249, 115, 22, 0.24)',
    tintText: '#FED7AA',
    shelfTilt: -3,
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

  const activeMeta = selectedHat ? HAT_META[selectedHat] : null;

  const stageSpring = prefersReducedMotion
    ? { duration: 0.01 }
    : {
        type: 'spring' as const,
        stiffness: 185,
        damping: 26,
        mass: 0.95,
      };

  const capFlightTransition = prefersReducedMotion
    ? { duration: 0.01 }
    : {
        layout: {
          type: 'spring' as const,
          stiffness: 195,
          damping: 24,
          mass: 0.9,
        },
      };

  const handleHatClick = (hatId: HatTab['id']) => {
    setSelectedHat((prev) => (prev === hatId ? null : hatId));
  };

  const handleReset = () => {
    setSelectedHat(null);
  };

  return (
    <section
      id="hats"
      className="relative z-10 bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-28 pb-24 sm:pb-32"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Editorial Heading */}
        <FadeIn delay={0} y={40}>
          <div className="text-center max-w-5xl mx-auto mb-10 sm:mb-14">
            <span className="inline-block rounded-full border border-[#D7E2EA]/25 bg-white/5 px-4 py-1.5 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-[#BBCCD7] mb-5">
              One Year • Multiple Roles
            </span>
            <h2
              className="hero-heading font-black uppercase leading-[0.95] tracking-tight"
              style={{ fontSize: 'clamp(2.2rem, 6.2vw, 84px)' }}
            >
              In this one year, I have worn so many hats&hellip;
            </h2>
          </div>
        </FadeIn>

        <MotionConfig reducedMotion="user">
          <LayoutGroup id="editorial-hat-wardrobe">
            {/* TOP: Single Horizontal Editorial Display Shelf */}
            <div className="relative max-w-4xl mx-auto mb-10 sm:mb-14">
              <div
                role="radiogroup"
                aria-label="Select a marketing hat"
                className="relative grid grid-cols-3 gap-2 sm:gap-8 md:gap-12 items-end px-1 sm:px-6 pt-4"
              >
                {HAT_TABS.map((tab) => {
                  const meta = HAT_META[tab.id];
                  const isSelected = selectedHat === tab.id;
                  const isHovered = hoveredHat === tab.id;

                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      aria-label={`${tab.label}${isSelected ? ' (currently worn, click to return to shelf)' : ''}`}
                      onClick={() => handleHatClick(tab.id)}
                      onMouseEnter={() => setHoveredHat(tab.id)}
                      onMouseLeave={() => setHoveredHat(null)}
                      onFocus={() => setHoveredHat(tab.id)}
                      onBlur={() => setHoveredHat(null)}
                      className="group relative flex flex-col items-center focus:outline-none cursor-pointer pb-2"
                    >
                      {/* Overhead Soft Studio Spotlight */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-6 inset-x-0 h-32 rounded-full transition-opacity duration-300 blur-xl"
                        style={{
                          opacity: isHovered || isSelected ? 0.9 : 0.25,
                          background: `radial-gradient(circle at 50% 60%, ${meta.spotlight} 0%, transparent 72%)`,
                        }}
                      />

                      {/* Cap Slot (matches aspect-[3/2] of portrait head mount) */}
                      <div className="relative z-10 w-[86px] sm:w-[132px] md:w-[152px] aspect-[3/2] flex items-center justify-center">
                        {isSelected ? (
                          <div className="w-full h-full flex flex-col items-center justify-end pb-2 text-center">
                            <span
                              className="inline-flex items-center gap-1.5 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.18em]"
                              style={{ color: meta.tintText }}
                            >
                              <span
                                className="h-1.5 w-1.5 rounded-full animate-pulse"
                                style={{ backgroundColor: meta.accentHex }}
                              />
                              On Anubhi
                            </span>
                            <span className="hidden sm:block text-[10px] font-light text-[#D7E2EA]/40 mt-0.5">
                              Click to return
                            </span>
                          </div>
                        ) : (
                          <motion.div
                            key={`shelf-cap-${tab.id}`}
                            layoutId={`wardrobe-cap-${tab.id}`}
                            transition={capFlightTransition}
                            className="w-full h-full will-change-transform"
                          >
                            <motion.div
                              animate={
                                prefersReducedMotion
                                  ? undefined
                                  : {
                                      y: isHovered ? -8 : 0,
                                      rotate: isHovered
                                        ? meta.shelfTilt + 4
                                        : meta.shelfTilt,
                                      scale: isHovered ? 1.07 : 1,
                                    }
                              }
                              transition={{
                                type: 'spring',
                                stiffness: 280,
                                damping: 21,
                              }}
                              className="w-full h-full"
                            >
                              <WardrobeCap
                                variant={tab.id}
                                className="w-full h-full drop-shadow-[0_12px_16px_rgba(0,0,0,0.72)]"
                              />
                            </motion.div>
                          </motion.div>
                        )}
                      </div>

                      {/* Resting Shelf Shadow under each cap */}
                      <div
                        aria-hidden="true"
                        className="h-1.5 w-16 sm:w-28 rounded-full blur-[3px] transition-all duration-300 -mt-0.5"
                        style={{
                          backgroundColor: isSelected
                            ? 'rgba(0,0,0,0.16)'
                            : 'rgba(0,0,0,0.78)',
                          transform:
                            isHovered && !isSelected ? 'scale(0.84)' : 'scale(1)',
                        }}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Continuous Physical Editorial Shelf Plank */}
              <div
                aria-hidden="true"
                className="relative h-2.5 sm:h-3 w-full rounded-full border-t border-white/25 bg-gradient-to-b from-[#2E3240] via-[#1C1E27] to-[#111218] shadow-[0_14px_32px_rgba(0,0,0,0.85)]"
              />

              {/* Small Editorial Labels Directly Below the Shelf */}
              <div className="grid grid-cols-3 gap-2 sm:gap-8 md:gap-12 px-1 sm:px-6 pt-3">
                {HAT_TABS.map((tab) => {
                  const meta = HAT_META[tab.id];
                  const isSelected = selectedHat === tab.id;
                  const isHovered = hoveredHat === tab.id;
                  const isEmphasized = isSelected || isHovered;

                  return (
                    <button
                      key={`${tab.id}-label`}
                      type="button"
                      onClick={() => handleHatClick(tab.id)}
                      onMouseEnter={() => setHoveredHat(tab.id)}
                      onMouseLeave={() => setHoveredHat(null)}
                      className="flex flex-col items-center text-center cursor-pointer focus:outline-none"
                    >
                      <span
                        className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.2em] transition-all duration-250 leading-snug"
                        style={{
                          color: isEmphasized
                            ? '#FFFFFF'
                            : 'rgba(215, 226, 234, 0.55)',
                          transform: isHovered ? 'translateY(-1px)' : 'none',
                        }}
                      >
                        {meta.shelfLabel}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-[2px] rounded-full transition-all duration-300"
                        style={{
                          width: isSelected ? '38px' : isHovered ? '24px' : '0px',
                          backgroundColor: meta.accentHex,
                          opacity: isEmphasized ? 1 : 0,
                        }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STAGE BELOW SHELF: Centred Portrait (Initial) -> Left Portrait + Right Case Study (Selected) */}
            <div
              className={`relative flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-10 xl:gap-12 ${
                selectedHat === null ? 'lg:justify-center' : 'lg:justify-between'
              }`}
            >
              {/* Persistent Portrait Column (animates smoothly between center and left) */}
              <motion.div
                layout="position"
                transition={stageSpring}
                className={`flex flex-col items-center shrink-0 ${
                  selectedHat !== null
                    ? 'w-full lg:w-[370px] xl:w-[430px] lg:sticky lg:top-8'
                    : 'w-full max-w-[330px] sm:max-w-[390px] lg:max-w-[430px]'
                }`}
              >
                {/* Portrait Canvas (consistent width prevents shrinking when shifting left; 5/6 gives clean top headroom for cap) */}
                <div className="relative w-full max-w-[330px] sm:max-w-[390px] lg:max-w-[430px] aspect-[5/6] rounded-[34px] border border-[#D7E2EA]/12 bg-gradient-to-b from-[#15161F]/90 via-[#101117]/95 to-[#0C0C0C] overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
                  {/* Ambient Editorial Halo Behind Anubhi */}
                  <motion.div
                    aria-hidden="true"
                    animate={{
                      background: activeMeta
                        ? `radial-gradient(circle at 50% 35%, ${activeMeta.spotlight} 0%, rgba(16,17,23,0) 68%)`
                        : 'radial-gradient(circle at 50% 38%, rgba(187, 204, 215, 0.14) 0%, rgba(16,17,23,0) 64%)',
                    }}
                    transition={{ duration: 0.45 }}
                    className="pointer-events-none absolute inset-0"
                  />

                  {/* Anubhi's Original Transparent Portrait */}
                  <img
                    src="/portrait.png"
                    alt="Anubhi illustrated portrait"
                    className="absolute bottom-0 left-0 w-full h-auto object-contain select-none pointer-events-none"
                    draggable={false}
                  />

                  {/* Soft Bottom Gradient Fade */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0C0C0C] via-[#0C0C0C]/65 to-transparent"
                  />

                  {/* Head Cap Mount Slot (exact natural alignment on Anubhi's forehead & crown) */}
                  <div
                    className="pointer-events-none absolute z-20 aspect-[3/2]"
                    style={{
                      top: '6.5%',
                      left: '18%',
                      width: '66%',
                    }}
                  >
                    {selectedHat && (
                      <motion.div
                        key={`worn-cap-${selectedHat}`}
                        layoutId={`wardrobe-cap-${selectedHat}`}
                        transition={capFlightTransition}
                        className="w-full h-full will-change-transform"
                      >
                        <motion.div
                          initial={
                            prefersReducedMotion
                              ? false
                              : { rotate: -7, scale: 0.95 }
                          }
                          animate={{ rotate: -2.5, scale: 1 }}
                          transition={
                            prefersReducedMotion
                              ? { duration: 0.01 }
                              : { type: 'spring', stiffness: 210, damping: 22 }
                          }
                          className="w-full h-full"
                        >
                          <WardrobeCap
                            variant={selectedHat}
                            isWorn
                            className="w-full h-full drop-shadow-[0_12px_20px_rgba(0,0,0,0.58)]"
                          />
                        </motion.div>
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* Below Portrait: Initial Instruction OR Selected Hat Indicator & Reset */}
                <div className="mt-5 w-full max-w-[430px] flex flex-col items-center text-center min-h-[56px]">
                  <AnimatePresence mode="wait">
                    {!activeTab || !activeMeta ? (
                      <motion.div
                        key="initial-instruction"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.24 }}
                        className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/20 bg-white/[0.04] px-5 py-2.5"
                      >
                        <Sparkles className="w-3.5 h-3.5 shrink-0 text-[#BBCCD7]" />
                        <span className="text-xs sm:text-sm font-normal tracking-wide text-[#D7E2EA]">
                          Choose a hat and discover what I do.
                        </span>
                      </motion.div>
                    ) : (
                      <motion.div
                        key={`selected-controls-${activeTab.id}`}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25 }}
                        className="flex flex-wrap items-center justify-center gap-2.5"
                      >
                        <div
                          className="inline-flex items-center gap-2 rounded-full border bg-[#121318]/90 px-4 py-2 text-xs sm:text-sm font-medium text-white"
                          style={{ borderColor: `${activeMeta.accentHex}66` }}
                        >
                          <span
                            className="h-2 w-2 rounded-full shrink-0"
                            style={{ backgroundColor: activeMeta.accentHex }}
                          />
                          <span>{activeTab.label}</span>
                        </div>

                        <button
                          type="button"
                          onClick={handleReset}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/20 bg-white/[0.04] hover:bg-white/[0.1] hover:border-[#D7E2EA]/40 px-4 py-2 text-xs font-medium uppercase tracking-wider text-[#D7E2EA] transition-colors cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Reset</span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>

              {/* RIGHT SIDE: Case Study Panel (only mounts when a hat is selected; mode="popLayout" lets portrait smoothly re-center on Reset) */}
              <AnimatePresence mode="popLayout">
                {selectedHat !== null && (
                  <motion.div
                    key="right-case-study-panel"
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, x: 40, scale: 0.98 }
                    }
                    animate={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : {
                            opacity: 1,
                            x: 0,
                            scale: 1,
                            transition: {
                              duration: 0.45,
                              delay: 0.12,
                              ease: [0.22, 1, 0.36, 1],
                            },
                          }
                    }
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : {
                            opacity: 0,
                            x: 32,
                            scale: 0.98,
                            transition: { duration: 0.24, ease: 'easeIn' },
                          }
                    }
                    className="w-full lg:flex-1 min-w-0"
                  >
                    <AnimatePresence mode="wait">
                      {activeCaseStudy && (
                        <motion.div
                          key={activeCaseStudy.id}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, x: 24, scale: 0.985 }
                          }
                          animate={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : {
                                  opacity: 1,
                                  x: 0,
                                  scale: 1,
                                  transition: {
                                    duration: 0.38,
                                    ease: [0.22, 1, 0.36, 1],
                                  },
                                }
                          }
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : {
                                  opacity: 0,
                                  x: -16,
                                  scale: 0.985,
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
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, x: 24, scale: 0.985 }
                          }
                          animate={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : {
                                  opacity: 1,
                                  x: 0,
                                  scale: 1,
                                  transition: {
                                    duration: 0.38,
                                    ease: [0.22, 1, 0.36, 1],
                                  },
                                }
                          }
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : {
                                  opacity: 0,
                                  x: -16,
                                  scale: 0.985,
                                  transition: { duration: 0.2, ease: 'easeIn' },
                                }
                          }
                          id="case-paid-campaigns"
                          className="rounded-[32px] sm:rounded-[40px] border border-dashed border-[#D7E2EA]/25 bg-white/[0.02] p-6 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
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
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </LayoutGroup>
        </MotionConfig>
      </div>
    </section>
  );
};
