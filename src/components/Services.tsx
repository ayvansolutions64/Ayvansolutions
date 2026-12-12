import { motion } from 'framer-motion';
import { ArrowRight, Workflow, MessageSquare, Target, Brain } from 'lucide-react';
import { cardReveal, groupReveal, itemReveal, sectionReveal, softViewport } from '../lib/motion';

interface ServicesProps {
  onEnquire: (serviceTitle: string) => void;
}

const services = [
  {
    num: '01',
    icon: Workflow,
    title: 'Workflow Automation',
    problem:
      'Teams lose hours every week copying details between forms, spreadsheets, project boards, and billing tools—causing delays and avoidable mistakes.',
    solution:
      'We connect the business tools you already use so recurring multi-step tasks happen automatically in the background.',
    howItWorks:
      'A trigger event (such as a new order, form submission, or payment) starts a reliable chain that updates your records, creates team tasks, and sends confirmations.',
    benefit:
      'Fewer manual handoffs, cleaner internal records, and more capacity for your team to focus on client delivery.',
  },
  {
    num: '02',
    icon: MessageSquare,
    title: 'WhatsApp & Email Automation',
    problem:
      'Customers message at all hours, while busy staff struggle to reply promptly, send reminders, or keep follow-ups consistent across WhatsApp and email.',
    solution:
      'We build structured WhatsApp and email communication flows that respond immediately, share key information, and keep clients updated automatically.',
    howItWorks:
      'When someone reaches out or books a call, the system sends a clear, tailored reply, schedules timely reminders, and notifies your team when human attention is needed.',
    benefit:
      'Faster response times, consistent customer communication, and fewer enquiries going cold after hours.',
  },
  {
    num: '03',
    icon: Target,
    title: 'Lead Management',
    problem:
      'Enquiries arrive from websites, ads, and direct messages without a single tracking system—making it easy to lose track of who needs a follow-up.',
    solution:
      'We set up a centralized lead capture and routing system that records every prospect, organizes their details, and keeps follow-up stages visible.',
    howItWorks:
      'Every new enquiry is automatically captured, tagged by service interest or urgency, assigned to the right person, and tracked through clear follow-up stages.',
    benefit:
      'Complete visibility over your sales pipeline, faster lead qualification, and zero forgotten opportunities.',
  },
  {
    num: '04',
    icon: Brain,
    title: 'AI-Powered Systems',
    problem:
      'Teams spend significant time reading long enquiries, sorting incoming requests, drafting routine replies, and summarizing notes across documents.',
    solution:
      'We integrate practical AI assistants into your daily workflows to organize unstructured information, draft responses, and support faster decision-making.',
    howItWorks:
      'AI reviews incoming messages or documents using your business guidelines, summarizes key points, suggests or routes next actions, and keeps humans in control of final approvals.',
    benefit:
      'Faster preparation and triage without sacrificing accuracy, tone, or human oversight.',
  },
];

export default function Services({ onEnquire }: ServicesProps) {
  return (
    <section id="services" className="relative py-24 md:py-32 scroll-mt-20 border-t border-white/10">
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          variants={itemReveal}
          initial="hidden"
          whileInView="show"
          viewport={softViewport}
          className="mb-4"
        >
          <span className="text-xs tracking-[0.35em] uppercase text-gray-400 font-sans">
            05 — Core Services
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
            What We Build
          </motion.h2>
          <motion.p
            className="font-sans text-sm text-gray-400 max-w-md leading-relaxed"
            variants={itemReveal}
            initial="hidden"
            whileInView="show"
            viewport={softViewport}
          >
            Four focused capabilities designed in plain business terms—solving real operational bottlenecks without unnecessary complexity.
          </motion.p>
        </div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-white/10 border border-white/10"
          variants={groupReveal}
          initial="hidden"
          whileInView="show"
          viewport={softViewport}
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                className="group bg-black p-8 md:p-10 hover:bg-white/[0.02] transition-colors duration-300 flex flex-col justify-between gap-8"
                variants={cardReveal}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 border border-white/15 group-hover:border-white/35 transition-colors">
                        <Icon size={16} className="text-white" strokeWidth={1.5} />
                      </div>
                      <span className="font-serif text-base text-gray-400">{service.num}</span>
                    </div>
                    <span className="text-[11px] tracking-[0.2em] uppercase text-gray-500 font-sans">
                      Core Offering
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl font-light text-white mb-6">
                    {service.title}
                  </h3>

                  <div className="space-y-4">
                    <div className="border-l border-white/15 pl-4">
                      <span className="text-[11px] tracking-[0.2em] uppercase text-gray-400 font-sans block mb-1">
                        The Problem
                      </span>
                      <p className="font-sans text-sm text-gray-300 leading-relaxed">
                        {service.problem}
                      </p>
                    </div>

                    <div className="border-l border-white/15 pl-4">
                      <span className="text-[11px] tracking-[0.2em] uppercase text-gray-400 font-sans block mb-1">
                        The Solution
                      </span>
                      <p className="font-sans text-sm text-gray-300 leading-relaxed">
                        {service.solution}
                      </p>
                    </div>

                    <div className="border-l border-white/15 pl-4">
                      <span className="text-[11px] tracking-[0.2em] uppercase text-gray-400 font-sans block mb-1">
                        How It Works
                      </span>
                      <p className="font-sans text-sm text-gray-400 leading-relaxed">
                        {service.howItWorks}
                      </p>
                    </div>

                    <div className="border-l border-white/35 pl-4">
                      <span className="text-[11px] tracking-[0.2em] uppercase text-white font-sans block mb-1">
                        Business Benefit
                      </span>
                      <p className="font-sans text-sm text-white/90 leading-relaxed">
                        {service.benefit}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => onEnquire(service.title)}
                    className="group/btn inline-flex items-center gap-3 text-xs tracking-[0.2em] uppercase font-sans text-white border border-white/25 hover:border-white hover:bg-white hover:text-black px-5 py-3 transition-all duration-300"
                  >
                    Enquire About {service.title}
                    <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
