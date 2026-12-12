import { motion } from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { appleEase, groupReveal, itemReveal } from '../lib/motion';

const nodes = [
  { x: 18, y: 26, label: 'Workflows', delay: 0 },
  { x: 50, y: 14, label: 'WhatsApp', delay: 0.08 },
  { x: 82, y: 26, label: 'Email', delay: 0.16 },
  { x: 18, y: 66, label: 'Lead Capture', delay: 0.24 },
  { x: 50, y: 48, label: 'AI Core', delay: 0.32, core: true },
  { x: 82, y: 66, label: 'CRM Sync', delay: 0.4 },
  { x: 34, y: 84, label: 'Follow-Ups', delay: 0.48 },
  { x: 66, y: 84, label: 'Operations', delay: 0.56 },
];

const connections = [
  [0, 4],
  [1, 4],
  [2, 4],
  [3, 4],
  [4, 5],
  [4, 6],
  [4, 7],
];

function WorkflowViz() {
  return (
    <div className="relative w-full h-full" aria-hidden="true">
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
        {connections.map(([a, b], i) => (
          <motion.line
            key={i}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="0.35"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.1, delay: 0.4 + i * 0.06, ease: appleEase }}
          />
        ))}
        {nodes.map((node, i) => (
          <motion.g
            key={i}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.3 + node.delay, ease: appleEase }}
          >
            <circle
              cx={node.x}
              cy={node.y}
              r={node.core ? 3.8 : 2.1}
              fill={node.core ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.22)'}
              stroke={node.core ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.25)'}
              strokeWidth="0.35"
            />
            {node.core && (
              <motion.circle
                cx={node.x}
                cy={node.y}
                r={6.2}
                fill="none"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="0.35"
                style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                animate={{ scale: [0.9, 1.25, 0.9], opacity: [0.9, 0.25, 0.9] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}
          </motion.g>
        ))}
      </svg>

      {nodes.map((node, i) => (
        <motion.div
          key={i}
          className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{ left: `${node.x}%`, top: `${node.y}%` }}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 + node.delay, ease: appleEase }}
        >
          <span
            className={`text-[10px] tracking-[0.16em] uppercase font-sans whitespace-nowrap block ${
              node.core ? 'text-white font-medium mt-8' : 'text-gray-400 mt-6'
            }`}
          >
            {node.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

export default function Hero() {
  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-between overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 pt-28 md:pt-32 pb-12 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div variants={groupReveal} initial="hidden" animate="show" className="flex flex-col gap-6 md:gap-7">
            <motion.div variants={itemReveal}>
              <span className="text-xs tracking-[0.3em] uppercase text-gray-400 font-sans border border-white/15 px-3.5 py-1.5 inline-block">
                Business Automation &amp; AI Systems
              </span>
            </motion.div>

            <h1 className="font-serif text-[clamp(3.2rem,8vw,6.75rem)] leading-[0.92] font-light text-white tracking-tight">
              {['Own', 'Your', 'Time.'].map((word, i) => (
                <motion.span
                  key={word}
                  className="block"
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.75, delay: 0.15 + i * 0.1, ease: appleEase }}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              variants={itemReveal}
              className="font-serif text-[clamp(1.2rem,2.2vw,1.65rem)] text-gray-300 font-light italic leading-snug max-w-md"
            >
              Let Automation Handle the Rest.
            </motion.p>

            <motion.p variants={itemReveal} className="font-sans text-sm md:text-base text-gray-400 leading-relaxed max-w-lg">
              Ayvan Solutions builds practical workflow automation, WhatsApp and email systems, lead management pipelines, and AI-powered tools—so growing businesses spend less time on repetitive admin and more time serving customers.
            </motion.p>

            <motion.div variants={itemReveal} className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                type="button"
                onClick={() => scrollTo('#contact')}
                className="group inline-flex items-center justify-center gap-3 bg-white text-black px-8 py-4 text-xs tracking-[0.2em] uppercase font-medium font-sans hover:bg-gray-200 transition-colors duration-300"
              >
                Start a Conversation
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('#services')}
                className="inline-flex items-center justify-center gap-3 border border-white/25 hover:border-white text-white/90 hover:text-white px-8 py-4 text-xs tracking-[0.2em] uppercase font-sans transition-colors duration-300"
              >
                Explore Services
              </button>
            </motion.div>
          </motion.div>

          <motion.div
            className="relative h-[280px] sm:h-[340px] lg:h-[500px] w-full"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: appleEase }}
          >
            <div className="absolute inset-0 border border-white/10 bg-white/[0.015]">
              <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
                <span className="text-[10px] tracking-[0.25em] uppercase text-gray-400 font-sans">
                  Connected Operations Architecture
                </span>
                <span className="text-[10px] tracking-[0.2em] uppercase text-gray-500 font-sans">
                  Always On
                </span>
              </div>
              <div className="relative h-[calc(100%-37px)] w-full">
                <WorkflowViz />
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="mt-12 md:mt-16 flex justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.7, ease: appleEase }}
        >
          <button
            type="button"
            onClick={() => scrollTo('#vision')}
            className="flex flex-col items-center gap-2 text-gray-500 hover:text-gray-300 transition-colors"
            aria-label="Scroll to Vision section"
          >
            <span className="text-[11px] tracking-[0.25em] uppercase font-sans">Scroll</span>
            <motion.div animate={{ y: [0, 4, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}>
              <ArrowDown size={14} />
            </motion.div>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
