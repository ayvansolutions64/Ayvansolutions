import { motion } from 'framer-motion';
import { Clock, ShieldCheck, MessageSquare, Layers, CheckCircle2 } from 'lucide-react';
import { cardReveal, groupReveal, itemReveal, sectionReveal, softViewport } from '../lib/motion';

const cards = [
  {
    icon: Clock,
    tag: '01 / Capacity',
    title: 'Reclaim Productive Hours',
    desc: 'Replace repetitive daily admin—manual status updates, sheet updates, and routine task creation—with automated runs.',
  },
  {
    icon: ShieldCheck,
    tag: '02 / Accuracy',
    title: 'Reduce Manual Errors',
    desc: 'Structured rules and automated transfers prevent missed fields, duplicate entries, and overlooked handoffs between staff.',
  },
  {
    icon: MessageSquare,
    tag: '03 / Responsiveness',
    title: 'Reply Without Delay',
    desc: 'Ensure every incoming WhatsApp or email enquiry receives prompt, accurate acknowledgement and routing.',
  },
  {
    icon: Layers,
    tag: '04 / Scalability',
    title: 'Grow Without Bottlenecks',
    desc: 'Handle more leads, orders, and client onboarding steps without forcing your core team to work late on admin.',
  },
  {
    icon: CheckCircle2,
    tag: '05 / Consistency',
    title: 'Reliable Execution',
    desc: 'Every checklist, notification, and follow-up sequence runs the exact same way every time—regardless of how busy the week gets.',
  },
];

export default function WhyAutomation() {
  return (
    <section id="why-automation" className="relative py-24 md:py-32 scroll-mt-20 border-t border-white/10">
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          variants={itemReveal}
          initial="hidden"
          whileInView="show"
          viewport={softViewport}
          className="mb-4"
        >
          <span className="text-xs tracking-[0.35em] uppercase text-gray-400 font-sans">
            03 — Why Automation
          </span>
        </motion.div>

        <motion.div
          variants={sectionReveal}
          initial="hidden"
          whileInView="show"
          viewport={softViewport}
          className="mb-14 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <h2 className="font-serif text-[clamp(2.5rem,6vw,4.75rem)] font-light text-white leading-[0.95]">
            Why It Matters
          </h2>
          <p className="font-sans text-sm text-gray-400 max-w-md leading-relaxed">
            Most operational delays do not come from a lack of effort—they come from disconnected tools and tasks that still depend on someone remembering to do them manually.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10"
          variants={groupReveal}
          initial="hidden"
          whileInView="show"
          viewport={softViewport}
        >
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.tag}
                className="group bg-black p-8 hover:bg-white/[0.025] transition-colors duration-300 flex flex-col justify-between"
                variants={cardReveal}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-2.5 border border-white/15 group-hover:border-white/30 transition-colors">
                      <Icon size={16} className="text-gray-300 group-hover:text-white transition-colors" strokeWidth={1.5} />
                    </div>
                    <span className="font-sans text-[11px] text-gray-400 tracking-[0.2em] uppercase">
                      {card.tag}
                    </span>
                  </div>

                  <h3 className="font-sans text-base font-medium text-white mb-3 tracking-wide">
                    {card.title}
                  </h3>
                  <p className="font-sans text-sm text-gray-400 leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                <div className="mt-8 h-px bg-white/10 group-hover:bg-white/25 transition-colors duration-300" />
              </motion.div>
            );
          })}

          <motion.div
            className="bg-black p-8 flex flex-col justify-center items-start md:items-center text-left md:text-center"
            variants={cardReveal}
          >
            <span className="text-[11px] tracking-[0.25em] uppercase text-gray-500 font-sans mb-3">
              Core Principle
            </span>
            <p className="font-serif text-[clamp(1.4rem,2.6vw,2rem)] text-white/90 font-light italic leading-relaxed">
              Let people handle judgment and relationships. Let systems handle the repetition.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
