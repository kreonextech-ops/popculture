import nodemailer from "nodemailer";
import { readStore, writeStore, appendWebhookLog, type StoreOrder } from "./store";

export function getGmailConfig(overrideGmailUser?: string) {
  const user = overrideGmailUser || process.env.GMAIL_USER || "";
  const pass = process.env.GMAIL_APP_PASSWORD || "";
  const adminNotifyEmail = process.env.ADMIN_NOTIFY_EMAIL || user;
  return {
    configured: Boolean(user && pass),
    user,
    pass,
    adminNotifyEmail,
  };
}

export async function sendMail(params: {
  to: string;
  subject: string;
  html: string;
  eventTag: string;
  replyTo?: string;
}): Promise<{ ok: boolean; reason?: string }> {
  const store = readStore();
  const resendApiKey =
    process.env.RESEND_API_KEY ||
    (store.settings as unknown as { resendApiKey?: string })?.resendApiKey ||
    "";
  const fromEmail =
    process.env.RESEND_FROM_EMAIL ||
    "Pop Culture Snacks <onboarding@resend.dev>";

  // 1. Prioritize Resend API when API key is provided
  if (resendApiKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey.trim()}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [params.to],
          subject: params.subject,
          html: params.html,
          ...(params.replyTo ? { reply_to: params.replyTo } : {}),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || data.error || "Failed sending via Resend");
      }

      appendWebhookLog(store, {
        direction: "OUTBOUND",
        event: params.eventTag,
        endpoint: `resend://${params.to}`,
        httpStatus: 200,
        ok: true,
        summary: `Sent email via Resend to ${params.to}: ${params.subject}`,
      });
      writeStore(store);
      return { ok: true };
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed sending Resend email";
      appendWebhookLog(store, {
        direction: "OUTBOUND",
        event: params.eventTag,
        endpoint: `resend://${params.to}`,
        httpStatus: 500,
        ok: false,
        summary: `Resend error: ${msg}`,
      });
      writeStore(store);
      return { ok: false, reason: msg };
    }
  }

  // 2. Fallback to Gmail SMTP if configured
  const cfg = getGmailConfig(store.settings.gmailUser);

  if (!cfg.configured) {
    appendWebhookLog(store, {
      direction: "OUTBOUND",
      event: params.eventTag,
      endpoint: `resend://${params.to}`,
      httpStatus: 0,
      ok: false,
      summary: `Email skipped (RESEND_API_KEY not configured): ${params.subject}`,
    });
    writeStore(store);
    return { ok: false, reason: "Neither Resend nor Gmail SMTP configured" };
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: cfg.user,
        pass: cfg.pass,
      },
    });

    await transporter.sendMail({
      from: `"Pop Culture Snacks" <${cfg.user}>`,
      to: params.to,
      replyTo: params.replyTo,
      subject: params.subject,
      html: params.html,
    });

    appendWebhookLog(store, {
      direction: "OUTBOUND",
      event: params.eventTag,
      endpoint: `gmail://${params.to}`,
      httpStatus: 200,
      ok: true,
      summary: `Sent email to ${params.to}: ${params.subject}`,
    });
    writeStore(store);
    return { ok: true };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Failed sending Gmail";
    appendWebhookLog(store, {
      direction: "OUTBOUND",
      event: params.eventTag,
      endpoint: `gmail://${params.to}`,
      httpStatus: 500,
      ok: false,
      summary: `Email failed (${params.to}): ${msg}`,
    });
    writeStore(store);
    return { ok: false, reason: msg };
  }
}

export async function sendOrderConfirmationEmails(order: StoreOrder): Promise<void> {
  const store = readStore();
  const cfg = getGmailConfig(store.settings.gmailUser);
  const itemsRows = (order.cart_data.items || [])
    .map(
      (i) =>
        `<tr>
          <td style="padding:8px 0;border-bottom:1px solid #f0e4d6;">${i.name || `Variant #${i.variant_id}`}</td>
          <td style="padding:8px 0;border-bottom:1px solid #f0e4d6;text-align:center;">${i.quantity}</td>
          <td style="padding:8px 0;border-bottom:1px solid #f0e4d6;text-align:right;font-weight:bold;">${
            i.price ? `₹${i.price * i.quantity}` : "-"
          }</td>
        </tr>`
    )
    .join("");

  const isCod = (order.payment_type || "").toUpperCase().includes("COD");
  const paymentLabel = isCod ? "Cash on Delivery (COD)" : "Prepaid";
  const amountLabel = isCod ? "Amount Payable on Delivery" : "Total Paid";
  const amountValue = order.total_amount_payable ?? order.subtotal_price ?? 0;

  const html = `
    <div style="font-family:Arial,sans-serif;background:#FFF8EE;padding:24px;color:#522C28;">
      <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:20px;padding:28px;border:2px solid #FAC537;">
        <h1 style="margin:0;color:#D73B3A;font-size:26px;">Pop Culture — Order Confirmed!</h1>
        <p style="font-size:14px;color:#522C28;">Order <strong>#${order.order_id}</strong> (<strong>${paymentLabel}</strong>) is confirmed and being prepared.</p>
        <table style="width:100%;border-collapse:collapse;margin:18px 0;font-size:13px;">
          <thead>
            <tr style="border-bottom:2px solid #522C28;">
              <th style="text-align:left;padding-bottom:6px;">Item</th>
              <th style="text-align:center;padding-bottom:6px;">Qty</th>
              <th style="text-align:right;padding-bottom:6px;">Subtotal</th>
            </tr>
          </thead>
          <tbody>${itemsRows}</tbody>
        </table>
        <div style="font-size:16px;font-weight:bold;text-align:right;color:#25100E;">
          ${amountLabel}: ₹${amountValue}
        </div>
        <p style="font-size:12px;color:#7a4e48;margin-top:20px;">
          Questions? Reply to this email or write to <a href="mailto:contact@snackpopculture.com" style="color:#D73B3A;">contact@snackpopculture.com</a>.<br/>
          The coolest way to snack better — Pop Culture Foxnuts
        </p>
      </div>
    </div>
  `;

  if (order.email) {
    await sendMail({
      to: order.email,
      subject: `Order Confirmed #${order.order_id} (${paymentLabel}) — Pop Culture`,
      html,
      eventTag: "RESEND_ORDER_CONFIRMATION",
      replyTo: "contact@snackpopculture.com",
    });
  }

  const adminEmail = store.settings.adminNotifyEmail || cfg.adminNotifyEmail;
  if (adminEmail && adminEmail !== order.email) {
    await sendMail({
      to: adminEmail,
      subject: `[New ${paymentLabel} Order] #${order.order_id} — ₹${amountValue}`,
      html,
      eventTag: "RESEND_ADMIN_ORDER_ALERT",
      replyTo: order.email || undefined,
    });
  }
}
