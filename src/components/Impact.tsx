import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { cardReveal, groupReveal, itemReveal, sectionReveal, softViewport } from '../lib/motion';

interface ImpactProps {
  onEnquire: (serviceTitle: string) => void;
}

const steps = [
  {
    num: '01',
    title: 'Process Discovery',
    desc: 'Share how your team currently handles enquiries, follow-ups, and daily admin. We pinpoint the manual steps slowing you down most.',
    outcome: 'Clear automation scope',
  },
  {
    num: '02',
    title: 'Practical System Design',
    desc: 'We map a clean workflow connecting your existing tools—WhatsApp, email, forms, spreadsheets, or CRM—in plain language.',
    outcome: 'Transparent blueprint',
  },
  {
    num: '03',
    title: 'Build & Real-World Testing',
    desc: 'We configure, connect, and test every trigger, message, and edge case so the automation behaves reliably before going live.',
    outcome: 'Verified reliability',
  },
  {
    num: '04',
    title: 'Launch & Team Handover',
    desc: 'Your system goes live with straightforward documentation and support so your team knows exactly how everything runs.',
    outcome: 'Lasting operational ease',
  },
];

export default function Impact({ onEnquire }: ImpactProps) {
  return (
    <section id="impact" className="relative py-24 md:py-32 scroll-mt-20 border-t border-white/10">
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          variants={itemReveal}
          initial="hidden"
          whileInView="show"
          viewport={softViewport}
          className="mb-4"
        >
          <span className="text-xs tracking-[0.35em] uppercase text-gray-400 font-sans">
            07 — How We Deliver Impact
          </span>
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 md:mb-20 gap-6">
          <motion.h2
            className="font-serif text-[clamp(2.5rem,6vw,4.75rem)] font-light text-white leading-[0.95]"
            variants={sectionReveal}
            initial="hidden"
            whileInView="show"
            viewport={softViewport}
          >
            How Getting<br />Started Works
          </motion.h2>
          <motion.p
            variants={itemReveal}
            initial="hidden"
            whileInView="show"
            viewport={softViewport}
            className="font-sans text-sm text-gray-400 max-w-md leading-relaxed"
          >
            From your first enquiry to a live system, we focus on practical, measurable operational clarity—never unnecessary complexity.
          </motion.p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10"
          variants={groupReveal}
          initial="hidden"
          whileInView="show"
          viewport={softViewport}
        >
          {steps.map((step) => (
            <motion.div
              key={step.num}
              className="bg-black p-8 flex flex-col justify-between gap-8 hover:bg-white/[0.02] transition-colors duration-300"
              variants={cardReveal}
            >
              <div>
                <span className="font-serif text-3xl text-white/90 font-light block mb-4">
                  {step.num}
                </span>
                <h3 className="font-sans text-base font-medium text-white mb-3 tracking-wide">
                  {step.title}
                </h3>
                <p className="font-sans text-sm text-gray-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
              <div className="pt-4 border-t border-white/10">
                <span className="text-[11px] tracking-[0.2em] uppercase text-gray-400 font-sans">
                  {step.outcome}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={itemReveal}
          initial="hidden"
          whileInView="show"
          viewport={softViewport}
          className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-white/10 p-6 sm:p-8"
        >
          <p className="font-sans text-sm text-gray-300">
            Not sure which process to automate first? Start with a short workflow conversation.
          </p>
          <button
            type="button"
            onClick={() => onEnquire('Full Operations Review')}
            className="inline-flex items-center justify-center gap-3 bg-white text-black px-6 py-3 text-xs tracking-[0.2em] uppercase font-medium font-sans hover:bg-gray-200 transition-colors shrink-0"
          >
            Book a Workflow Review
            <ArrowRight size={14} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
