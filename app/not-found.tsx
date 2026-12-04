import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <Link className="wordmark" href="/">
        <span className="wordmark__icon" aria-hidden="true">S</span>
        SHIPYARD
      </Link>
      <p className="eyebrow">Looks like a wrong turn</p>
      <h1>We can’t find<br />that trail.</h1>
      <p>The page you’re looking for may have moved on.</p>
      <Link className="button-link" href="/">
        Back to the collection <span aria-hidden="true">↗</span>
      </Link>
    </main>
  );
}
