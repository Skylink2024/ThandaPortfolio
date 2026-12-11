/** Black field with three flat orange lines on the right. The glass catches them. */
export function SkyBackdrop() {
  return (
    <div aria-hidden="true" className="home-field pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="orange-lines">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}
