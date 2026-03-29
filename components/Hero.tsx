'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import FeatureChip from '@/components/FeatureChip';
import {
  ArrowRight,
  Sparkles,
  Shield,
  Phone,
  CheckCheck,
  Zap,
  Globe,
  MessageCircle,
  Users,
  Lock,
  Play,
} from 'lucide-react';

export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const spotlight = useMotionTemplate`
    radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(34, 211, 238, 0.04), transparent 40%)
  `;

  const messages = [
    { name: 'Sarah Chen', message: 'The new interface is clean and fast.', time: 'Just now', avatar: 'S' },
    { name: 'Marcus Zhang', message: 'Finally a tool that stays out of the way.', time: '2m ago', avatar: 'M' },
    { name: 'Kenny Williams', message: 'Best communication tool we have used.', time: '5m ago', avatar: 'K' },
    { name: 'Elena Rodriguez', message: 'Real-time sync has been solid.', time: '12m ago', avatar: 'E' },
  ];

  const stats = [
    { value: '42ms', label: 'Latency', icon: Zap },
    { value: '2,184', label: 'Members', icon: Users },
    { value: '99.9%', label: 'Uptime', icon: Globe },
  ];

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#050506]">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#0a1620_0%,transparent_45%)] opacity-80" />
        <motion.div className="absolute inset-0" style={{ background: spotlight }} />
        <div
          className="absolute inset-0 opacity-[0.35] bg-[linear-gradient(to_right,#1c1c22_1px,transparent_1px),linear-gradient(to_bottom,#1c1c22_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_40%,black,transparent)]"
          aria-hidden
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-12">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5"
            >
              <Sparkles className="h-3.5 w-3.5 text-cyan-400/90" />
              <span className="text-xs font-medium tracking-wide text-neutral-400">Version 2.1</span>
              <span className="h-1 w-1 rounded-full bg-cyan-400/80" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              A focused space
              <br />
              <span className="text-cyan-400">for professional flow.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-500"
            >
              Threads, groups, and updates in one calm interface—built for clarity, not noise.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="mt-10 flex flex-wrap gap-3"
            >
              <Link
                href="/chat"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#050506] transition hover:bg-neutral-200"
              >
                Open app
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.03] px-6 py-3 text-sm font-medium text-neutral-300 transition hover:border-white/[0.15] hover:bg-white/[0.05] hover:text-white"
              >
                <Play className="h-4 w-4" />
                Watch demo
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="mt-10 flex flex-wrap gap-2"
            >
              <FeatureChip icon={<Shield className="h-3.5 w-3.5" />} text="Secure" />
              <FeatureChip icon={<Phone className="h-3.5 w-3.5" />} text="Voice" />
              <FeatureChip icon={<CheckCheck className="h-3.5 w-3.5" />} text="Sync" />
              <FeatureChip icon={<Lock className="h-3.5 w-3.5" />} text="Private" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.25 }}
              className="mt-12 grid grid-cols-3 gap-3 border-t border-white/[0.06] pt-10"
            >
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="text-center">
                    <Icon className="mx-auto mb-2 h-4 w-4 text-cyan-500/80" />
                    <p className="text-xl font-semibold tabular-nums text-white">{stat.value}</p>
                    <p className="mt-0.5 text-xs text-neutral-500">{stat.label}</p>
                  </div>
                );
              })}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0a0c] shadow-[0_24px_80px_-24px_rgba(0,0,0,0.85)]">
              <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/15 ring-1 ring-cyan-500/20">
                    <MessageCircle className="h-5 w-5 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">Product Engineering</h3>
                    <div className="mt-0.5 flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/90" />
                      <p className="text-[10px] font-medium uppercase tracking-wider text-neutral-500">
                        Active
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-neutral-500">
                  <Users className="h-3.5 w-3.5" />
                  <span className="text-xs">24</span>
                </div>
              </div>

              <div className="max-h-[360px] space-y-3 overflow-y-auto p-5">
                {messages.map((msg, index) => (
                  <motion.div
                    key={msg.name}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index }}
                    className="flex gap-3"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-800 text-xs font-semibold text-cyan-300 ring-1 ring-white/[0.06]">
                      {msg.avatar}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-sm font-medium text-white">{msg.name}</span>
                        <span className="text-[10px] text-neutral-600">{msg.time}</span>
                      </div>
                      <p className="mt-0.5 text-sm leading-relaxed text-neutral-500">{msg.message}</p>
                    </div>
                  </motion.div>
                ))}
                <div className="flex gap-3 pt-1">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-800 ring-1 ring-white/[0.06]">
                    <span className="h-1 w-1 animate-pulse rounded-full bg-cyan-400" />
                  </div>
                  <div className="flex items-center gap-2 text-xs text-neutral-500">
                    <span>Someone is typing</span>
                    <span className="flex gap-0.5">
                      <span className="h-1 w-1 rounded-full bg-neutral-600" />
                      <span className="h-1 w-1 rounded-full bg-neutral-600" />
                      <span className="h-1 w-1 rounded-full bg-neutral-600" />
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/[0.06] bg-white/[0.02] px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="flex-1 rounded-lg border border-white/[0.06] bg-[#050506] px-3 py-2">
                    <span className="text-sm text-neutral-600">Message…</span>
                  </div>
                  <button
                    type="button"
                    aria-label="Send message"
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500 text-[#050506] transition hover:bg-cyan-400"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="absolute -bottom-4 -right-2 rounded-xl border border-white/[0.08] bg-[#0a0a0c] px-4 py-3 shadow-xl sm:-right-4"
            >
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0a0a0c] bg-neutral-700 text-[10px] text-neutral-300"
                    >
                      ·
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-xs font-medium text-white">14 online</p>
                  <p className="text-[10px] text-neutral-500">3 typing</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2">
        <span className="text-[10px] font-medium uppercase tracking-widest text-neutral-600">
          Scroll
        </span>
        <div className="h-10 w-px bg-gradient-to-b from-cyan-500/40 to-transparent" />
      </div>
    </section>
  );
}
