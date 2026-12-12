import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Plus } from 'lucide-react';
import { appleEase, cardReveal, groupReveal, itemReveal, sectionReveal, softViewport } from '../lib/motion';

interface PortfolioProps {
  onEnquire: (serviceTitle: string) => void;
}

const demonstrations = [
  {
    num: '01',
    title: 'Inbound Lead Capture & WhatsApp Qualification',
    category: 'Lead Management & WhatsApp Automation',
    status: 'Demonstration Project',
    serviceTopic: 'Lead Management',
    scenario:
      'Designed for service businesses receiving enquiries across website forms and social channels where delayed replies cause prospects to go elsewhere.',
    architecture:
      'Website submission triggers an instant CRM/sheet entry, sends a welcoming WhatsApp qualification message, collects basic project timing, and alerts the owner only when the lead is ready to speak.',
    capabilities: ['Form Capture', 'WhatsApp Auto-Reply', 'Lead Tagging', 'Owner Alerts'],
    outcomes: [
      'Immediate prospect acknowledgement 24/7',
      'Every enquiry logged cleanly without manual copy-paste',
      'Clear visibility on lead status before the first call',
    ],
  },
  {
    num: '02',
    title: 'Automated Client Onboarding & Task Handoff',
    category: 'Workflow Automation',
    status: 'Demonstration Project',
    serviceTopic: 'Workflow Automation',
    scenario:
      'Built to replace the manual checklist of creating folders, sending welcome emails, generating invoices, and assigning internal tasks whenever a new client signs on.',
    architecture:
      'Approving a proposal automatically generates the client workspace, dispatches an onboarding email with next steps, creates internal delivery tasks, and logs the project start date.',
    capabilities: ['Trigger Workflows', 'Welcome Emails', 'Task Creation', 'Workspace Setup'],
    outcomes: [
      'Consistent onboarding experience for every new client',
      'No forgotten setup steps between sales and delivery',
      'Faster transition from signed agreement to active work',
    ],
  },
  {
    num: '03',
    title: 'WhatsApp & Email Follow-Up Sequence Engine',
    category: 'WhatsApp & Email Automation',
    status: 'Demonstration Project',
    serviceTopic: 'WhatsApp & Email Automation',
    scenario:
      'Structured for businesses that send quotes or book consultations and need polite, timely follow-ups without manually checking calendars and spreadsheets every day.',
    architecture:
      'When a quote is sent or an appointment is scheduled, time-based reminders run across email and WhatsApp—automatically pausing the moment the customer replies or confirms.',
    capabilities: ['Scheduled Follow-Ups', 'Reply Detection', 'Appointment Reminders', 'Pipeline Sync'],
    outcomes: [
      'Fewer missed appointments and forgotten proposals',
      'Polite, predictable communication without manual chasing',
      'Automatic pause when a human conversation begins',
    ],
  },
  {
    num: '04',
    title: 'AI Enquiry Triage & Response Drafting Assistant',
    category: 'AI-Powered Systems',
    status: 'Demonstration Project',
    serviceTopic: 'AI-Powered Systems',
    scenario:
      'Created for teams handling high volumes of detailed email or chat messages who want faster categorization and structured draft replies while keeping final human review.',
    architecture:
      'Incoming enquiries are summarized into key bullet points, categorized by service type and urgency, matched against approved company FAQs, and queued as ready-to-review draft replies.',
    capabilities: ['Enquiry Summarization', 'Intent Routing', 'Draft Generation', 'Human Approval'],
    outcomes: [
      'Faster inbox triage and clearer internal handoffs',
      'Consistent, accurate draft replies grounded in your guidelines',
      'Human team retains full control before messages go out',
    ],
  },
];

