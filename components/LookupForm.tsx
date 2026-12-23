"use client";

import { useState } from "react";

export default function LookupForm() {
  const [status, setStatus] = useState("");
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setStatus("");
    setDownloadUrl(null);
    const form = new FormData(event.currentTarget);
    const res = await fetch("/api/orders/lookup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId: form.get("orderId"), email: form.get("email") }),
    });
    const data = (await res.json()) as { status?: string; downloadUrl?: string | null; error?: string };
    setBusy(false);
    if (!res.ok) {
      setError(data.error || "No order found");
      return;
    }
    setStatus((data.status || "").replaceAll("_", " "));
    setDownloadUrl(data.downloadUrl || null);
  }

  return (
    <form className="panel form" onSubmit={onSubmit}>
      <label className="field">
        <span>Order number</span>
        <input name="orderId" required autoComplete="off" />
      </label>
      <label className="field">
        <span>Email</span>
        <input name="email" type="email" required autoComplete="email" />
      </label>
      {error ? (
        <p role="alert" className="alert">
          {error}
        </p>
      ) : null}
      {status ? <p className="note">Status: {status}</p> : null}
      {downloadUrl ? (
        <a className="btn btn--primary" href={downloadUrl}>
          Download translation
        </a>
      ) : null}
      <button type="submit" className="btn btn--primary" disabled={busy}>
        {busy ? "Checking…" : "Check order"}
      </button>
    </form>
  );
}
