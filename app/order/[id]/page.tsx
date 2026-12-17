import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { StatusRefresh } from "@/components/order/StatusRefresh";
import { formatMoney } from "@/lib/currencies";
import { authorizeOrder } from "@/lib/orders";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Order" };

type Params = { params: Promise<{ id: string }>; searchParams: Promise<{ token?: string; paid?: string }> };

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
        <PageHead title="Order" lead="Open the link from your email, or look the order up with the email you used." />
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
  const waiting = query.paid === "1" && order.status !== "ready" && order.status !== "shipped" && !latest;

  return (
    <>
      <PageHead title="Your order" lead="The digital file appears here after payment is confirmed, and the same link is emailed." />
      <section className="section">
        <div className="wrap form-narrow">
          <div className="panel">
            <dl className="review">
              <div>
                <dt>Order</dt>
                <dd>{order.id}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>{order.status.replaceAll("_", " ")}</dd>
              </div>
              <div>
                <dt>Package</dt>
                <dd>
                  {formatMoney(order.amountCents, order.currency)} · {order.validityYears} {order.validityYears === 1 ? "year" : "years"}
                </dd>
              </div>
            </dl>
            <div className="wizard__nav">
              <StatusRefresh active={waiting || order.status === "paid"} />
              {latest ? (
                <a className="btn btn--primary" href={`/api/orders/${order.id}/download?token=${encodeURIComponent(token)}`}>
                  Download translation
                </a>
              ) : (
                <p className="note">The file is not ready yet.</p>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
