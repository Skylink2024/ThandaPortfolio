/**
 * Living neon field — soft aurora + ember breath so the site never feels flat.
 */
export function Backdrop() {
  return (
    <div className="bd bd-neon" aria-hidden="true">
      <div className="bd-void" />
      <div className="bd-neon-wash" />
      <div className="bd-neon-glow bd-neon-glow-a" />
      <div className="bd-neon-glow bd-neon-glow-b" />
      <div className="bd-life bd-life-a" />
      <div className="bd-life bd-life-b" />
      <div className="bd-life bd-life-c" />
      <div className="bd-grain" />
      <div className="bd-vignette" />
    </div>
  );
}
