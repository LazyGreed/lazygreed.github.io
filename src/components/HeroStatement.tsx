import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { EditorialContainer } from './EditorialContainer';
import { HeroVisualization } from './HeroVisualization';

const LINE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroStatement() {
  const prefersReducedMotion = useReducedMotion();
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointerOffset({
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny)),
    });
  };

  const handlePointerLeave = () => {
    setPointerOffset({ x: 0, y: 0 });
  };

  const wordShiftX = prefersReducedMotion ? 0 : pointerOffset.x * 5;

  return (
    <section
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative border-b border-[#DCDDD5] pt-10 pb-14 md:pt-16 md:pb-20 lg:pt-20 lg:pb-24"
    >
      <EditorialContainer>
        {/* Top metadata row */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05, ease: LINE_EASE }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCDDD5] pb-4"
        >
          <p className="font-mono text-xs sm:text-xs tracking-[0.12em] text-[#656A67] uppercase">
            MACHINE LEARNING ENGINEER / AI RESEARCH / 2026
          </p>
          <nav aria-label="Homepage section index" className="hidden lg:flex flex-wrap items-center gap-4 font-mono text-xs text-[#656A67]">
            <a href="#selected-work" className="hover:text-[#485BFF] transition-colors">01 Work</a>
            <a href="#research-landscape" className="hover:text-[#485BFF] transition-colors">02 Landscape</a>
            <a href="#field-notes" className="hover:text-[#485BFF] transition-colors">03 Notes</a>
            <a href="#about-preview" className="hover:text-[#485BFF] transition-colors">04 About</a>
          </nav>
        </motion.div>

        {/* Monumental Statement + Negative Space Diagram */}
        <div className="mt-10 md:mt-14 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 lg:items-end gap-8">
          <div className="lg:col-span-8">
            <h1 className="font-sans font-bold tracking-[-0.045em] text-[#17191B] text-[clamp(2.5rem,8.4vw,8.1rem)] leading-[0.91] select-text">
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={prefersReducedMotion ? false : { y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.65, delay: 0.06, ease: LINE_EASE }}
                >
                  I build what
                </motion.span>
              </span>

              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={prefersReducedMotion ? false : { y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.65, delay: 0.16, ease: LINE_EASE }}
                >
                  I want to
                </motion.span>
              </span>

              <span className="block overflow-hidden pb-[0.12em]">
                <motion.span
                  className="inline-block font-serif italic font-normal text-[#485BFF] tracking-[-0.025em] pr-[0.06em]"
                  initial={prefersReducedMotion ? false : { y: '108%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.72, delay: 0.28, ease: LINE_EASE }}
                  style={{
                    transform: `translate3d(${wordShiftX}px, 0, 0)`,
                    transition: prefersReducedMotion ? undefined : 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  understand.
                </motion.span>
              </span>
            </h1>
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.38, ease: LINE_EASE }}
            className="lg:col-span-4 flex lg:justify-end"
          >
            <HeroVisualization pointerOffset={pointerOffset} />
          </motion.div>
        </div>

        {/* Supporting introduction and scroll cue */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.42, ease: LINE_EASE }}
          className="mt-10 md:mt-14 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end"
        >
          <p className="md:col-span-7 lg:col-span-6 article-prose text-base sm:text-lg md:text-[19px] leading-[1.65] text-[#17191B] max-w-[60ch]">
            I am a machine learning engineer building AI that reads Khmer documents, learns with fewer resources, and helps people create reliable software. I turn research questions into working systems and test what actually works.
          </p>

          <div className="md:col-span-5 lg:col-span-6 flex flex-wrap items-center gap-x-5 gap-y-3 md:justify-end">
            <a href="#field-notes" className="inline-flex min-h-[44px] items-center font-mono text-xs uppercase text-[#17191B] underline decoration-[#485BFF] underline-offset-4 hover:text-[#485BFF]">Research notes</a>
            <a
              href="#selected-work"
              className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-[#656A67] transition-colors hover:text-[#485BFF]"
            >
              <span>Selected Work</span>
              <ArrowDown
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </motion.div>
      </EditorialContainer>
    </section>
  );
}
