'use client';

import { useState } from 'react';
import { Price, type PriceProps } from '@/components/ui/Price';

export function RevealPrice(props: PriceProps) {
  const [open, setOpen] = useState(false);

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center rounded-full border border-orange/40 bg-orange/10 px-4 py-2 text-sm font-medium text-orange transition-colors hover:bg-orange hover:text-navy"
      >
        Reveal price
      </button>
    );
  }

  return <Price {...props} />;
}
