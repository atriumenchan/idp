import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { PrintButton } from "@/components/order/PrintButton";
import { StatusRefresh } from "@/components/order/StatusRefresh";
import { formatMoney } from "@/lib/currencies";
import { orderNumber } from "@/lib/order-ref";
import { authorizeOrder } from "@/lib/orders";
import { deliveryLabel } from "@/lib/pricing";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Order" };

type Params = { params: Promise<{ id: string }>; searchParams: Promise<{ token?: string; paid?: string }> };

const PAID = ["paid", "ready", "shipped"];

function Item({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export default async function OrderPage({ params, searchParams }: Params) {
  const { id } = await params;
  const query = await searchParams;
  const token = query.token || "";
  let order = null;
  let dbError = "";
  try {
    order = token ? await authorizeOrder(id, token) : null;
  } catch {
    dbError = "The database is not available.";
  }

  if (dbError) {
    return (
      <section className="section">
        <div className="wrap form-narrow">
          <p role="alert" className="alert">
            {dbError}
          </p>
        </div>
      </section>
    );
  }

  if (!order) {
    return (
      <>
        <PageHead title="Order" lead="Open the link from your email, or look the order up with your order number and the email you used." />
        <section className="section">
          <div className="wrap form-narrow">
            <Link className="btn btn--primary" href="/order/lookup">
              Check an order
            </Link>
          </div>
        </section>
      </>
    );
  }

  const latest = [...order.documents].sort((a, b) => b.version - a.version)[0];
  const paid = PAID.includes(order.status);
  const ready = Boolean(latest) && paid;
  const waiting = query.paid === "1" && !ready && order.status !== "failed" && order.status !== "refunded";
  const print = order.deliveryType === "print_digital";
  const years = `${order.validityYears} ${order.validityYears === 1 ? "year" : "years"}`;
  const title = ready ? "Your International Driving Permit is ready" : paid || waiting ? "Order confirmed" : order.status === "refunded" ? "Order refunded" : order.status === "failed" ? "We could not prepare your IDP" : "Waiting for payment";
  const lead = ready
    ? "Payment is confirmed and your file is ready to download."
    : paid || waiting
      ? "Thank you for your order. Payment is confirmed and your file is being prepared."
      : order.status === "refunded"
        ? "This order has been refunded."
        : order.status === "failed"
          ? "The payment was received but the file could not be prepared. Write to us and quote your order number."
          : "This order has not been paid yet.";

  return (
    <>
      <section className="oc__hero" data-state={paid || waiting ? "ok" : "wait"}>
        <div className="wrap">
          <span className="oc__badge" aria-hidden="true">
            <Check />
          </span>
          <h1>{title}</h1>
          <p>{lead}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap oc">
          <div className="oc__num">
            <span>Order number</span>
            <strong>{orderNumber(order.id)}</strong>
            <small>Please save this number for your records.</small>
          </div>

          <StatusRefresh active={waiting || order.status === "paid"} />

          <article className="oc__card">
            <h2>Order summary</h2>
            <div className="oc__sec">
              <h3>Customer information</h3>
              <dl>
                <Item label="Name" value={order.applicant?.fullName || "Not provided"} />
                <Item label="Email" value={order.email} />
              </dl>
            </div>
            <div className="oc__sec">
              <h3>Document details</h3>
              <dl>
                <Item label="Licence issued in" value={order.applicant?.licenceCountry || order.licenceCountry || "Not provided"} />
                <Item label="Destination country" value={order.destinationCountry || "Not provided"} />
                <Item label="Package" value={deliveryLabel(order.deliveryType)} />
                <Item label="Access period" value={years} />
              </dl>
            </div>
            <div className="oc__sec">
              <h3>Pricing</h3>
              <p className="oc__total">
                <span>Total amount</span>
                <strong>{formatMoney(order.amountCents, order.currency)}</strong>
              </p>
            </div>
            <div className="oc__sec">
              <h3>Delivery information</h3>
              <ul className="oc__steps">
                <li>
                  <strong>Digital file</strong>
                  <span>{ready ? "Ready to download from this page." : paid || waiting ? "Being prepared. This page refreshes on its own." : "Prepared after payment is confirmed."}</span>
                </li>
                <li>
                  <strong>Email</strong>
                  <span>{order.emailedAt ? `A download link was emailed to ${order.email}.` : "The download is also available on this page whenever you return."}</span>
                </li>
                {print && (
                  <li>
                    <strong>Printed card</strong>
                    <span>
                      {order.status === "shipped"
                        ? "Marked as shipped."
                        : `Posted after the file is ready${order.shipCity ? ` to ${[order.shipCity, order.shipCountry].filter(Boolean).join(", ")}` : ""}.`}
                    </span>
                  </li>
                )}
              </ul>
            </div>
          </article>

          <aside className="oc__next">
            <h2>What happens next</h2>
            <ol>
              <li>We prepare your International Driving Permit after payment is confirmed.</li>
              <li>You download the PDF from this page{order.emailedAt ? " or from the email we sent" : ""}.</li>
              <li>You can check this order any time with your order number and email on the <Link href="/order/lookup">Check an order</Link> page.</li>
              <li>
                Questions? Write to us through the <Link href="/contact">contact page</Link>.
              </li>
            </ol>
          </aside>

          <div className="oc__actions noprint">
            {ready && (
              <a className="btn btn--primary" href={`/api/orders/${order.id}/download?token=${encodeURIComponent(token)}`}>
                Download IDP
              </a>
            )}
            <Link className="btn btn--quiet" href="/">
              Return to home
            </Link>
            <PrintButton />
          </div>
        </div>
      </section>
    </>
  );
}
