"use client";

import { useEffect } from "react";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="not-found" role="alert">
      <span className="wordmark__icon" aria-hidden="true">
        S
      </span>
      <p className="eyebrow">A little detour</p>
      <h1>We hit a<br />rough patch.</h1>
      <p>Something went wrong. Your place on the trail is still here.</p>
      <button className="button-link" type="button" onClick={reset}>
        Try again <span aria-hidden="true">↻</span>
      </button>
    </main>
  );
}
