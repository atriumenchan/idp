import "server-only";
import { prisma } from "@/lib/db";
import { sendEmail } from "@/lib/email";
import { formatMoney } from "@/lib/currencies";
import { orderReadyEmail, orderReceivedEmail } from "@/lib/email-templates";
import { orderNumber } from "@/lib/order-ref";
import { deliveryLabel } from "@/lib/pricing";
import { PRODUCT_NAME } from "@/lib/copy";
import { qrPng } from "@/lib/pdf/qr";
import { renderTranslationPdf } from "@/lib/pdf/render";
import { newObjectKey, putPrivateObject, readPrivateObject, signedDownloadUrl } from "@/lib/storage";

function imageFormat(bytes: Buffer): "jpg" | "png" | undefined {
  if (bytes.length > 3 && bytes[0] === 0xff && bytes[1] === 0xd8) return "jpg";
  if (bytes.length > 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return "png";
  return undefined;
}

function day(value: Date) {
  return value.toISOString().slice(0, 10);
}

function idpPdfFilename(fullName: string) {
  const part = fullName.trim().split(/\s+/)[0] || "Customer";
  const safe = part.replace(/[^a-zA-Z0-9-]/g, "") || "Customer";
  return `IDP-${safe}.pdf`;
}

export async function ensureDocument(orderId: string, origin: string, force = false) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { applicant: true, uploads: true, documents: { orderBy: { version: "desc" }, take: 1 } },
  });
  if (!order?.applicant) throw new Error("Applicant details are missing");
  if (!force && order.documents[0]) return order.documents[0];

  const readImage = async (type: "licence_front" | "licence_back" | "portrait") => {
    const upload = order.uploads.find((item) => item.type === type);
    if (!upload) return {};
    try {
      const data = await readPrivateObject(upload.storageKey);
      const format = imageFormat(data);
      return format ? { data, format } : {};
    } catch {
      return {};
    }
  };
  const [portrait, front, back] = await Promise.all([readImage("portrait"), readImage("licence_front"), readImage("licence_back")]);

  const verifyUrl = `${origin}/order/${order.id}?token=${order.accessToken}`;
  const qrCode = await qrPng(verifyUrl);

  const version = (order.documents[0]?.version ?? 0) + 1;
  const pdf = await renderTranslationPdf({
    fullName: order.applicant.fullName,
    dob: day(order.applicant.dob),
    licenceCountry: order.applicant.licenceCountry,
    licenceNumber: order.applicant.licenceNumber,
    licenceClass: order.applicant.licenceClass,
    issueDate: day(order.applicant.issueDate),
    expiryDate: day(order.applicant.expiryDate),
    validityYears: order.validityYears,
    preparedOn: day(new Date()),
    reference: orderNumber(order.id),
    verifyUrl,
    portrait: portrait.data,
    portraitFormat: portrait.format,
    qrCode,
    licenceImages: [
      { label: "Front side", ...front },
      { label: "Back side", ...back },
    ],
  });
  const pdfKey = newObjectKey(order.id, `translation-v${version}.pdf`);
  await putPrivateObject(pdfKey, pdf, "application/pdf");
  return prisma.document.create({ data: { orderId: order.id, pdfKey, version } });
}

export async function emailOrderReceived(orderId: string, origin: string) {
  const order = await prisma.order.findUnique({ where: { id: orderId }, include: { applicant: true } });
  if (!order) throw new Error("Order not found");
  const pageUrl = `${origin}/order/${order.id}?token=${order.accessToken}`;
  const message = orderReceivedEmail({
    productName: PRODUCT_NAME,
    name: order.applicant?.fullName || "there",
    orderNumber: orderNumber(order.id),
    packageLabel: deliveryLabel(order.deliveryType),
    years: order.validityYears,
    amount: formatMoney(order.amountCents, order.currency),
    email: order.email,
    pageUrl,
    contactUrl: `${origin}/contact`,
  });
  return sendEmail({ to: order.email, ...message });
}

export async function emailLatestDocument(orderId: string, origin: string) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { applicant: true, documents: { orderBy: { version: "desc" }, take: 1 } },
  });
  if (!order) throw new Error("Order not found");
  const document = order.documents[0] ?? (await ensureDocument(orderId, origin));
  const pageUrl = `${origin}/order/${order.id}?token=${order.accessToken}`;
  const fileUrl = await signedDownloadUrl(document.pdfKey, origin, 60 * 60);
  const pdfBytes = await readPrivateObject(document.pdfKey);
  const message = orderReadyEmail({
    productName: PRODUCT_NAME,
    name: order.applicant?.fullName || "there",
    orderNumber: orderNumber(order.id),
    pageUrl,
    contactUrl: `${origin}/contact`,
  });
  const text = `${message.text}\n\nDownload link (expires in one hour):\n${fileUrl}`;
  const result = await sendEmail({
    to: order.email,
    subject: message.subject,
    text,
    html: message.html,
    attachments: [
      {
        filename: idpPdfFilename(order.applicant?.fullName || "Customer"),
        content: pdfBytes,
        contentType: "application/pdf",
      },
    ],
  });
  if (result.ok) {
    await prisma.order.update({ where: { id: order.id }, data: { emailedAt: new Date() } });
  }
  return result;
}

export async function fulfillCheckoutSession(sessionId: string, eventId: string) {
  try {
    await prisma.webhookEvent.create({ data: { id: eventId } });
  } catch {
    return { duplicate: true as const };
  }

  try {
    const order = await prisma.order.findFirst({ where: { stripeSessionId: sessionId } });
    if (!order) throw new Error("No order matches this payment");
    if (order.status === "refunded") return { duplicate: false as const };
    if (order.status !== "ready" && order.status !== "shipped") {
      const origin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3000";
      await prisma.order.update({ where: { id: order.id }, data: { status: "paid" } });
      await emailOrderReceived(order.id, origin);
      await ensureDocument(order.id, origin);
      await emailLatestDocument(order.id, origin);
      await prisma.order.update({ where: { id: order.id }, data: { status: "ready" } });
    }
    return { duplicate: false as const };
  } catch (error) {
    await prisma.webhookEvent.delete({ where: { id: eventId } }).catch(() => undefined);
    await prisma.order
      .updateMany({
        where: { stripeSessionId: sessionId, status: { notIn: ["ready", "shipped", "refunded"] } },
        data: { status: "failed" },
      })
      .catch(() => undefined);
    throw error;
  }
}