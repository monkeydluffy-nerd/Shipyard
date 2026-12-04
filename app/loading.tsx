export default function Loading() {
  return (
    <main className="loading-state" role="status" aria-live="polite">
      <span className="loading-state__mark" aria-hidden="true">
        S
      </span>
      <p className="eyebrow">One moment</p>
      <h1>Finding your<br />way outside.</h1>
      <span className="loading-state__bar" aria-hidden="true" />
      <span className="sr-only">Loading ShipYard…</span>
    </main>
  );
}
