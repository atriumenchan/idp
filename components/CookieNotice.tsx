"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

const KEY = "idb-cookie-ok";
const subscribe = (cb: () => void) => {
  window.addEventListener("idb:cookie", cb);
  return () => window.removeEventListener("idb:cookie", cb);
};

export default function CookieNotice() {
  const seen = useSyncExternalStore(subscribe, () => window.localStorage.getItem(KEY) === "1", () => true);
  if (seen) return null;
  return (
    <div className="cookie" role="region" aria-label="Storage notice">
      <p>
        This site stores a currency choice in this browser and, if you sign in as an operator, an essential session cookie. Read the <Link href="/privacy">privacy page</Link>.
      </p>
      <button
        type="button"
        className="btn btn--quiet"
        onClick={() => {
          window.localStorage.setItem(KEY, "1");
          window.dispatchEvent(new Event("idb:cookie"));
        }}
      >
        OK
      </button>
    </div>
  );
}
