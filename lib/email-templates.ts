const ROAD = "#0b4a3f";
const AMBER = "#f2b01e";

export type OrderEmailInput = {
  productName: string;
  name: string;
  orderNumber: string;
  packageLabel: string;
  years: number;
  amount: string;
  pageUrl: string;
  fileUrl: string;
  contactUrl: string;
  description: string;
};

function esc(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function orderReadyEmail(input: OrderEmailInput) {
  const yearsLabel = `${input.years} ${input.years === 1 ? "year" : "years"}`;
  const subject = `${input.productName}: your file is ready (${input.orderNumber})`;
  const text = [
    `Dear ${input.name},`,
    `Thank you for your order. Payment is confirmed and your International Driving Permit is ready.`,
    `Order number: ${input.orderNumber}\nPackage: ${input.packageLabel}\nAccess period: ${yearsLabel}\nAmount paid: ${input.amount}`,
    `Download your file (this link expires in one hour):\n${input.fileUrl}`,
    `Your order page, where you can download the file again: ${input.pageUrl}`,
    `What happens next:\n1. Download your IDP and keep a copy.\n2. Carry the original valid licence with your International Driving Permit.\n3. Keep this email. Your order number is ${input.orderNumber}.`,
    `${input.description}`,
    `Questions? ${input.contactUrl}`,
    `${input.productName}`,
  ].join("\n\n");

  const row = (label: string, value: string) =>
    `<tr><td style="padding:6px 0;color:#52606d;font-size:14px;width:150px">${esc(label)}</td><td style="padding:6px 0;color:#14202b;font-size:14px;font-weight:600">${esc(value)}</td></tr>`;

  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:24px 12px;background:#eef2f1;font-family:Arial,Helvetica,sans-serif;color:#14202b">
<div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:10px;overflow:hidden">
  <div style="background:${ROAD};padding:32px 28px;text-align:center">
    <div style="color:#ffffff;font-size:24px;font-weight:700">${esc(input.productName)}</div>
    <div style="color:#cfe6e0;font-size:14px;margin-top:8px">Your International Driving Permit is ready</div>
  </div>
  <div style="height:4px;background:${AMBER}"></div>
  <div style="padding:28px">
    <p style="margin:0 0 14px;font-size:16px">Dear ${esc(input.name)},</p>
    <p style="margin:0 0 22px;font-size:16px;line-height:1.55">Thank you for your order. Payment is confirmed and your International Driving Permit is ready to download.</p>
    <div style="background:#f3f5f4;border-left:4px solid ${ROAD};border-radius:6px;padding:18px 20px;margin-bottom:22px">
      <div style="font-size:18px;font-weight:700;color:${ROAD};margin-bottom:8px">Order ${esc(input.orderNumber)}</div>
      <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%">
        ${row("Package", input.packageLabel)}${row("Access period", yearsLabel)}${row("Amount paid", input.amount)}
      </table>
    </div>
    <div style="text-align:center;margin:26px 0">
      <a href="${esc(input.fileUrl)}" style="display:inline-block;background:${ROAD};color:#ffffff;text-decoration:none;font-weight:700;font-size:16px;padding:14px 28px;border-radius:8px">Download your file</a>
      <div style="font-size:12px;color:#52606d;margin-top:10px">This link expires in one hour. You can get a fresh one from your order page.</div>
      <div style="margin-top:8px"><a href="${esc(input.pageUrl)}" style="color:${ROAD};font-size:14px">Open your order page</a></div>
    </div>
    <div style="background:#f3f5f4;border-radius:6px;padding:16px 20px;margin-bottom:16px;font-size:14px;line-height:1.6;color:#33414d">
      <div style="font-weight:700;color:#14202b;margin-bottom:6px">What happens next</div>
      1. Download your IDP and keep a copy.<br>2. Carry the original valid licence with your International Driving Permit.<br>3. Keep this email. Your order number is ${esc(input.orderNumber)}.
    </div>
    <div style="background:#f3f5f4;border-radius:6px;padding:16px 20px;font-size:14px;line-height:1.6;color:#33414d">
      <div style="font-weight:700;color:#14202b;margin-bottom:6px">Need help?</div>
      Write to us through the <a href="${esc(input.contactUrl)}" style="color:${ROAD}">contact page</a> and quote your order number.
    </div>
    <p style="margin:22px 0 4px;font-size:14px">Best regards,</p>
    <p style="margin:0;font-size:14px;font-weight:700">The ${esc(input.productName)} team</p>
  </div>
  <div style="background:#f8faf9;padding:18px 28px;text-align:center;font-size:12px;line-height:1.6;color:#52606d;border-top:1px solid #e3e9e7">
    ${esc(input.description)}<br>This is an automated email.
  </div>
</div>
</body></html>`;

  return { subject, text, html };
}
