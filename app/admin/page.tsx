import Link from "next/link";
import { prisma } from "@/lib/db";
import { formatMoney } from "@/lib/currencies";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  let orders: Awaited<ReturnType<typeof prisma.order.findMany>> = [];
  let dbError = "";
  try {
    orders = await prisma.order.findMany({ orderBy: { createdAt: "desc" }, take: 200 });
  } catch {
    dbError = "The database is not available. Check DATABASE_URL and run npx prisma migrate dev.";
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="h2">Orders</h1>
        <div className="flex gap-3 text-sm">
          <a className="link" href="/api/admin/export">Export CSV</a>
          <form action="/api/admin/logout" method="post">
            <button className="link" type="submit">
              Sign out
            </button>
          </form>
        </div>
      </div>
      {dbError ? <p className="mt-4 text-sm">{dbError}</p> : null}
      <div className="card mt-6 overflow-x-auto px-5 py-2">
        <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-line/70 last:border-0">
              <th className="py-3 text-xs font-semibold uppercase tracking-[0.1em] text-mute pr-3">Created</th>
              <th className="py-3 text-xs font-semibold uppercase tracking-[0.1em] text-mute pr-3">Email</th>
              <th className="py-3 text-xs font-semibold uppercase tracking-[0.1em] text-mute pr-3">Status</th>
              <th className="py-3 text-xs font-semibold uppercase tracking-[0.1em] text-mute pr-3">Amount</th>
              <th className="py-3 text-xs font-semibold uppercase tracking-[0.1em] text-mute">Order</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-line">
                <td className="py-3 pr-3">{order.createdAt.toISOString().slice(0, 10)}</td>
                <td className="py-3 pr-3">{order.email}</td>
                <td className="py-3 pr-3">{order.status}</td>
                <td className="py-3 pr-3">{formatMoney(order.amountCents, order.currency)}</td>
                <td className="py-3">
                  <Link className="link" href={`/admin/orders/${order.id}`}>
                    Open
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {orders.length === 0 && !dbError ? <p className="mt-4 text-sm">No orders yet.</p> : null}
      </div>
    </div>
  );
}
