'use client';

import { useEffect, useRef, type CSSProperties, type PointerEvent, type ReactNode, type RefObject } from 'react';
import { cn } from '@/lib/cn';

type NeonProps = {
  as?: 'div' | 'button';
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  active?: boolean;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'as' | 'className' | 'style' | 'children'>;

/**
 * Neon panel — dark void + glowing violet edge.
 * Pointer moves a soft neon highlight; no frosted glass.
 */
export function Neon({ as: Tag = 'div', className, style, children, active, ...rest }: NeonProps) {
  const ref = useRef<HTMLElement>(null);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function move(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === 'touch') return;
    const el = ref.current;
    if (!el) return;
    const bounds = el.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty('--nx', `${x.toFixed(1)}%`);
      el.style.setProperty('--ny', `${y.toFixed(1)}%`);
    });
  }

  function leave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--nx', '50%');
    el.style.setProperty('--ny', '0%');
  }

  const shared = {
    className: cn('neon-panel', active && 'is-on', className),
    style,
    onPointerMove: move,
    onPointerLeave: leave,
    children,
  };

  if (Tag === 'button') {
    return <button ref={ref as RefObject<HTMLButtonElement>} type="button" {...rest} {...shared} />;
  }

  return <div ref={ref as RefObject<HTMLDivElement>} {...shared} />;
}
