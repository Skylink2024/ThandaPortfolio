'use client';

import { useEffect, useRef, type CSSProperties, type PointerEvent, type ReactNode, type RefObject } from 'react';
import { cn } from '@/lib/cn';

type GlassProps = {
  as?: 'div' | 'a';
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  /** Degrees of tilt at the edge. 0 keeps the moving highlight only. */
  tilt?: number;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'as' | 'className' | 'style' | 'children'>;

/**
 * A frosted panel. The highlight follows the pointer, and the panel tilts a little.
 * Touch leaves the tilt alone; the sheen drifts in CSS instead.
 */
export function Glass({ as: Tag = 'div', className, style, children, tilt = 0, ...rest }: GlassProps) {
  const ref = useRef<HTMLElement>(null);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function move(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === 'touch') return;
    const el = ref.current;
    if (!el) return;
    const bounds = el.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
      el.style.setProperty('--spec', '0.85');
      if (tilt) {
        el.dataset.active = 'true';
        el.style.setProperty('--rx', `${((0.5 - y) * tilt).toFixed(2)}deg`);
        el.style.setProperty('--ry', `${((x - 0.5) * tilt).toFixed(2)}deg`);
      }
    });
  }

  function leave() {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(frame.current);
    el.dataset.active = 'false';
    el.style.setProperty('--spec', '0.55');
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  }

  const shared = {
    className: cn('glass', tilt > 0 && 'glass-tilt', className),
    style,
    onPointerMove: move,
    onPointerLeave: leave,
    children,
  };

  if (Tag === 'a') {
    return <a ref={ref as RefObject<HTMLAnchorElement>} {...rest} {...shared} />;
  }

  return <div ref={ref as RefObject<HTMLDivElement>} {...shared} />;
}
