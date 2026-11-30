import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

export interface HeadingSegment {
  text: string;
  className?: string;
}

interface AnimatedHeadingProps {
  as?: 'h1' | 'h2';
  id?: string;
  segments: HeadingSegment[];
  className?: string;
  immediate?: boolean;
  delay?: number;
}

export const AnimatedHeading: React.FC<AnimatedHeadingProps> = ({
  as = 'h2',
  id,
  segments,
  className = '',
  immediate = false,
  delay = 0,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(headingRef, { once: true, amount: 0.05 });
  const [isVisible, setIsVisible] = useState(immediate);

  useEffect(() => {
    if (immediate || isInView) {
      setIsVisible(true);
      return;
    }

    const checkPosition = () => {
      const el = headingRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportHeight =
        window.innerHeight || document.documentElement.clientHeight;
      if (rect.top <= viewportHeight * 0.98 && rect.bottom >= 0) {
        setIsVisible(true);
      }
    };

    checkPosition();
    window.addEventListener('scroll', checkPosition, { passive: true });
    return () => window.removeEventListener('scroll', checkPosition);
  }, [immediate, isInView]);

  if (prefersReducedMotion) {
    const StaticTag = as;
    return (
      <StaticTag
        id={id}
        className={className}
        style={{ textWrap: 'balance' }}
      >
        {segments.map((seg, i) => (
          <React.Fragment key={i}>
            {i > 0 && ' '}
            {seg.className ? (
              <span className={seg.className}>{seg.text}</span>
            ) : (
              seg.text
            )}
          </React.Fragment>
        ))}
      </StaticTag>
    );
  }

  let runningIndex = 0;

  const renderedWords = segments.map((segment, segIdx) => {
    const words = segment.text.trim().split(/\s+/);
    return (
      <React.Fragment key={`seg-${segIdx}`}>
        {segIdx > 0 && ' '}
        {words.map((word, wordIdx) => {
          const currentIdx = runningIndex++;
          const wordDelay = delay + currentIdx * 0.045;
          return (
            <React.Fragment key={`w-${segIdx}-${wordIdx}`}>
              {wordIdx > 0 && ' '}
              <span className="inline-block overflow-hidden align-bottom py-[0.12em] -my-[0.12em] px-[0.08em] -mx-[0.08em]">
                <motion.span
                  className="inline-block"
                  initial={{ y: '100%', opacity: 0 }}
                  animate={
                    isVisible
                      ? { y: '0%', opacity: 1 }
                      : { y: '100%', opacity: 0 }
                  }
                  transition={{
                    duration: 0.65,
                    delay: isVisible ? wordDelay : 0,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {segment.className ? (
                    <span className={`inline-block ${segment.className}`}>
                      {word}
                    </span>
                  ) : (
                    word
                  )}
                </motion.span>
              </span>
            </React.Fragment>
          );
        })}
      </React.Fragment>
    );
  });

  const Tag = as;

  return (
    <Tag
      ref={headingRef}
      id={id}
      className={className}
      style={{ textWrap: 'balance' }}
    >
      {renderedWords}
    </Tag>
  );
};
