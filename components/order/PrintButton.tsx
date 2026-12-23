"use client";

export function PrintButton() {
  return (
    <button type="button" className="btn btn--quiet" onClick={() => window.print()}>
      Print confirmation
    </button>
  );
}
