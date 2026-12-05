import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, Sparkles, X } from 'lucide-react';
import type { CaseStudyData } from '../data/portfolioData';

const AnimatedCounter: React.FC<{
  target: number;
  suffix?: string;
  immediate?: boolean;
}> = ({ target, suffix = '', immediate = false }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const active = immediate || inView;
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setCount(target);
      return;
    }

    let startTime = 0;
    const duration = 1200;
    let rafId = 0;

    const tick = (ts: number) => {
      if (!startTime) startTime = ts;
      const progress = Math.min(1, (ts - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

interface CaseStudyBlockProps {
  data: CaseStudyData;
  hidePortrait?: boolean;
}

const CaseStudyPortrait: React.FC<{ data: CaseStudyData }> = ({ data }) => {
  const portraitWrapRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: portraitWrapRef,
    offset: ['start end', 'end start'],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const badgeRotate = useTransform(scrollYProgress, [0, 1], [-4, 4]);

  return (
    <div
      ref={portraitWrapRef}
      className="lg:col-span-5 relative flex justify-center"
    >
      <motion.div
        style={{ y: portraitY }}
        className="relative w-full max-w-[380px] aspect-[5/6] rounded-[32px] overflow-hidden border-2 border-[#D7E2EA]/20 bg-[#121216] shadow-2xl will-change-transform"
      >
        <img
          src={data.portraitSrc}
          alt={data.portraitAlt}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(circle at 80% 15%, ${data.accentHex}26 0%, transparent 55%)`,
          }}
        />
      </motion.div>

      {/* Playful Floating Hat Sticker Badge */}
      <motion.div
        style={{ rotate: badgeRotate, backgroundColor: data.accentHex }}
        initial={{ opacity: 0, scale: 0.85, y: 12 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        className="absolute -top-3 right-2 sm:right-6 z-10 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-xl border-2 border-white/90 will-change-transform"
      >
        <Sparkles className="w-4 h-4 shrink-0" />
        <span>{data.hatBadge}</span>
      </motion.div>
    </div>
  );
};

export const CaseStudyBlock: React.FC<CaseStudyBlockProps> = ({
  data,
  hidePortrait = false,
}) => {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % data.galleryImages.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + data.galleryImages.length) % data.galleryImages.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIdx, data.galleryImages.length]);

  const activeImage =
    lightboxIdx !== null ? data.galleryImages[lightboxIdx] : null;

  return (
    <article
      id={data.id}
      data-hat-id={data.hatId}
      className={
        hidePortrait
          ? 'scroll-mt-28 rounded-[32px] sm:rounded-[40px] border border-[#D7E2EA]/15 bg-white/[0.025] p-5 sm:p-7 xl:p-9'
          : 'scroll-mt-28 rounded-[36px] sm:rounded-[44px] border border-[#D7E2EA]/15 bg-white/[0.025] p-5 sm:p-8 md:p-10 lg:p-12'
      }
    >
      {/* Case Header */}
      <div
        className={
          hidePortrait
            ? 'flex flex-col gap-3 mb-7 sm:mb-8 pb-5 border-b border-[#D7E2EA]/10'
            : 'flex flex-wrap items-center justify-between gap-3 mb-8 sm:mb-10 pb-6 border-b border-[#D7E2EA]/10'
        }
      >
        <div>
          <span
            className="inline-block text-xs font-semibold uppercase tracking-[0.2em] mb-2"
            style={{ color: data.accentHex }}
          >
            {data.caseNumber}
          </span>
          <h3
            className={
              hidePortrait
                ? 'text-2xl sm:text-3xl xl:text-4xl font-black uppercase tracking-tight text-white'
                : 'text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white'
            }
          >
            {data.title}
          </h3>
        </div>
        <p
          className={
            hidePortrait
              ? 'max-w-2xl text-sm sm:text-base font-light text-[#D7E2EA]/75 leading-relaxed'
              : 'max-w-md text-sm sm:text-base font-light text-[#D7E2EA]/75 leading-relaxed'
          }
        >
          {data.subtitle}
        </p>
      </div>

      {/* Top Row: Optional Portrait Left + Highlights & Metrics Right (or Spacious Full-Width Grid) */}
      <div
        className={
          hidePortrait
            ? 'flex flex-col gap-5 sm:gap-6 mb-10 sm:mb-12'
            : 'grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-10 sm:mb-12'
        }
      >
        {!hidePortrait && <CaseStudyPortrait data={data} />}

        {/* Highlights & 3 Metric Cards */}
        <div
          className={
            hidePortrait
              ? 'flex flex-col gap-5 sm:gap-6'
              : 'lg:col-span-7 flex flex-col gap-4 sm:gap-5'
          }
        >
          {data.highlightBanner && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              {...(hidePortrait
                ? { animate: { opacity: 1, y: 0 } }
                : {
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true, amount: 0.3 },
                  })}
              transition={{ duration: 0.45, delay: hidePortrait ? 0.08 : 0 }}
              className="relative overflow-hidden rounded-3xl p-[2px]"
              style={{
                background:
                  'linear-gradient(123deg, #25D366 0%, #B600A8 50%, #BE4C00 100%)',
              }}
            >
              <div className="rounded-[22px] bg-[#0F1215] px-5 py-5 sm:px-7 sm:py-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 border border-emerald-400/35 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-emerald-300 mb-2.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  Flagship Execution
                </div>
                <p className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-tight text-white leading-tight">
                  {data.highlightBanner.prefix}
                  <span className="text-emerald-400">
                    <AnimatedCounter
                      target={data.highlightBanner.targetNumber}
                      suffix={data.highlightBanner.suffix}
                      immediate={hidePortrait}
                    />
                  </span>{' '}
                  {data.highlightBanner.headline}
                </p>
                <p className="mt-1.5 text-xs sm:text-sm font-light text-[#D7E2EA]/75">
                  {data.highlightBanner.subtext}
                </p>
              </div>
            </motion.div>
          )}

          <div
            className={
              hidePortrait
                ? 'grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4'
                : 'grid grid-cols-1 gap-3.5 sm:gap-4'
            }
          >
            {data.achievements.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: hidePortrait ? 16 : 0, x: hidePortrait ? 0 : 20 }}
                {...(hidePortrait
                  ? { animate: { opacity: 1, y: 0, x: 0 } }
                  : {
                      whileInView: { opacity: 1, y: 0, x: 0 },
                      viewport: { once: true, amount: 0.25 },
                    })}
                transition={{ duration: 0.45, delay: (hidePortrait ? 0.14 : 0) + idx * 0.08 }}
                className={
                  hidePortrait
                    ? 'group rounded-3xl border border-[#D7E2EA]/15 bg-[#121316]/90 p-4 sm:p-5 transition-colors duration-200 hover:border-[#D7E2EA]/40 flex flex-col justify-between'
                    : 'group rounded-3xl border border-[#D7E2EA]/15 bg-[#121316]/90 p-5 sm:p-6 transition-colors duration-200 hover:border-[#D7E2EA]/40 flex flex-col justify-between'
                }
              >
                <div
                  className={
                    hidePortrait
                      ? 'flex flex-col gap-3'
                      : 'flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-5'
                  }
                >
                  <span
                    className="text-3xl sm:text-4xl font-black leading-none shrink-0"
                    style={{ color: data.accentHex }}
                  >
                    {item.metric}
                  </span>
                  <div>
                    <h4 className="text-base sm:text-lg font-semibold uppercase tracking-wide text-white">
                      {item.label}
                    </h4>
                    <p className="mt-1.5 text-sm font-light text-[#D7E2EA]/70 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row: 8-Image Work Gallery (2-col mobile -> 4x2 bento desktop) */}
      <div>
        <div className="flex items-center justify-between mb-4 sm:mb-5">
          <span className="text-xs sm:text-sm font-medium uppercase tracking-widest text-[#D7E2EA]/65">
            Campaign Creatives &amp; Flows (08)
          </span>
          <span className="text-xs font-light text-[#D7E2EA]/50">
            Click any asset to inspect
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {data.galleryImages.map((img, idx) => (
            <motion.button
              key={img.src}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              {...(hidePortrait
                ? { animate: { opacity: 1, y: 0 } }
                : {
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true, amount: 0.15 },
                  })}
              transition={{ duration: 0.42, delay: (hidePortrait ? 0.24 : 0) + (idx % 4) * 0.05 }}
              onClick={() => setLightboxIdx(idx)}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-[#D7E2EA]/15 bg-[#111216] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              aria-label={`Preview ${img.title}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 will-change-transform"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-x-3 bottom-2.5 flex items-end justify-between gap-2 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 transition-all duration-300">
                <div className="min-w-0">
                  <span
                    className="block text-[10px] font-semibold uppercase tracking-widest"
                    style={{ color: data.accentHex }}
                  >
                    {img.tag}
                  </span>
                  <span className="block truncate text-xs sm:text-sm font-medium text-white">
                    {img.title}
                  </span>
                </div>
                <span className="shrink-0 rounded-full bg-white/15 p-1.5 text-white backdrop-blur-sm">
                  <Expand className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeImage && lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
            onClick={() => setLightboxIdx(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-4xl rounded-[28px] border border-[#D7E2EA]/25 bg-[#0C0C0C] p-4 sm:p-6 text-[#D7E2EA]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 mb-4">
                <div>
                  <span
                    className="text-xs font-semibold uppercase tracking-widest"
                    style={{ color: data.accentHex }}
                  >
                    {data.hatBadge} • {activeImage.tag} ({lightboxIdx + 1}/
                    {data.galleryImages.length})
                  </span>
                  <h4 className="text-lg sm:text-2xl font-bold uppercase text-white">
                    {activeImage.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Close lightbox"
                  className="rounded-full p-2 text-[#D7E2EA]/75 hover:bg-white/10 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative overflow-hidden rounded-2xl bg-black aspect-[4/3] max-h-[68vh] mx-auto">
                <img
                  src={activeImage.src}
                  alt={activeImage.alt}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="mt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + data.galleryImages.length) %
                        data.galleryImages.length
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/25 px-4 py-2 text-xs font-medium uppercase tracking-wider hover:bg-white/10 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx + 1) % data.galleryImages.length)
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/25 px-4 py-2 text-xs font-medium uppercase tracking-wider hover:bg-white/10 transition-colors"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
};
