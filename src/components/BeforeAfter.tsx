import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { appleEase, itemReveal, sectionReveal, softViewport } from '../lib/motion';

const beforeItems = [
  'Enquiries scattered across email, WhatsApp, and spreadsheets',
  'Slow manual replies leading to cold or lost prospects',
  'Repeated data entry between forms, sheets, and CRMs',
  'Inconsistent follow-ups when the team gets busy',
  'Founders and managers pulled into routine coordination',
];

const afterItems = [
  'Every enquiry captured and organized in one clear pipeline',
  'Instant WhatsApp & email acknowledgements sent automatically',
  'Connected workflows syncing data cleanly across your tools',
  'Scheduled follow-ups and alerts that never forget a lead',
  'AI-assisted summaries and routing so teams act faster',
];

export default function BeforeAfter() {
  const [active, setActive] = useState<'before' | 'after'>('before');

  const items = active === 'before' ? beforeItems : afterItems;
  const isAfter = active === 'after';

  return (
    <section id="transformation" className="relative py-24 md:py-32 scroll-mt-20 border-t border-white/10">
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          variants={itemReveal}
          initial="hidden"
          whileInView="show"
          viewport={softViewport}
          className="mb-4"
        >
          <span className="text-xs tracking-[0.35em] uppercase text-gray-400 font-sans">
            04 — Transformation
          </span>
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 md:mb-16 gap-6">
          <motion.h2
            className="font-serif text-[clamp(2.5rem,6vw,4.75rem)] font-light text-white leading-[0.95]"
            variants={sectionReveal}
            initial="hidden"
            whileInView="show"
            viewport={softViewport}
          >
            Before vs After
          </motion.h2>
          <motion.p
            variants={itemReveal}
            initial="hidden"
            whileInView="show"
            viewport={softViewport}
            className="font-sans text-sm text-gray-400 max-w-md leading-relaxed"
          >
            Compare how day-to-day operations feel when tasks depend on manual chasing versus structured automation.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          <div>
            <div
              role="tablist"
              aria-label="Operational comparison"
              className="flex border border-white/15 mb-8 max-w-xs"
            >
              {(['before', 'after'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  id={`tab-${tab}`}
                  aria-selected={active === tab}
                  aria-controls={`panel-${tab}`}
                  onClick={() => setActive(tab)}
                  className={`flex-1 py-3 text-xs tracking-[0.2em] uppercase font-sans transition-colors duration-300 ${
                    active === tab
                      ? 'bg-white text-black font-medium'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div
              role="tabpanel"
              id={`panel-${active}`}
              aria-labelledby={`tab-${active}`}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: appleEase }}
                  className="space-y-3"
                >
                  {items.map((item) => (
                    <div
                      key={item}
                      className={`flex items-start gap-4 p-4 border transition-colors ${
                        isAfter
                          ? 'border-white/20 bg-white/[0.02]'
                          : 'border-white/10 bg-black'
                      }`}
                    >
                      <div className={`p-1 mt-0.5 shrink-0 ${isAfter ? 'bg-white text-black' : 'bg-white/10 text-gray-300'}`}>
                        {isAfter ? <Check size={12} /> : <X size={12} />}
                      </div>
                      <span className={`font-sans text-sm leading-relaxed ${isAfter ? 'text-white' : 'text-gray-300'}`}>
                        {item}
                      </span>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="relative min-h-[280px] lg:min-h-[388px] border border-white/10 p-6 sm:p-8 flex flex-col justify-between bg-white/[0.015]">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <span className="text-xs tracking-[0.25em] uppercase text-gray-400 font-sans">
                {isAfter ? 'Automated System State' : 'Manual Process State'}
              </span>
              <span
                className={`text-[11px] tracking-[0.2em] uppercase px-2.5 py-1 border font-sans ${
                  isAfter
                    ? 'border-white/40 text-white'
                    : 'border-white/15 text-gray-400'
                }`}
              >
                {isAfter ? 'Streamlined' : 'Friction'}
              </span>
            </div>

            <AnimatePresence mode="wait">
              {active === 'before' ? (
                <motion.div
                  key="before-viz"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: appleEase }}
                  className="space-y-5 my-auto"
                >
                  {['Enquiry Inbox', 'Manual Sheet Update', 'Delayed Follow-Up', 'Missed Handoff'].map((step, i) => (
                    <div key={step} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-white/25 shrink-0" />
                      <div
                        className="h-px bg-white/15"
                        style={{ width: `${30 + i * 14}%` }}
                      />
                      <span className="text-xs text-gray-400 font-sans tracking-wider uppercase">
                        {step}
                      </span>
                    </div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="after-viz"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: appleEase }}
                  className="space-y-5 my-auto"
                >
                  {[
                    '01. Trigger — Lead or event received',
                    '02. Qualify — AI & rules organize details',
                    '03. Respond — WhatsApp & email sent immediately',
                    '04. Sync — CRM & team tasks updated cleanly',
                  ].map((step) => (
                    <div key={step} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-white shrink-0" />
                      <div className="h-px bg-white/25 flex-1 max-w-[48px]" />
                      <span className="text-xs text-white font-sans tracking-wider">
                        {step}
                      </span>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="border-t border-white/10 pt-4 mt-6 flex items-center justify-between text-xs text-gray-400 font-sans">
              <span>{isAfter ? 'Consistent, trackable execution' : 'Depends on manual availability'}</span>
              <button
                type="button"
                onClick={() => setActive(isAfter ? 'before' : 'after')}
                className="uppercase tracking-[0.18em] text-white hover:underline"
              >
                Switch to {isAfter ? 'Before' : 'After'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
