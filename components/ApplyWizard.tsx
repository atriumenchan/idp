"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { moneyFromUsdCents, setCurrency, useCurrency } from "@/components/currency";
import { PLANS } from "@/lib/content";
import { COUNTRIES, findCountry } from "@/lib/countries";
import { usdCentsFor, type DeliveryType, type ValidityYears } from "@/lib/pricing";
import { isCurrencyCode } from "@/lib/currencies";
import { detailsSchema, planSchema } from "@/lib/validators";

const STORAGE_KEY = "halden-order";
const STEPS = ["Eligibility", "Details", "Documents", "Package", "Review"];
const FILES = [
  ["licence_front", "Licence front"],
  ["licence_back", "Licence back"],
  ["portrait", "Portrait photo"],
] as const;
const MAX = 8 * 1024 * 1024;

type UploadType = (typeof FILES)[number][0];

type OrderView = {
  id: string;
  email: string;
  status: string;
  validityYears: number;
  deliveryType: DeliveryType;
  amountCents: number;
  currency: string;
  planSelected: boolean;
  destinationCountry: string | null;
  uploads: { type: string }[];
  applicant: {
    fullName: string;
    dob: string;
    licenceCountry: string;
    licenceNumber: string;
    licenceClass: string;
    issueDate: string;
    expiryDate: string;
  } | null;
  shipName: string | null;
  shipLine1: string | null;
  shipLine2: string | null;
  shipCity: string | null;
  shipRegion: string | null;
  shipPostal: string | null;
  shipCountry: string | null;
};

type Details = {
  email: string;
  fullName: string;
  dob: string;
  licenceCountry: string;
  destinationCountry: string;
  licenceNumber: string;
  licenceClass: string;
  issueDate: string;
  expiryDate: string;
};

type Ship = {
  shipName: string;
  shipLine1: string;
  shipLine2: string;
  shipCity: string;
  shipRegion: string;
  shipPostal: string;
  shipCountry: string;
};

const emptyDetails = (): Details => ({
  email: "",
  fullName: "",
  dob: "",
  licenceCountry: findCountry("United States")?.country ?? COUNTRIES[0].country,
  destinationCountry: findCountry("United Arab Emirates")?.country ?? COUNTRIES[0].country,
  licenceNumber: "",
  licenceClass: "",
  issueDate: "",
  expiryDate: "",
});

const emptyShip = (): Ship => ({
  shipName: "",
  shipLine1: "",
  shipLine2: "",
  shipCity: "",
  shipRegion: "",
  shipPostal: "",
  shipCountry: "",
});

function firstIssue(issues: { message: string }[]) {
  return issues[0]?.message || "Check the form and try again.";
}

