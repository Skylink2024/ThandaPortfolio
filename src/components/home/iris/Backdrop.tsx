/**
 * Still purple-neon field — same colour language as the hero.
 * No stars, aurora motion, grain, or crystal effects.
 */
export function Backdrop() {
  return (
    <div className="bd bd-neon" aria-hidden="true">
      <div className="bd-void" />
      <div className="bd-neon-wash" />
      <div className="bd-neon-glow bd-neon-glow-a" />
      <div className="bd-neon-glow bd-neon-glow-b" />
      <div className="bd-vignette" />
    </div>
  );
}
