'use client';

import type { ReactNode } from 'react';

interface FeatureChipProps {
  icon: ReactNode;
  text: string;
}

export default function FeatureChip({ icon, text }: FeatureChipProps) {
  return (
    <div className="group relative rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2 transition-colors hover:border-cyan-500/25 hover:bg-white/[0.05]">
      <div className="flex items-center gap-2">
        <span className="text-cyan-400/90">{icon}</span>
        <span className="text-xs font-medium text-neutral-400 transition-colors group-hover:text-neutral-200">
          {text}
        </span>
      </div>
    </div>
  );
}