export default function ApplyWizard() {
  const params = useSearchParams();
  const currency = useCurrency();
  const [step, setStep] = useState(0);
  const [valid, setValid] = useState<boolean | null>(null);
  const [details, setDetails] = useState<Details>(emptyDetails);
  const [ship, setShip] = useState<Ship>(emptyShip);
  const [files, setFiles] = useState<Record<string, string>>({});
  const [fileError, setFileError] = useState("");
  const [plan, setPlan] = useState(0);
  const [years, setYears] = useState<ValidityYears>(1);
  const [order, setOrder] = useState<OrderView | null>(null);
  const [token, setToken] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const delivery: DeliveryType = PLANS[plan].delivery;
  const print = delivery === "print_digital";
  const price = moneyFromUsdCents(usdCentsFor(delivery, years), currency);
  const countryName = (name: string) => findCountry(name)?.country ?? name;

  useEffect(() => {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw) as { id?: string; accessToken?: string };
      if (saved.id && saved.accessToken) void loadOrder(saved.id, saved.accessToken);
      return;
    }
    const licence = params.get("licenceCountry");
    const destination = params.get("destination");
    const requestedYears = Number(params.get("years"));
    const requestedDelivery = params.get("delivery");
    setDetails((current) => ({
      ...current,
      licenceCountry: licence && findCountry(licence) ? licence : current.licenceCountry,
      destinationCountry: destination && findCountry(destination) ? destination : current.destinationCountry,
    }));
    if (requestedYears === 1 || requestedYears === 2 || requestedYears === 3) setYears(requestedYears);
    if (requestedDelivery === "digital") setPlan(1);
    if (requestedDelivery === "print_digital") setPlan(0);
    // Prefill once from the link, unless a draft order is already in this tab.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function remember(id: string, accessToken: string) {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ id, accessToken }));
    setToken(accessToken);
  }

  function applyOrder(next: OrderView) {
    setOrder(next);
    if (next.applicant) {
      setDetails({
        email: next.email,
        fullName: next.applicant.fullName,
        dob: next.applicant.dob,
        licenceCountry: next.applicant.licenceCountry,
        destinationCountry: next.destinationCountry || next.applicant.licenceCountry,
        licenceNumber: next.applicant.licenceNumber,
        licenceClass: next.applicant.licenceClass,
        issueDate: next.applicant.issueDate,
        expiryDate: next.applicant.expiryDate,
      });
    }
    setShip({
      shipName: next.shipName || "",
      shipLine1: next.shipLine1 || "",
      shipLine2: next.shipLine2 || "",
      shipCity: next.shipCity || "",
      shipRegion: next.shipRegion || "",
      shipPostal: next.shipPostal || "",
      shipCountry: next.shipCountry || "",
    });
    if (next.planSelected) {
      setPlan(next.deliveryType === "digital" ? 1 : 0);
      if (next.validityYears === 1 || next.validityYears === 2 || next.validityYears === 3) setYears(next.validityYears);
    }
    setFiles((current) => {
      const nextFiles = { ...current };
      for (const upload of next.uploads) {
        if (!nextFiles[upload.type]) nextFiles[upload.type] = "Saved";
      }
      return nextFiles;
    });
  }

  async function loadOrder(id: string, accessToken: string) {
    const res = await fetch(`/api/orders/${id}?token=${encodeURIComponent(accessToken)}`);
    if (!res.ok) return;
    const data = (await res.json()) as { order: OrderView };
    setToken(accessToken);
    applyOrder(data.order);
    const savedCurrency = data.order.currency;
    if (data.order.planSelected && isCurrencyCode(savedCurrency)) setCurrency(savedCurrency);
    setValid(true);
  }

  function setDetail<K extends keyof Details>(key: K, value: Details[K]) {
    setDetails((current) => ({ ...current, [key]: value }));
  }

  function setShipField<K extends keyof Ship>(key: K, value: Ship[K]) {
    setShip((current) => ({ ...current, [key]: value }));
  }

  async function saveDetails(event: FormEvent) {
    event.preventDefault();
    const parsed = detailsSchema.safeParse(details);
    if (!parsed.success) {
      setError(firstIssue(parsed.error.issues));
      return;
    }
    setBusy(true);
    setError("");
    try {
      if (!token || !order) {
        const res = await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(parsed.data),
        });
        const data = (await res.json()) as { order?: OrderView; accessToken?: string; error?: string };
        if (!res.ok || !data.order || !data.accessToken) throw new Error(data.error || "Could not save");
        remember(data.order.id, data.accessToken);
        applyOrder(data.order);
      } else {
        const res = await fetch(`/api/orders/${order.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ accessToken: token, details: parsed.data }),
        });
        const data = (await res.json()) as { order?: OrderView; error?: string };
        if (!res.ok || !data.order) throw new Error(data.error || "Could not save");
        applyOrder(data.order);
      }
      setStep(2);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save");
    } finally {
      setBusy(false);
    }
  }

  async function uploadFile(type: UploadType, file: File | undefined) {
    if (!file) {
      setFiles((current) => ({ ...current, [type]: "" }));
      return;
    }
    if (!order || !token) {
      setFileError("Save the licence details before uploading files.");
      return;
    }
    const allowed = file.type === "image/jpeg" || file.type === "image/png" || file.type === "application/pdf";
    if (!allowed || file.size > MAX) {
      setFileError("Use a JPG, PNG, or PDF under 8MB.");
      return;
    }
    setBusy(true);
    setFileError("");
    try {
      const created = await fetch("/api/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: order.id,
          accessToken: token,
          type,
          contentType: file.type,
          size: file.size,
        }),
      });
      const target = (await created.json()) as { uploadUrl?: string; storageKey?: string; method?: string; error?: string };
      if (!created.ok || !target.uploadUrl || !target.storageKey) throw new Error(target.error || "Upload could not start");
      const put = await fetch(target.uploadUrl, {
        method: target.method || "PUT",
        headers: { "Content-Type": file.type },
        body: file,
      });
      if (!put.ok) throw new Error("The file was not stored");
      const saved = await fetch(`/api/orders/${order.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accessToken: token, upload: { type, storageKey: target.storageKey } }),
      });
      const data = (await saved.json()) as { order?: OrderView; error?: string };
      if (!saved.ok || !data.order) throw new Error(data.error || "The file was not attached");
      applyOrder(data.order);
      setFiles((current) => ({ ...current, [type]: file.name }));
    } catch (caught) {
      setFileError(caught instanceof Error ? caught.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  }

  async function savePlan(event: FormEvent) {
    event.preventDefault();
    if (!order || !token) return;
    const payload = {
      deliveryType: delivery,
      validityYears: years,
      currency,
      ...(print
        ? ship
        : { shipName: "", shipLine1: "", shipLine2: "", shipCity: "", shipRegion: "", shipPostal: "", shipCountry: "" }),
    };
    const parsed = planSchema.safeParse(payload);
    if (!parsed.success) {
      setError(firstIssue(parsed.error.issues));
      return;
    }
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/orders/${order.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accessToken: token, plan: parsed.data }),
      });
      const data = (await res.json()) as { order?: OrderView; error?: string };
      if (!res.ok || !data.order) throw new Error(data.error || "Could not save the plan");
      applyOrder(data.order);
      setStep(4);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save the plan");
    } finally {
      setBusy(false);
    }
  }

  async function pay() {
    if (!order || !token) return;
    setBusy(true);
    setError("");
    try {
      const payload = {
        deliveryType: delivery,
        validityYears: years,
        currency,
        ...(print
          ? ship
          : { shipName: "", shipLine1: "", shipLine2: "", shipCity: "", shipRegion: "", shipPostal: "", shipCountry: "" }),
      };
      const parsed = planSchema.safeParse(payload);
      if (!parsed.success) throw new Error(firstIssue(parsed.error.issues));
      const saved = await fetch(`/api/orders/${order.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accessToken: token, plan: parsed.data }),
      });
      const savedData = (await saved.json()) as { order?: OrderView; error?: string };
      if (!saved.ok || !savedData.order) throw new Error(savedData.error || "Could not save the plan");
      applyOrder(savedData.order);
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId: order.id, accessToken: token }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) throw new Error(data.error || "Checkout could not be started");
      window.location.href = data.url;
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Checkout failed");
      setBusy(false);
    }
  }

  const field = (key: keyof Details, label: string, type = "text") => (
    <label className="field">
      <span>{label}</span>
      <input type={type} required value={details[key]} onChange={(event) => setDetail(key, event.target.value)} />
    </label>
  );

  const shipField = (key: keyof Ship, label: string, required = true) => (
    <label className="field">
      <span>{label}</span>
      <input required={required} value={ship[key]} onChange={(event) => setShipField(key, event.target.value)} />
    </label>
  );

  const hasUploads = FILES.every(([type]) => files[type]);

  return (
    <div className="panel wizard">
      <ol className="wizard__steps">
        {STEPS.map((label, index) => (
          <li key={label} aria-current={index === step ? "step" : undefined} data-done={index < step}>
            {label}
          </li>
        ))}
      </ol>

      {step === 0 && (
        <div>
          <h2>Do you have a valid driving licence?</h2>
          <div className="choices">
            <button type="button" aria-pressed={valid === true} onClick={() => setValid(true)}>
              <strong>Yes</strong>The licence has not expired.
            </button>
            <button type="button" aria-pressed={valid === false} onClick={() => setValid(false)}>
              <strong>No</strong>It is expired, or I do not have one.
            </button>
          </div>
          {valid === false && (
            <p role="alert" className="alert">
              If the licence is already expired, we stop the application. We do not issue a new licence.
            </p>
          )}
          <div className="wizard__nav">
            <button type="button" className="btn btn--primary" disabled={!valid} onClick={() => setStep(1)}>
              Continue
            </button>
          </div>
        </div>
      )}

      {step === 1 && (
        <form onSubmit={saveDetails}>
          <h2>Details on the licence</h2>
          <p className="note">Use them exactly as they appear on the licence you already hold.</p>
          <div className="form form--two">
            {field("fullName", "Full name")}
            {field("email", "Email", "email")}
            {field("dob", "Date of birth", "date")}
            {field("licenceNumber", "Licence number")}
            {field("licenceClass", "Licence class")}
            {field("issueDate", "Issue date", "date")}
            {field("expiryDate", "Expiry date", "date")}
            <label className="field">
              <span>Licence issued in</span>
              <select value={details.licenceCountry} onChange={(event) => setDetail("licenceCountry", event.target.value)}>
                {COUNTRIES.map((country) => (
                  <option key={country.code} value={country.country}>
                    {country.country}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>Country you are visiting</span>
              <select value={details.destinationCountry} onChange={(event) => setDetail("destinationCountry", event.target.value)}>
                {COUNTRIES.map((country) => (
                  <option key={country.code} value={country.country}>
                    {country.country}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {error ? (
            <p role="alert" className="alert">
              {error}
            </p>
          ) : null}
          <div className="wizard__nav">
            <button type="button" className="btn btn--quiet" onClick={() => setStep(0)}>
              Back
            </button>
            <button type="submit" className="btn btn--primary" disabled={busy}>
              {busy ? "Saving…" : "Continue"}
            </button>
          </div>
        </form>
      )}

      {step === 2 && (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (!hasUploads) {
              setFileError("Add all three files to continue.");
              return;
            }
            setFileError("");
            setError("");
            setStep(3);
          }}
        >
          <h2>Front, back, and a portrait</h2>
          <p className="note">JPG, PNG, or PDF, up to 8MB each. Each file is stored as soon as you choose it.</p>
          <div className="uploads">
            {FILES.map(([type, label]) => (
              <label key={type} className="upload" data-has={files[type] ? "true" : "false"}>
                <span>{label}</span>
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
                  disabled={busy}
                  onChange={(event) => void uploadFile(type, event.target.files?.[0])}
                />
                <small>{files[type] || "Choose a file"}</small>
              </label>
            ))}
          </div>
          {fileError ? (
            <p role="alert" className="alert">
              {fileError}
            </p>
          ) : null}
          <div className="wizard__nav">
            <button type="button" className="btn btn--quiet" onClick={() => setStep(1)}>
              Back
            </button>
            <button type="submit" className="btn btn--primary" disabled={busy || !hasUploads}>
              Continue
            </button>
          </div>
        </form>
      )}

      {step === 3 && (
        <form onSubmit={savePlan}>
          <h2>File, or file and card</h2>
          <div className="choices">
            {PLANS.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={plan === index}
                onClick={() => {
                  setPlan(index);
                  if (item.delivery === "print_digital") {
                    setShip((current) => ({
                      ...current,
                      shipName: current.shipName || details.fullName,
                      shipCountry: current.shipCountry || details.destinationCountry,
                    }));
                  }
                }}
              >
                <strong>{item.name}</strong>
                {moneyFromUsdCents(usdCentsFor(item.delivery, years), currency)}
              </button>
            ))}
          </div>
          <div className="terms" role="group" aria-label="Access period">
            {([1, 2, 3] as const).map((option) => (
              <button key={option} type="button" aria-pressed={years === option} onClick={() => setYears(option)}>
                {option} {option === 1 ? "year" : "years"}
              </button>
            ))}
          </div>
          {print && (
            <div className="form form--two">
              {shipField("shipName", "Name on the delivery")}
              {shipField("shipLine1", "Address line 1")}
              {shipField("shipLine2", "Address line 2", false)}
              {shipField("shipCity", "City")}
              {shipField("shipRegion", "Region", false)}
              {shipField("shipPostal", "Postal code")}
              <label className="field">
                <span>Country</span>
                <select required value={ship.shipCountry} onChange={(event) => setShipField("shipCountry", event.target.value)}>
                  <option value="">Choose a country</option>
                  {COUNTRIES.map((country) => (
                    <option key={country.code} value={country.country}>
                      {country.country}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          )}
          {error ? (
            <p role="alert" className="alert">
              {error}
            </p>
          ) : null}
          <div className="wizard__nav">
            <button type="button" className="btn btn--quiet" onClick={() => setStep(2)}>
              Back
            </button>
            <button type="submit" className="btn btn--primary" disabled={busy}>
              {busy ? "Saving…" : "Continue"}
            </button>
          </div>
        </form>
      )}

      {step === 4 && (
        <div>
          <h2>Review, then payment</h2>
          <dl className="review">
            {[
              ["Name", details.fullName],
              ["Email", details.email],
              ["Licence number", details.licenceNumber],
              ["Class", details.licenceClass],
              ["Issued in", countryName(details.licenceCountry)],
              ["Visiting", countryName(details.destinationCountry)],
              ["Files", FILES.map(([type]) => files[type]).filter(Boolean).join(", ")],
              ["Package", `${PLANS[plan].name}, ${years} ${years === 1 ? "year" : "years"}`],
              ...(print ? [["Ship to", [ship.shipName, ship.shipLine1, ship.shipCity, ship.shipPostal, ship.shipCountry].filter(Boolean).join(", ")]] : []),
              ["Total", price],
            ].map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p className="note">
            Payment is taken by Stripe. The amount is calculated again on the server from this package. See the <Link href="/refund">refund rule</Link>.
          </p>
          {error ? (
            <p role="alert" className="alert">
              {error}
            </p>
          ) : null}
          <div className="wizard__nav">
            <button type="button" className="btn btn--quiet" onClick={() => setStep(3)} disabled={busy}>
              Back
            </button>
            <button type="button" className="btn btn--primary" disabled={busy} onClick={() => void pay()}>
              {busy ? "Opening payment…" : `Pay ${price}`}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
