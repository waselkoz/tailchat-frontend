'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Zap, Shield, Phone, Users, Globe, Lock, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Fast delivery',
    description: 'Low-latency messaging with a lean real-time stack.',
  },
  {
    icon: Shield,
    title: 'Security first',
    description: 'Encryption and sensible defaults for team data.',
  },
  {
    icon: Phone,
    title: 'Voice ready',
    description: 'Move from text to voice without leaving the thread.',
  },
  {
    icon: Users,
    title: 'Teams at scale',
    description: 'Roles and structure that grow with your org.',
  },
  {
    icon: Globe,
    title: 'Synced everywhere',
    description: 'Consistent state across the devices you use.',
  },
  {
    icon: Lock,
    title: 'Privacy minded',
    description: 'Controls designed for professional workflows.',
  },
];

export default function Features() {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#050506] py-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.4] bg-[linear-gradient(105deg,transparent_40%,rgba(34,211,238,0.03)_50%,transparent_60%)] bg-[length:120%_100%]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45 }}
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400/90" />
              <span className="text-xs font-medium text-neutral-400">Platform</span>
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Built for modern{' '}
              <span className="text-cyan-400">teams</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-neutral-500">
              Everything you need for clear communication—without the visual noise.
            </p>
          </motion.div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="group rounded-xl border border-white/[0.08] bg-white/[0.02] p-7 transition-colors hover:border-cyan-500/20 hover:bg-white/[0.03]"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-cyan-500/10 ring-1 ring-cyan-500/15">
                  <Icon className="h-5 w-5 text-cyan-400/90" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-white">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-neutral-500">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
