const BRAND = "#4C57E8";
const INK = "#14202b";
const MUTE = "#52606d";
const PANEL = "#f3f5f8";

export type OrderReceivedInput = {
  productName: string;
  name: string;
  orderNumber: string;
  packageLabel: string;
  years: number;
  amount: string;
  email: string;
  pageUrl: string;
  contactUrl: string;
};

export type OrderReadyInput = {
  productName: string;
  name: string;
  orderNumber: string;
  pageUrl: string;
  contactUrl: string;
};

function esc(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function yearsLabel(years: number) {
  return `${years} ${years === 1 ? "year" : "years"}`;
}

function row(label: string, value: string) {
  return `<tr><td style="padding:6px 0;color:${MUTE};font-size:14px;width:150px">${esc(label)}</td><td style="padding:6px 0;color:${INK};font-size:14px;font-weight:600">${esc(value)}</td></tr>`;
}

export function orderReceivedEmail(input: OrderReceivedInput) {
  const period = yearsLabel(input.years);
  const subject = `${input.productName} - Your IDP Order Has Been Received – Processing Now`;
  const text = [
    `Dear ${input.name},`,
    `Thank you for your order. We are preparing your International Driving Permit (IDP). Your payment is confirmed and processing has started.`,
    `Order number: ${input.orderNumber}`,
    `Package: ${input.packageLabel}`,
    `Validity period: ${period}`,
    `Amount paid: ${input.amount}`,
    `Delivery timeline`,
    `Digital IDP: emailed to ${input.email}, usually within minutes of processing.`,
    `Your digital IDP will be delivered to this email address and is ready to use with your valid domestic licence when you travel.`,
    `What happens next`,
    `1. We prepare your digital IDP from the details and documents you submitted.`,
    `2. You receive an email with your PDF attached and a download link on your order page.`,
    `3. You can check status any time: ${input.pageUrl}`,
    `Need help? ${input.contactUrl}`,
    `Thank you for choosing ${input.productName}.`,
    `The ${input.productName} team`,
  ].join("\n\n");

  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:24px 12px;background:#eef0f6;font-family:Arial,Helvetica,sans-serif;color:${INK}">
<div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:10px;overflow:hidden">
  <div style="background:${BRAND};padding:32px 28px;text-align:center">
    <div style="color:#ffffff;font-size:22px;font-weight:700;letter-spacing:0.3px">${esc(input.productName)}</div>
    <div style="color:#e8ebff;font-size:15px;margin-top:10px;font-weight:600">Your IDP order has been received</div>
  </div>
  <div style="padding:28px">
    <p style="margin:0 0 14px;font-size:16px">Dear ${esc(input.name)},</p>
    <p style="margin:0 0 22px;font-size:16px;line-height:1.55">Thank you for your order. We are preparing your International Driving Permit (IDP). Payment is confirmed and your order is now being processed.</p>
    <div style="background:${PANEL};border-left:4px solid ${BRAND};border-radius:6px;padding:18px 20px;margin-bottom:22px">
      <div style="font-size:18px;font-weight:700;color:${BRAND};margin-bottom:8px">Order ${esc(input.orderNumber)}</div>
      <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%">
        ${row("Package type", input.packageLabel)}${row("Validity period", period)}${row("Amount paid", input.amount)}
      </table>
    </div>
    <div style="margin-bottom:20px;font-size:15px;line-height:1.6">
      <div style="font-weight:700;margin-bottom:8px">📦 Delivery timeline</div>
      <p style="margin:0 0 8px"><strong>Digital IDP:</strong> emailed to ${esc(input.email)}, usually within minutes once processing finishes.</p>
      <p style="margin:0;color:${MUTE};font-size:14px">Your digital IDP is for email download and use abroad with your valid domestic licence.</p>
    </div>
    <div style="background:${PANEL};border-radius:6px;padding:16px 20px;margin-bottom:20px;font-size:14px;line-height:1.65">
      <div style="font-weight:700;margin-bottom:8px">✅ What happens next</div>
      1. We prepare your digital IDP from your application.<br>
      2. You receive an email with your PDF attached.<br>
      3. You can follow progress on <a href="${esc(input.pageUrl)}" style="color:${BRAND}">your order page</a>.
    </div>
    <div style="font-size:14px;line-height:1.6;color:#33414d">
      <div style="font-weight:700;margin-bottom:6px">💬 Need help?</div>
      Contact us through the <a href="${esc(input.contactUrl)}" style="color:${BRAND}">contact page</a> and quote order ${esc(input.orderNumber)}.
    </div>
    <p style="margin:22px 0 4px;font-size:14px">Best regards,</p>
    <p style="margin:0;font-size:14px;font-weight:700">The ${esc(input.productName)} team</p>
  </div>
  <div style="background:#f8f9fc;padding:18px 28px;text-align:center;font-size:12px;line-height:1.6;color:${MUTE};border-top:1px solid #e3e7ef">
    © ${new Date().getFullYear()} ${esc(input.productName)}. This is an automated email.
  </div>
</div>
</body></html>`;

  return { subject, text, html };
}

export function orderReadyEmail(input: OrderReadyInput) {
  const subject = `Your Digital IDP Is Ready (${input.orderNumber})`;
  const text = [
    `Dear ${input.name},`,
    `We are pleased to inform you that your Digital IDP document has been successfully completed.`,
    `Attached to this email you will find your digital International Driving Permit PDF, prepared from the information and documents you provided.`,
    `What's included`,
    `• Multilingual International Driving Permit translation of your valid driver's licence`,
    `• Digital PDF ready for download and use`,
    `Important reminder`,
    `This document is not a government-issued permit. Always carry it together with your original national driver's licence.`,
    `You can download the file again from your order page: ${input.pageUrl}`,
    `If you have questions, reply through our contact page: ${input.contactUrl}`,
    `We wish you safe and pleasant travels.`,
    `Warm regards,`,
    `The ${input.productName} team`,
  ].join("\n\n");

  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:24px 12px;background:#eef0f6;font-family:Arial,Helvetica,sans-serif;color:${INK}">
<div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:10px;overflow:hidden">
  <div style="background:${BRAND};padding:28px;text-align:center">
    <div style="color:#ffffff;font-size:22px;font-weight:700">${esc(input.productName)}</div>
    <div style="color:#e8ebff;font-size:14px;margin-top:8px">Your digital IDP is ready</div>
  </div>
  <div style="padding:28px;font-size:16px;line-height:1.55">
    <p style="margin:0 0 14px">Dear ${esc(input.name)},</p>
    <p style="margin:0 0 18px">We are pleased to inform you that your <strong>Digital IDP document</strong> has been successfully completed.</p>
    <p style="margin:0 0 22px">Attached to this email you will find your official digital IDP PDF, prepared from the information and documents you provided.</p>
    <div style="background:#f0f7ff;border:1px solid #c5ddf5;border-radius:8px;padding:16px 18px;margin-bottom:18px;font-size:15px">
      <div style="font-weight:700;margin-bottom:8px">✅ What&apos;s included</div>
      <ul style="margin:0;padding-left:20px">
        <li>Multilingual translation of your valid driver&apos;s licence</li>
        <li>Digital PDF version ready for download and use</li>
      </ul>
    </div>
    <div style="background:${PANEL};border-radius:8px;padding:16px 18px;margin-bottom:22px;font-size:15px;line-height:1.55">
      <div style="font-weight:700;margin-bottom:8px">📌 Important reminder</div>
      This translation document is not a government-issued permit. It must always be used together with your original national driver&apos;s licence.
    </div>
    <p style="margin:0 0 10px;font-size:14px">Order <strong>${esc(input.orderNumber)}</strong> · <a href="${esc(input.pageUrl)}" style="color:${BRAND}">Open your order page</a></p>
    <p style="margin:0 0 18px;font-size:14px;color:${MUTE}">Questions? <a href="${esc(input.contactUrl)}" style="color:${BRAND}">Contact support</a></p>
    <p style="margin:0 0 6px">We wish you safe and pleasant travels! 🌍</p>
    <p style="margin:18px 0 4px">Warm regards,</p>
    <p style="margin:0;font-weight:700">The ${esc(input.productName)} team</p>
  </div>
</div>
</body></html>`;

  return { subject, text, html };
}
