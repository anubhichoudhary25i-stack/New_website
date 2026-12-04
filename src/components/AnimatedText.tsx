import React, { useRef } from 'react';
import { motion, MotionValue, useScroll, useTransform } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

interface CharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

const AnimatedChar: React.FC<CharProps> = ({ char, progress, range }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="opacity-0 pointer-events-none select-none" aria-hidden="true">
        {char}
      </span>
      <motion.span style={{ opacity }} className="absolute left-0 top-0">
        {char}
      </motion.span>
    </span>
  );
};

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  className = '',
  style,
}) => {
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: paragraphRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = text.split(' ');
  const totalChars = text.length;
  let globalCharIndex = 0;

  return (
    <p ref={paragraphRef} className={className} style={style}>
      {words.map((word, wordIdx) => {
        const wordStart = globalCharIndex;
        globalCharIndex += word.length;
        const hasSpace = wordIdx < words.length - 1;
        if (hasSpace) {
          globalCharIndex += 1;
        }

        return (
          <React.Fragment key={`${word}-${wordIdx}`}>
            <span className="inline-block whitespace-nowrap">
              {word.split('').map((char, charIdx) => {
                const index = wordStart + charIdx;
                const start = index / totalChars;
                const end = (index + 1) / totalChars;
                return (
                  <AnimatedChar
                    key={`${index}-${char}`}
                    char={char}
                    progress={scrollYProgress}
                    range={[start, end]}
                  />
                );
              })}
            </span>
            {hasSpace && ' '}
          </React.Fragment>
        );
      })}
    </p>
  );
};
