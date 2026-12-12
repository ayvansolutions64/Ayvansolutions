import { motion } from 'framer-motion';
import { groupReveal, itemReveal, sectionReveal, softViewport } from '../lib/motion';

const visionItems = [
  {
    num: '01',
    title: 'Remove Repetitive Busywork',
    text: 'Eliminate manual copy-pasting, spreadsheet chasing, and repetitive handoffs that drain your team’s daily capacity.',
  },
  {
    num: '02',
    title: 'Connect Every Touchpoint',
    text: 'Keep WhatsApp conversations, email follow-ups, and lead records synchronized automatically so nothing slips through.',
  },
  {
    num: '03',
    title: 'Scale Without Adding Chaos',
    text: 'Handle growing enquiry and delivery volume with dependable systems rather than constantly expanding manual admin.',
  },
];

export default function Vision() {
  return (
    <section id="vision" className="relative py-24 md:py-32 scroll-mt-20 border-t border-white/10">
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <motion.div
          variants={itemReveal}
          initial="hidden"
          whileInView="show"
          viewport={softViewport}
          className="mb-12 md:mb-16"
        >
          <span className="text-xs tracking-[0.35em] uppercase text-gray-400 font-sans">
            02 — The Vision
          </span>
          <div className="h-px bg-white/15 mt-4 w-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">
          <div>
            <motion.h2
              className="font-serif text-[clamp(2.5rem,6.5vw,5.25rem)] leading-[0.95] font-light text-white mb-8"
              variants={sectionReveal}
              initial="hidden"
              whileInView="show"
              viewport={softViewport}
            >
              Built for Teams That Value Focus
            </motion.h2>

            <motion.p
              className="font-sans text-base text-gray-300 leading-relaxed mb-6 max-w-xl"
              variants={itemReveal}
              initial="hidden"
              whileInView="show"
              viewport={softViewport}
            >
              Founders, service businesses, and operations teams should spend their energy serving clients and making strategic decisions—not manually moving data between tools or chasing routine follow-ups.
            </motion.p>

            <motion.p
              className="font-sans text-sm text-gray-400 leading-relaxed max-w-xl"
              variants={itemReveal}
              initial="hidden"
              whileInView="show"
              viewport={softViewport}
            >
              Ayvan Solutions designs practical automation and AI-powered systems around the way your business already operates, turning disconnected daily tasks into quiet, reliable infrastructure.
            </motion.p>
          </div>

          <motion.div
            className="space-y-6"
            variants={groupReveal}
            initial="hidden"
            whileInView="show"
            viewport={softViewport}
          >
            {visionItems.map((item) => (
              <motion.div
                key={item.num}
                variants={itemReveal}
                className="flex gap-6 items-start border-l border-white/15 pl-6 py-3 hover:border-white/40 transition-colors duration-300"
              >
                <span className="font-serif text-gray-400 text-base shrink-0 pt-0.5">{item.num}</span>
                <div>
                  <h3 className="font-sans text-sm font-medium text-white mb-1.5 tracking-wide">
                    {item.title}
                  </h3>
                  <p className="font-sans text-sm text-gray-400 leading-relaxed">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="mt-16 md:mt-24 border border-white/10 p-8 sm:p-12 md:p-16"
          variants={sectionReveal}
          initial="hidden"
          whileInView="show"
          viewport={softViewport}
        >
          <p className="font-serif text-[clamp(1.5rem,3.6vw,2.75rem)] text-white/95 font-light leading-relaxed text-center italic">
            &ldquo;Time is the only asset you can never earn back.&rdquo;
          </p>
        </motion.div>
      </div>
    </section>
  );
}
