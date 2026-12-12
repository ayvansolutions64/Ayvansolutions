import { motion } from 'framer-motion';
import { itemReveal, sectionReveal, softViewport } from '../lib/motion';

export default function Quote() {
  return (
    <section id="manifesto" className="relative py-28 md:py-40 scroll-mt-20 border-t border-white/10">
      <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
        <motion.div
          variants={itemReveal}
          initial="hidden"
          whileInView="show"
          viewport={softViewport}
          className="mb-10"
        >
          <span className="text-xs tracking-[0.35em] uppercase text-gray-400 font-sans">
            08 — Manifesto
          </span>
        </motion.div>

        <motion.h2
          variants={sectionReveal}
          initial="hidden"
          whileInView="show"
          viewport={softViewport}
          className="font-serif text-[clamp(3rem,8.5vw,7.5rem)] font-light text-white leading-[0.95] tracking-tight mb-4"
        >
          Own Your Time.
        </motion.h2>

        <motion.p
          variants={itemReveal}
          initial="hidden"
          whileInView="show"
          viewport={softViewport}
          className="font-serif text-[clamp(1.4rem,3.8vw,3.25rem)] font-light text-gray-400 leading-tight italic"
        >
          Let Automation Handle the Rest.
        </motion.p>

        <motion.div
          variants={itemReveal}
          initial="hidden"
          whileInView="show"
          viewport={softViewport}
          className="mt-14 flex justify-center"
          aria-hidden="true"
        >
          <div className="w-px h-14 bg-white/25" />
        </motion.div>
      </div>
    </section>
  );
}
