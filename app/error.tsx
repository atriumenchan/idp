"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="section">
      <div className="wrap narrow">
        <h1>Something went wrong</h1>
        <p className="lead">This page could not be shown. You can try again.</p>
        <button type="button" onClick={reset} className="btn btn--primary gap">
          Try again
        </button>
      </div>
    </section>
  );
}
