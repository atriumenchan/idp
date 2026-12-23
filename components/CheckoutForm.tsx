"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { moneyFromUsdCents, setCurrency, useCurrency } from "@/components/currency";
import { PLANS } from "@/lib/content";
import { COUNTRIES, findCountry } from "@/lib/countries";
import { isCurrencyCode } from "@/lib/currencies";
import { usdCentsFor, type DeliveryType, type ValidityYears } from "@/lib/pricing";
import { detailsSchema, planSchema } from "@/lib/validators";

const STORAGE_KEY = "halden-order";
const MAX = 8 * 1024 * 1024;
const FILES = [
  ["licence_front", "Front side"],
  ["licence_back", "Back side"],
  ["portrait", "Portrait photo of your face"],
] as const;
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const CLASSES = [
  ["A", "Motorcycle", "M5 20a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm14 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM5 17l4-6h6l4 6M9 11 7 8H5m10 3-2-4h3"],
  ["B", "Passenger car", "M3 17v-5l2-5h11l3 5 2 1v4h-2m-4 0H9m-4 0H3m4 2a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm10 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM3 12h16"],
  ["C", "Vehicle over 7,700 pounds (3,500 kg)", "M2 6h12v11H9m-4 0H2V6m12 4h4l3 4v3h-2M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm10 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"],
  ["D", "Vehicle over 8 seats", "M4 17V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v11H4Zm0-6h16M9 4v7m6-7v7M7 17v3m10-3v3"],
  ["E", "B, C, or D class vehicle with a non-light trailer", "M2 16V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v8h6M2 16h4m4 0h6M6 9h5v3H6V9Zm2 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"],
] as const;
const CODES: string[] = CLASSES.map(([code]) => code);

type UploadType = (typeof FILES)[number][0];

type OrderView = {
  id: string;
  email: string;
  validityYears: number;
  deliveryType: DeliveryType;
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
  firstName: string;
  lastName: string;
  dobMonth: string;
  dobDay: string;
  dobYear: string;
  licenceCountry: string;
  destinationCountry: string;
  licenceNumber: string;
  classes: string[];
  classOther: string;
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
  firstName: "",
  lastName: "",
  dobMonth: "",
  dobDay: "",
  dobYear: "",
  licenceCountry: findCountry("India")?.country ?? COUNTRIES[0].country,
  destinationCountry: findCountry("United States")?.country ?? COUNTRIES[0].country,
  licenceNumber: "",
  classes: [],
  classOther: "",
  issueDate: "",
  expiryDate: "",
});

const emptyShip = (): Ship => ({ shipName: "", shipLine1: "", shipLine2: "", shipCity: "", shipRegion: "", shipPostal: "", shipCountry: "" });

const pad = (value: string) => value.padStart(2, "0");

async function call<T>(url: string, method: string, body?: unknown): Promise<T> {
  const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: body ? JSON.stringify(body) : undefined });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) throw new Error(data.error || "Something went wrong. Try again.");
  return data;
}

const star = (
  <b className="req" aria-hidden="true">
    {" "}
    *
  </b>
);

function displayCountryName(name: string) {
  return name === "United States" ? "United States of America" : name;
}

function countryOptionLabel(code: string, name: string) {
  return `${code} ${displayCountryName(name)}`;
}

