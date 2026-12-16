/** Neon field for page openings — optional tech photo under a dark/neon wash. */
export function NeonHero({
  tone = 'services',
  image,
}: {
  tone?: 'services' | 'plans' | 'about' | 'default';
  image?: string;
}) {
  return (
    <div className={`neon-hero neon-hero--${tone}${image ? ' neon-hero--photo' : ''}`} aria-hidden="true">
      <div className="neon-hero__void" />
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="neon-hero__photo" src={image} alt="" />
      ) : null}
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
