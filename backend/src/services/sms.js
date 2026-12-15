const crypto = require("crypto");

const BASE_URL = "https://v2.smsapi.lk/api/v1/sms";

// 0771234567 / +94771234567 / 771234567 -> 94771234567
function normalizeNumber(phone) {
  let d = String(phone).replace(/\D/g, "");
  if (d.startsWith("0")) d = "94" + d.slice(1);
  else if (d.length === 9) d = "94" + d;
  if (!/^94\d{9}$/.test(d)) throw new Error("Invalid Sri Lankan phone number");
  return d;
}

async function sendSms(phone, content) {
  if (!content || !content.trim()) throw new Error("Message content is empty");

  const body = JSON.stringify({
    sender_id: process.env.SMS_SENDER_ID,
    recipient: normalizeNumber(phone),
    content,
  });

  // Same key on retries = no double-sending (and no double-charging) 💸
  const idempotencyKey = crypto.randomUUID();

  for (let attempt = 1; attempt <= 3; attempt++) {
    const res = await fetch(`${BASE_URL}/single`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.SMS_API_TOKEN}`,
        "Content-Type": "application/json",
        "Idempotency-Key": idempotencyKey,
      },
      body,
    });

    const data = await res.json().catch(() => ({}));

    if (res.status === 202) return data; // { reference, status: "queued", ... }

    // Temporary problems: back off and retry with the SAME key
    if ((res.status === 429 || res.status === 503) && attempt < 3) {
      await new Promise((r) => setTimeout(r, 500 * 2 ** attempt));
      continue;
    }

    const err = new Error(data.error || `SMS API error ${res.status}`);
    err.status = res.status; // 401 bad token, 402 wallet empty, 422 validation
    throw err;
  }
}

module.exports = { sendSms };
