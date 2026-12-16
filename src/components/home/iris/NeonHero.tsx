/** Neon field for page openings — light only; photos sit in the hero layout, fully visible. */
export function NeonHero({ tone = 'services' }: { tone?: 'services' | 'plans' | 'about' | 'default' }) {
  return (
    <div className={`neon-hero neon-hero--${tone}`} aria-hidden="true">
      <div className="neon-hero__void" />
      <div className="neon-hero__wash" />
      <div className="neon-hero__beam neon-hero__beam-a" />
      <div className="neon-hero__beam neon-hero__beam-b" />
      <div className="neon-hero__ribbon neon-hero__ribbon-a" />
      <div className="neon-hero__ribbon neon-hero__ribbon-b" />
      <div className="neon-hero__core" />
      <div className="neon-hero__floor" />
    </div>
  );
}
