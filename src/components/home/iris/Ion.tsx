/** Glowing ion halo for the opening. Blue and violet on black. */
export function Ion({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <div className="ion-field" />
      <div className="ion-grid" />
      <div className="ion-bloom" />
      <div className="ion-ring" />
      <div className="ion-core" />
      <div className="ion-fade" />
    </div>
  );
}