export default function Portfolio({ onEnquire }: PortfolioProps) {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section id="portfolio" className="relative py-24 md:py-32 scroll-mt-20 border-t border-white/10">
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          variants={itemReveal}
          initial="hidden"
          whileInView="show"
          viewport={softViewport}
          className="mb-4"
        >
          <span className="text-xs tracking-[0.35em] uppercase text-gray-400 font-sans">
            06 — System Demonstrations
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
            Demonstration<br />Blueprints
          </motion.h2>
          <motion.p
            variants={itemReveal}
            initial="hidden"
            whileInView="show"
            viewport={softViewport}
            className="font-sans text-sm text-gray-400 max-w-md leading-relaxed"
          >
            These are clearly labelled demonstration builds illustrating how Ayvan Solutions structures real business workflows. Published client case studies will be added as client engagements are cleared for release.
          </motion.p>
        </div>

        <motion.div
          className="space-y-3"
          variants={groupReveal}
          initial="hidden"
          whileInView="show"
          viewport={softViewport}
        >
          {demonstrations.map((project, i) => {
            const isOpen = active === i;
            const panelId = `demo-panel-${project.num}`;
            return (
              <motion.div
                key={project.num}
                className="border border-white/10 hover:border-white/25 transition-colors duration-300 bg-black"
                variants={cardReveal}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full text-left p-6 sm:p-8 md:p-10"
                  onClick={() => setActive(isOpen ? null : i)}
                >
                  <div className="flex items-start sm:items-center justify-between gap-4">
                    <div className="flex items-start sm:items-center gap-4 sm:gap-6">
                      <span className="font-serif text-gray-400 text-base pt-1 sm:pt-0">{project.num}</span>
                      <div>
                        <div className="flex flex-wrap items-center gap-3 mb-2">
                          <span className="font-sans text-[11px] tracking-[0.2em] uppercase text-white border border-white/25 px-2.5 py-0.5">
                            {project.status}
                          </span>
                          <span className="font-sans text-xs tracking-[0.15em] uppercase text-gray-400">
                            {project.category}
                          </span>
                        </div>
                        <h3 className="font-serif text-2xl md:text-3xl text-white font-light">
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    <motion.div
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="p-2.5 border border-white/15 shrink-0"
                      aria-hidden="true"
                    >
                      <Plus size={14} className="text-white" />
                    </motion.div>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: appleEase }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 sm:px-8 md:px-10 pb-8 md:pb-10 border-t border-white/10">
                        <div className="pt-8 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
                          <div>
                            <span className="text-xs tracking-[0.2em] uppercase text-gray-400 font-sans block mb-3">
                              Business Scenario
                            </span>
                            <p className="font-sans text-sm text-gray-300 leading-relaxed">
                              {project.scenario}
                            </p>
                          </div>

                          <div>
                            <span className="text-xs tracking-[0.2em] uppercase text-gray-400 font-sans block mb-3">
                              How the System Works
                            </span>
                            <p className="font-sans text-sm text-gray-300 leading-relaxed">
                              {project.architecture}
                            </p>
                          </div>

                          <div className="flex flex-col justify-between gap-6">
                            <div>
                              <span className="text-xs tracking-[0.2em] uppercase text-gray-400 font-sans block mb-3">
                                Capabilities Demonstrated
                              </span>
                              <div className="flex flex-wrap gap-2 mb-6">
                                {project.capabilities.map((cap) => (
                                  <span
                                    key={cap}
                                    className="text-xs border border-white/15 px-2.5 py-1 text-gray-300 font-sans"
                                  >
                                    {cap}
                                  </span>
                                ))}
                              </div>

                              <span className="text-xs tracking-[0.2em] uppercase text-gray-400 font-sans block mb-3">
                                Operational Value
                              </span>
                              <ul className="space-y-2">
                                {project.outcomes.map((outcome) => (
                                  <li key={outcome} className="flex items-start gap-2.5 text-xs text-gray-300 font-sans leading-relaxed">
                                    <span className="w-1.5 h-1.5 bg-white/70 rounded-full shrink-0 mt-1.5" />
                                    {outcome}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <button
                                type="button"
                                onClick={() => onEnquire(project.serviceTopic)}
                                className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase font-sans text-white border border-white/25 hover:border-white hover:bg-white hover:text-black px-4 py-2.5 transition-colors duration-300"
                              >
                                Discuss a Similar System
                                <ArrowRight size={13} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
