import "server-only";
import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";
import { Resend } from "resend";

export type EmailAttachment = {
  filename: string;
  content: Buffer;
  contentType?: string;
};

type EmailInput = {
  to: string;
  subject: string;
  text: string;
  html: string;
  attachments?: EmailAttachment[];
};

type EmailResult = { ok: true } | { ok: false; reason: string };

function sesReady() {
  return Boolean(process.env.AWS_SES_ACCESS_KEY_ID && process.env.AWS_SES_SECRET_ACCESS_KEY);
}

async function sendWithSes(input: EmailInput, from: string): Promise<EmailResult> {
  if (input.attachments?.length) {
    return { ok: false, reason: "SES is configured but attachments require Resend. Add RESEND_API_KEY or remove attachments." };
  }
  try {
    const ses = new SESClient({
      region: process.env.AWS_SES_REGION || "us-east-2",
      credentials: {
        accessKeyId: process.env.AWS_SES_ACCESS_KEY_ID || "",
        secretAccessKey: process.env.AWS_SES_SECRET_ACCESS_KEY || "",
      },
    });
    await ses.send(
      new SendEmailCommand({
        Source: from,
        Destination: { ToAddresses: [input.to] },
        Message: {
          Subject: { Data: input.subject, Charset: "UTF-8" },
          Body: {
            Text: { Data: input.text, Charset: "UTF-8" },
            Html: { Data: input.html, Charset: "UTF-8" },
          },
        },
      }),
    );
    return { ok: true };
  } catch (error) {
    return { ok: false, reason: error instanceof Error ? error.message : "SES send failed" };
  }
}

async function sendWithResend(input: EmailInput, from: string): Promise<EmailResult> {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const result = await resend.emails.send({
    from,
    to: input.to,
    subject: input.subject,
    text: input.text,
    html: input.html,
    attachments: input.attachments?.map((file) => ({
      filename: file.filename,
      content: file.content,
      contentType: file.contentType,
    })),
  });
  if (result.error) return { ok: false, reason: result.error.message };
  return { ok: true };
}

export async function sendEmail(input: EmailInput): Promise<EmailResult> {
  const from = process.env.EMAIL_FROM;
  if (!from) return { ok: false, reason: "Email is not configured. Set EMAIL_FROM." };
  if (sesReady() && !input.attachments?.length) return sendWithSes(input, from);
  if (process.env.RESEND_API_KEY) return sendWithResend(input, from);
  if (sesReady()) return sendWithSes(input, from);
  return { ok: false, reason: "Email is not configured. Set AWS_SES_ACCESS_KEY_ID/AWS_SES_SECRET_ACCESS_KEY or RESEND_API_KEY, and EMAIL_FROM." };
}