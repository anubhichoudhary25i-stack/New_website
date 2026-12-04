import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Linkedin, Quote, Star } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { ContactButton } from '../components/ContactButton';
import { TESTIMONIALS } from '../data/portfolioData';

interface TestimonialsSectionProps {
  onContactClick: () => void;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  onContactClick,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: { offset: { x: number }; velocity: { x: number } }
  ) => {
    if (info.offset.x < -50 || info.velocity.x < -300) {
      handleNext();
    } else if (info.offset.x > 50 || info.velocity.x > 300) {
      handlePrev();
    }
  };

  return (
    <section
      id="testimonials"
      className="relative bg-white text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-20 sm:pb-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading + Carousel Controls */}
        <FadeIn delay={0} y={35}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div>
              <span className="inline-block rounded-full border border-[#0C0C0C]/15 bg-[#0C0C0C]/5 px-4 py-1.5 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-[#0C0C0C]/70 mb-4">
                Recommendations
              </span>
              <h2
                className="font-black uppercase leading-[0.95] tracking-tight text-[#0C0C0C]"
                style={{ fontSize: 'clamp(2.3rem, 7.5vw, 102px)' }}
              >
                Kind Words
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="h-12 w-12 rounded-full border border-[#0C0C0C]/20 flex items-center justify-center text-[#0C0C0C] hover:bg-[#0C0C0C] hover:text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="h-12 w-12 rounded-full border border-[#0C0C0C]/20 flex items-center justify-center text-[#0C0C0C] hover:bg-[#0C0C0C] hover:text-white transition-colors cursor-pointer"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </FadeIn>

        {/* Horizontal Draggable Card Carousel with Focus Scaling */}
        <div ref={trackRef} className="relative overflow-hidden py-4 cursor-grab active:cursor-grabbing">
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={handleDragEnd}
            animate={{ x: `calc(-${activeIndex * 100}% )` }}
            transition={{ type: 'spring', stiffness: 240, damping: 28 }}
            className="flex md:hidden"
          >
            {TESTIMONIALS.map((item) => (
              <div key={item.id} className="w-full shrink-0 pr-2">
                <div className="h-full rounded-[32px] border border-[#0C0C0C]/15 bg-[#F6F8FA] p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div className="flex items-center gap-1 text-amber-500">
                        {Array.from({ length: item.rating }).map((_, sIdx) => (
                          <Star key={sIdx} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0A66C2]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#0A66C2]">
                        <Linkedin className="w-3.5 h-3.5" />
                        {item.linkedinHighlight}
                      </span>
                    </div>
                    <Quote className="w-7 h-7 text-[#0C0C0C]/20 mb-3" />
                    <p className="text-base font-normal leading-relaxed text-[#0C0C0C]/85">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#0C0C0C]/10">
                    <h3 className="text-base font-bold uppercase tracking-wide text-[#0C0C0C]">
                      {item.name}
                    </h3>
                    <p className="text-xs sm:text-sm font-light text-[#0C0C0C]/65">
                      {item.role} • {item.company}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Desktop / Tablet Draggable Multi-Card View with Active Focus Scaling */}
          <motion.div
            drag="x"
            dragConstraints={{ left: -120, right: 120 }}
            dragElastic={0.14}
            onDragEnd={handleDragEnd}
            className="hidden md:grid md:grid-cols-3 gap-6 select-none"
          >
            {[0, 1, 2].map((offset) => {
              const itemIndex = (activeIndex + offset) % TESTIMONIALS.length;
              const item = TESTIMONIALS[itemIndex];
              const isFocus = offset === 0;

              return (
                <motion.div
                  key={`${item.id}-${offset}`}
                  layout
                  animate={{
                    scale: isFocus ? 1.02 : 0.96,
                    opacity: isFocus ? 1 : 0.72,
                  }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                  onClick={() => setActiveIndex(itemIndex)}
                  className={`rounded-[34px] p-7 lg:p-8 flex flex-col justify-between gap-6 border transition-shadow duration-300 cursor-pointer ${
                    isFocus
                      ? 'bg-[#0C0C0C] text-white border-[#0C0C0C] shadow-[0_24px_50px_rgba(12,12,12,0.18)]'
                      : 'bg-[#F6F8FA] text-[#0C0C0C] border-[#0C0C0C]/12 hover:opacity-95'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div className="flex items-center gap-1 text-amber-400">
                        {Array.from({ length: item.rating }).map((_, sIdx) => (
                          <Star key={sIdx} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                          isFocus
                            ? 'bg-white/10 text-[#BBCCD7]'
                            : 'bg-[#0A66C2]/10 text-[#0A66C2]'
                        }`}
                      >
                        <Linkedin className="w-3.5 h-3.5" />
                        {item.linkedinHighlight}
                      </span>
                    </div>

                    <Quote
                      className={`w-8 h-8 mb-3 ${
                        isFocus ? 'text-white/20' : 'text-[#0C0C0C]/15'
                      }`}
                    />
                    <p
                      className={`text-base lg:text-[17px] font-light leading-relaxed ${
                        isFocus ? 'text-[#D7E2EA]' : 'text-[#0C0C0C]/80'
                      }`}
                    >
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div
                    className={`pt-4 border-t ${
                      isFocus ? 'border-white/15' : 'border-[#0C0C0C]/10'
                    }`}
                  >
                    <h3 className="text-lg font-bold uppercase tracking-wide">
                      {item.name}
                    </h3>
                    <p
                      className={`text-sm font-light ${
                        isFocus ? 'text-[#D7E2EA]/70' : 'text-[#0C0C0C]/65'
                      }`}
                    >
                      {item.role} • {item.company}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Pagination Dots */}
        <div className="mt-8 flex items-center justify-center gap-2.5">
          {TESTIMONIALS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show recommendation from ${item.name}`}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === idx
                  ? 'w-8 bg-[#0C0C0C]'
                  : 'w-2.5 bg-[#0C0C0C]/20 hover:bg-[#0C0C0C]/45'
              }`}
            />
          ))}
        </div>

        {/* Closing CTA Band */}
        <FadeIn delay={0.1} y={25}>
          <div className="mt-16 sm:mt-20 rounded-[36px] bg-[#0C0C0C] text-white px-6 py-10 sm:px-12 sm:py-14 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#BBCCD7]/70">
                Open for Marketing &amp; Growth Roles
              </span>
              <h3 className="mt-2 text-2xl sm:text-4xl font-black uppercase tracking-tight">
                Ready to wear the next hat for your brand?
              </h3>
            </div>
            <ContactButton onClick={onContactClick} />
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
