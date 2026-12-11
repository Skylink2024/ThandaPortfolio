/** Three flat orange lines. Thin at the top right, thicker where they finish at the bottom left. */
function band(x0: number, y0: number, x1: number, y1: number, start: number, end: number) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const length = Math.hypot(dx, dy) || 1;
  const px = -dy / length;
  const py = dx / length;
  const points: Array<[number, number]> = [
    [x0 + px * start, y0 + py * start],
    [x1 + px * end, y1 + py * end],
    [x1 - px * end, y1 - py * end],
    [x0 - px * start, y0 - py * start],
  ];
  return points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
}

const LINES = [
  band(1040, -30, -40, 620, 3, 16),
  band(1080, 24, -70, 900, 4, 28),
  band(1120, 90, 20, 1080, 3, 20),
];

export function SkyBackdrop() {
  return (
    <div aria-hidden="true" className="home-field pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <svg className="orange-lines" viewBox="0 0 1000 1000" preserveAspectRatio="none">
        {LINES.map((points) => (
          <polygon key={points} points={points} fill="#ff7a1a" />
        ))}
      </svg>
    </div>
  );
}
