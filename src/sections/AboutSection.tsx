import React from 'react';
import { motion } from 'framer-motion';
import { FadeIn } from '../components/FadeIn';
import { ContactButton } from '../components/ContactButton';

interface AboutSectionProps {
  onContactClick: () => void;
}

const ABOUT_LINES = [
  'As a 360-Degree Marketer, I bridge creative storytelling,',
  'community engagement, and data-driven performance marketing.',
  'From viral Reels to 75+ automated WhatsApp funnels, I craft',
  'full-funnel brand experiences that convert attention into loyalty.',
];

const MARKETING_PILLARS = [
  {
    number: '01',
    title: 'Creative Storytelling',
    detail: 'Hook-driven Reels, carousels & brand narratives built to stop the scroll.',
  },
  {
    number: '02',
    title: 'Community Engagement',
    detail: 'Two-way organic conversations & WhatsApp flows that nurture real trust.',
  },
  {
    number: '03',
    title: 'Performance Marketing',
    detail: 'CRM attribution, Meta funnels & Power BI reporting focused on ROI.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const lineVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  },
};

export const AboutSection: React.FC<AboutSectionProps> = ({ onContactClick }) => {
  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col items-center justify-center bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-24 sm:py-28 overflow-hidden"
    >
      {/* Top-left: Moon icon */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] pointer-events-none select-none"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
          alt="3D Moon decorative asset"
          className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain"
        />
      </FadeIn>

      {/* Bottom-left: 3D object */}
      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] pointer-events-none select-none"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
          alt="3D abstract decorative object"
          className="w-[100px] sm:w-[140px] md:w-[180px] h-auto object-contain"
        />
      </FadeIn>

      {/* Top-right: Lego icon */}
      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] pointer-events-none select-none"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
          alt="3D Lego decorative asset"
          className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain"
        />
      </FadeIn>

      {/* Bottom-right: 3D group */}
      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] pointer-events-none select-none"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
          alt="3D geometric group decorative asset"
          className="w-[130px] sm:w-[170px] md:w-[220px] h-auto object-contain"
        />
      </FadeIn>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center gap-12 sm:gap-16">
        <div className="flex flex-col items-center gap-8 sm:gap-12">
          <FadeIn delay={0} y={40} className="text-center">
            <span className="inline-block rounded-full border border-[#D7E2EA]/25 bg-white/5 px-4 py-1.5 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-[#BBCCD7] mb-5">
              360-Degree Marketing
            </span>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(3rem, 11vw, 150px)' }}
            >
              About me
            </h2>
          </FadeIn>

          {/* Staggered text lines reveal on scroll */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[680px] space-y-1.5"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          >
            {ABOUT_LINES.map((line) => (
              <motion.p key={line} variants={lineVariants}>
                {line}
              </motion.p>
            ))}
          </motion.div>
        </div>

        {/* 3-Column 360-Degree Marketing Pillar Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 w-full"
        >
          {MARKETING_PILLARS.map((pillar) => (
            <motion.div
              key={pillar.number}
              variants={lineVariants}
              className="rounded-[28px] border border-[#D7E2EA]/15 bg-[#121317]/85 backdrop-blur-sm p-6 text-left transition-colors duration-200 hover:border-[#D7E2EA]/35"
            >
              <span className="block text-xs font-semibold uppercase tracking-widest text-[#BBCCD7]/60 mb-2">
                {pillar.number}
              </span>
              <h3 className="text-lg sm:text-xl font-semibold uppercase tracking-wide text-white mb-2">
                {pillar.title}
              </h3>
              <p className="text-sm font-light text-[#D7E2EA]/75 leading-relaxed">
                {pillar.detail}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <FadeIn delay={0.15} y={20}>
          <ContactButton onClick={onContactClick} />
        </FadeIn>
      </div>
    </section>
  );
};
