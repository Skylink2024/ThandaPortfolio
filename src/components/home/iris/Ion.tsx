/**
 * Soft purple neon for the opening — haze + glowing arc only.
 * No crystal mesh, flash, dust, or shader lines.
 */
export function Ion() {
  return (
    <div className="ion ion-calm" aria-hidden="true">
      <div className="ion-haze" />
      <div className="ion-neon" />
      <div className="ion-sky">
        <div className="ion-arc ion-bloom">
          <i />
        </div>
        <div className="ion-arc ion-glow">
          <i />
        </div>
      </div>
    </div>
  );
}
