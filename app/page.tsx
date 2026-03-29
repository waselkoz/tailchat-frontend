'use client';

import Hero from '@/components/Hero';
import Features from '@/components/Features';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050506]">
      <Hero />
      <Features />
    </main>
  );
}