export default function CheckoutForm() {
  const params = useSearchParams();
  const currency = useCurrency();
  const [details, setDetails] = useState<Details>(emptyDetails);
  const [ship, setShip] = useState<Ship>(emptyShip);
  const [confirmed, setConfirmed] = useState(false);
  const [pending, setPending] = useState<Partial<Record<UploadType, File>>>({});
  const [saved, setSaved] = useState<Partial<Record<UploadType, boolean>>>({});
  const [plan, setPlan] = useState(0);
  const [years, setYears] = useState<ValidityYears>(1);
  const [order, setOrder] = useState<OrderView | null>(null);
  const [token, setToken] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const delivery: DeliveryType = PLANS[plan].delivery;
  const print = delivery === "print_digital";
  const total = moneyFromUsdCents(usdCentsFor(delivery, years), currency);
  const thisYear = new Date().getFullYear();
  const birthYears = useMemo(() => Array.from({ length: 86 }, (_, index) => String(thisYear - 15 - index)), [thisYear]);
  const destinationName = useMemo(() => displayCountryName(details.destinationCountry), [details.destinationCountry]);

  useEffect(() => {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      const draft = JSON.parse(raw) as { id?: string; accessToken?: string };
      if (draft.id && draft.accessToken) void resume(draft.id, draft.accessToken);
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

  function applyOrder(next: OrderView) {
    setOrder(next);
    if (next.applicant) {
      const [first, ...rest] = next.applicant.fullName.split(" ");
      const [year = "", month = "", day = ""] = next.applicant.dob.split("-");
      setDetails({
        email: next.email,
        firstName: first,
        lastName: rest.join(" "),
        dobYear: year,
        dobMonth: String(Number(month) || ""),
        dobDay: String(Number(day) || ""),
        licenceCountry: next.applicant.licenceCountry,
        destinationCountry: next.destinationCountry || next.applicant.licenceCountry,
        licenceNumber: next.applicant.licenceNumber,
        classes: next.applicant.licenceClass.split(", ").filter((item) => CODES.includes(item)),
        classOther: next.applicant.licenceClass.split(", ").filter((item) => !CODES.includes(item)).join(", "),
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
    setSaved((current) => {
      const next_ = { ...current };
      for (const upload of next.uploads) next_[upload.type as UploadType] = true;
      return next_;
    });
  }

  async function resume(id: string, accessToken: string) {
    try {
      const data = await call<{ order: OrderView }>(`/api/orders/${id}?token=${encodeURIComponent(accessToken)}`, "GET");
      setToken(accessToken);
      applyOrder(data.order);
      if (data.order.planSelected && isCurrencyCode(data.order.currency)) setCurrency(data.order.currency);
      setConfirmed(true);
    } catch {
      window.sessionStorage.removeItem(STORAGE_KEY);
    }
  }

  const setDetail = <K extends keyof Details>(key: K, value: Details[K]) => setDetails((current) => ({ ...current, [key]: value }));
  const setShipField = <K extends keyof Ship>(key: K, value: Ship[K]) => setShip((current) => ({ ...current, [key]: value }));

  function choosePlan(index: number) {
    setPlan(index);
    if (PLANS[index].delivery === "print_digital") {
      setShip((current) => ({
        ...current,
        shipName: current.shipName || `${details.firstName} ${details.lastName}`.trim(),
        shipCountry: current.shipCountry || details.destinationCountry,
      }));
    }
  }

  function pickFile(type: UploadType, file: File | undefined) {
    if (!file) return;
    const allowed = file.type === "image/jpeg" || file.type === "image/png" || file.type === "application/pdf";
    if (!allowed || file.size > MAX) {
      setError("Use a JPG, PNG, or PDF under 8MB.");
      return;
    }
    setError("");
    setPending((current) => ({ ...current, [type]: file }));
  }

  async function uploadFile(id: string, accessToken: string, type: UploadType, file: File) {
    const target = await call<{ uploadUrl?: string; storageKey?: string; method?: string }>("/api/upload", "POST", {
      orderId: id,
      accessToken,
      type,
      contentType: file.type,
      size: file.size,
    });
    if (!target.uploadUrl || !target.storageKey) throw new Error("Upload could not start");
    const put = await fetch(target.uploadUrl, { method: target.method || "PUT", headers: { "Content-Type": file.type }, body: file });
    if (!put.ok) throw new Error("The file was not stored");
    await call(`/api/orders/${id}`, "PATCH", { accessToken, upload: { type, storageKey: target.storageKey } });
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    if (!confirmed) return setError("Confirm that the licence is valid and has not expired.");
    if (!details.dobYear || !details.dobMonth || !details.dobDay) return setError("Choose the date of birth.");
    const parsed = detailsSchema.safeParse({
      email: details.email,
      fullName: `${details.firstName} ${details.lastName}`.trim(),
      dob: `${details.dobYear}-${pad(details.dobMonth)}-${pad(details.dobDay)}`,
      licenceCountry: details.licenceCountry,
      destinationCountry: details.destinationCountry,
      licenceNumber: details.licenceNumber,
      licenceClass: [...CODES.filter((code) => details.classes.includes(code)), details.classOther.trim()].filter(Boolean).join(", "),
      issueDate: details.issueDate,
      expiryDate: details.expiryDate,
    });
    if (!parsed.success) return setError(parsed.error.issues[0]?.message || "Check the form and try again.");
    if (FILES.some(([type]) => !pending[type] && !saved[type])) return setError("Add the front, the back, and a portrait photo.");
    const planParsed = planSchema.safeParse({
      deliveryType: delivery,
      validityYears: years,
      currency,
      ...(print ? ship : emptyShip()),
    });
    if (!planParsed.success) return setError(planParsed.error.issues[0]?.message || "Check the delivery details.");

    setBusy(true);
    try {
      let id = order?.id;
      let accessToken = token;
      if (!id || !accessToken) {
        const created = await call<{ order: OrderView; accessToken: string }>("/api/orders", "POST", parsed.data);
        id = created.order.id;
        accessToken = created.accessToken;
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ id, accessToken }));
        setToken(accessToken);
        setOrder(created.order);
      } else {
        await call(`/api/orders/${id}`, "PATCH", { accessToken, details: parsed.data });
      }
      for (const [type] of FILES) {
        const file = pending[type];
        if (!file) continue;
        await uploadFile(id, accessToken, type, file);
        setSaved((current) => ({ ...current, [type]: true }));
        setPending((current) => ({ ...current, [type]: undefined }));
      }
      await call(`/api/orders/${id}`, "PATCH", { accessToken, plan: planParsed.data });
      const session = await call<{ url?: string }>("/api/checkout", "POST", { orderId: id, accessToken });
      if (!session.url) throw new Error("Checkout could not be started");
      window.location.href = session.url;
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Checkout failed");
      setBusy(false);
    }
  }

  const text = (key: keyof Details, label: string, type = "text", autoComplete?: string) => (
    <label className="field">
      <span>
        {label}
        {star}
      </span>
      <input type={type} required value={details[key]} autoComplete={autoComplete} onChange={(event) => setDetail(key, event.target.value)} />
    </label>
  );

  const countrySelect = (key: "licenceCountry" | "destinationCountry", label: string, requiredLabel = true) => (
    <label className="field">
      <span>
        {label}
        {requiredLabel && star}
      </span>
      <select required value={details[key]} onChange={(event) => setDetail(key, event.target.value)}>
        {COUNTRIES.map((country) => (
          <option key={country.code} value={country.country}>
            {countryOptionLabel(country.code, country.country)}
          </option>
        ))}
      </select>
    </label>
  );

  const shipText = (key: keyof Ship, label: string, required = true) => (
    <label className="field">
      <span>
        {label}
        {required && star}
      </span>
      <input required={required} value={ship[key]} onChange={(event) => setShipField(key, event.target.value)} />
    </label>
  );

  return (
    <form className="co" onSubmit={submit}>
      <div className="co__main">
        <Link href="/" className="co__back">
          ← Back to home
        </Link>

        <section className="co__section">
          <h2>Choose a plan that fits</h2>
          <div className="co__grid">
            {countrySelect("licenceCountry", "Which country issued your license?", true)}
            {countrySelect("destinationCountry", "Destination country?", false)}
          </div>
          {details.destinationCountry ? (
            <div className="co__destnote" role="status">
              <span className="co__destnote__icon" aria-hidden="true">
                ✓
              </span>
              <p>
                <strong>
                  Our International Driving Permit works in {destinationName}.
                </strong>{" "}
                The accepted formats include a Printed and Digital IDP valid for 1-3 years, or a Digital Only IDP along with a valid
                driver&apos;s license.
              </p>
            </div>
          ) : null}
        </section>

        <section className="co__section">
          <p className="note co__reqnote">Fields marked <b className="req">*</b> are required.</p>
          <h2>Driver&apos;s information</h2>
          <div className="co__grid">
            <div className="co__full">{text("email", "Email", "email", "email")}</div>
            {text("firstName", "First name", "text", "given-name")}
            {text("lastName", "Last name", "text", "family-name")}
            <fieldset className="co__full co__dob">
              <legend>Date of birth{star}</legend>
              <select aria-label="Month" required value={details.dobMonth} onChange={(event) => setDetail("dobMonth", event.target.value)}>
                <option value="">Month</option>
                {MONTHS.map((month, index) => (
                  <option key={month} value={String(index + 1)}>
                    {month}
                  </option>
                ))}
              </select>
              <select aria-label="Day" required value={details.dobDay} onChange={(event) => setDetail("dobDay", event.target.value)}>
                <option value="">Day</option>
                {Array.from({ length: 31 }, (_, index) => (
                  <option key={index + 1} value={String(index + 1)}>
                    {index + 1}
                  </option>
                ))}
              </select>
              <select aria-label="Year" required value={details.dobYear} onChange={(event) => setDetail("dobYear", event.target.value)}>
                <option value="">Year</option>
                {birthYears.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </fieldset>
          </div>
        </section>

        <section className="co__section">
          <h2>Licence details</h2>
          <p className="note">Enter them exactly as they appear on the valid licence you already hold.</p>
          <div className="co__grid">
            {text("licenceNumber", "Licence number")}
            {text("issueDate", "Issue date", "date")}
            {text("expiryDate", "Expiry date", "date")}
          </div>
          <fieldset className="co__classes">
            <legend>Licence classes{star}</legend>
            <p className="note">Select all that appear on your licence.</p>
            {CLASSES.map(([code, label, icon]) => (
              <label key={code} className="co__class">
                <input
                  type="checkbox"
                  checked={details.classes.includes(code)}
                  onChange={(event) => setDetail("classes", event.target.checked ? [...details.classes, code] : details.classes.filter((item) => item !== code))}
                />
                <b>{code}</b>
                <span>{label}</span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={icon} />
                </svg>
              </label>
            ))}
            <label className="field">
              <span>Other class, as written on your licence</span>
              <input value={details.classOther} maxLength={20} onChange={(event) => setDetail("classOther", event.target.value)} />
            </label>
          </fieldset>
          <label className="co__check">
            <input type="checkbox" checked={confirmed} onChange={(event) => setConfirmed(event.target.checked)} />
            <span>This licence is valid and has not expired. If it has expired, we cannot continue.{star}</span>
          </label>
        </section>

        <section className="co__section">
          <h2>Photos of your documents</h2>
          <p className="note">JPG, PNG, or PDF, up to 8MB each. Capture the whole card with all the information clearly visible.</p>
          <div className="co__drops">
            {FILES.map(([type, label]) => {
              const name = pending[type]?.name || (saved[type] ? "Saved. Choose a file to replace it." : "");
              return (
                <label key={type} className="co__drop" data-has={name ? "true" : "false"} data-wide={type === "portrait"}>
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
                    onChange={(event) => pickFile(type, event.target.files?.[0])}
                  />
                  <strong>
                    {label}
                    {star}
                  </strong>
                  <span>{name || "Click to upload or drag and drop"}</span>
                </label>
              );
            })}
          </div>
        </section>

        <section className="co__section">
          <h2>Choose a package</h2>
          <h3 className="co__sub">Access period</h3>
          <div className="co__tabs" role="group" aria-label="Access period">
            {([1, 2, 3] as const).map((option) => (
              <button key={option} type="button" aria-pressed={years === option} onClick={() => setYears(option)}>
                <strong>
                  {option} {option === 1 ? "year" : "years"}
                </strong>
                <span>Digital file for {option} {option === 1 ? "year" : "years"}</span>
              </button>
            ))}
          </div>
          <div className="co__plans">
            {PLANS.map((item, index) => (
              <button key={item.id} type="button" aria-pressed={plan === index} onClick={() => choosePlan(index)}>
                <span className="co__kind">{item.kind}</span>
                <strong>{item.name}</strong>
                <span className="co__price">{moneyFromUsdCents(usdCentsFor(item.delivery, years), currency)}</span>
                <ul>
                  {item.items.slice(0, 3).map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <span className="co__pick">{plan === index ? "Selected" : "Select"}</span>
              </button>
            ))}
          </div>
          {print && (
            <div className="co__grid co__ship">
              <h3 className="co__sub co__full">Where should we post the card?</h3>
              {shipText("shipName", "Name on the delivery")}
              {shipText("shipLine1", "Address line 1")}
              {shipText("shipLine2", "Address line 2", false)}
              {shipText("shipCity", "City")}
              {shipText("shipRegion", "Region", false)}
              {shipText("shipPostal", "Postal code")}
              <label className="field">
                <span>Country{star}</span>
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
        </section>

        {error ? (
          <p role="alert" className="alert">
            {error}
          </p>
        ) : null}

        <button type="submit" className="btn btn--primary co__submit" disabled={busy}>
          {busy ? "Opening secure payment…" : `Proceed to secure checkout · ${total}`}
        </button>
        <p className="note co__fine">
          Payment is taken by Stripe, and the amount is calculated again on the server. See the <Link href="/refund">refund rule</Link>. You will receive an International Driving Permit
          valid for 12 months when issued with your valid domestic licence.
        </p>
      </div>

      <aside className="co__aside" aria-label="Order summary">
        <h2>Order summary</h2>
        <dl>
          <div>
            <dt>International Driving Permit</dt>
            <dd>{total}</dd>
          </div>
          <div>
            <dt>Access period</dt>
            <dd>
              {years} {years === 1 ? "year" : "years"}
            </dd>
          </div>
          <div>
            <dt>Package</dt>
            <dd>{PLANS[plan].name}</dd>
          </div>
          {print && (
            <div>
              <dt>Printed card</dt>
              <dd>Posted to you</dd>
            </div>
          )}
        </dl>
        <p className="co__total">
          <span>Total</span>
          <strong>{total}</strong>
        </p>
        <ul className="co__points">
          <li>PDF in 12 languages, emailed after payment is confirmed</li>
          <li>Free resend of the digital file while the order is active</li>
          <li>Card payment handled by Stripe</li>
        </ul>
      </aside>
    </form>
  );
}
