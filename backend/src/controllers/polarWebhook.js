const mongoose = require("mongoose");
// The SDK is versioned by API date. This must match the "API version" of your webhook endpoint in Polar.
const { webhooks } = require("@polar-sh/sdk/2026-10");
const User = require("../models/User");

// Which user does this subscription belong to?
async function findUser(sub) {
  const metaId = sub.metadata?.userId;
  if (metaId && mongoose.isValidObjectId(metaId)) {
    const user = await User.findById(metaId);
    if (user) return user;
  }
  if (sub.id) {
    const user = await User.findOne({ polarSubscriptionId: sub.id });
    if (user) return user;
  }
  const checkoutId = sub.checkout_id ?? sub.checkoutId;
  if (checkoutId) {
    return User.findOne({ polarCheckoutId: checkoutId });
  }
  return null;
}

const LIVE = ["active", "trialing"];
const ENDED = ["canceled", "unpaid", "incomplete_expired"];

// Back to the free plan and forget the subscription
function resetSubscription(user) {
  if (user.plan !== "enterprise") user.plan = "free";
  user.polarSubscriptionId = undefined;
  user.cancelAtPeriodEnd = false;
  user.currentPeriodEnd = undefined;
}

async function syncSubscription(sub) {
  const user = await findUser(sub);
  if (!user) {
    console.warn("Polar webhook: no user found for subscription", sub.id);
    return;
  }

  // Events can arrive late or out of order. An event about an OLDER subscription must not
  // overwrite the current one. Only a live subscription is allowed to take over.
  const isCurrent =
    !user.polarSubscriptionId || user.polarSubscriptionId === sub.id;
  if (!isCurrent && !LIVE.includes(sub.status)) {
    console.log(
      "Polar webhook: ignoring event for a non-current subscription",
      sub.id,
    );
    return;
  }

  // the subscription is over
  if (ENDED.includes(sub.status)) {
    resetSubscription(user);
    await user.save();
    return;
  }

  user.polarSubscriptionId = sub.id;
  user.polarCustomerId =
    sub.customer_id ??
    sub.customerId ??
    sub.customer?.id ??
    user.polarCustomerId;
  // the new SDK uses snake_case; camelCase is kept as a fallback
  user.cancelAtPeriodEnd = Boolean(
    sub.cancel_at_period_end ?? sub.cancelAtPeriodEnd,
  );
  user.currentPeriodEnd =
    sub.current_period_end ?? sub.currentPeriodEnd ?? user.currentPeriodEnd;

  // never touch enterprise users
  if (user.plan !== "enterprise" && LIVE.includes(sub.status)) {
    user.plan = "premium";
  }
  // incomplete / past_due: leave the plan as it is

  await user.save();
}

async function revokeSubscription(sub) {
  const user = await findUser(sub);
  if (!user) return;

  // a late "revoked" for an old subscription must not downgrade a newer one
  if (user.polarSubscriptionId && user.polarSubscriptionId !== sub.id) {
    console.log(
      "Polar webhook: ignoring revoke of a non-current subscription",
      sub.id,
    );
    return;
  }

  resetSubscription(user);
  await user.save();
}

// Mounted with express.raw(), see app.js. Needs the RAW body to verify the signature.
module.exports = async function polarWebhook(req, res) {
  console.log("Polar webhook: request received");
  if (!process.env.POLAR_WEBHOOK_SECRET) {
    console.error("Polar webhook: POLAR_WEBHOOK_SECRET is not set in .env");
  }

  let event;
  try {
    event = await webhooks.validateEvent(
      req.body,
      {
        "webhook-id": req.header("webhook-id") ?? "",
        "webhook-timestamp": req.header("webhook-timestamp") ?? "",
        "webhook-signature": req.header("webhook-signature") ?? "",
      },
      process.env.POLAR_WEBHOOK_SECRET ?? "",
    );
  } catch (error) {
    if (error instanceof webhooks.PolarWebhookVerificationError) {
      console.error(
        "Polar webhook: signature check FAILED. POLAR_WEBHOOK_SECRET must be the secret of the endpoint Polar is calling (a new endpoint = a new secret).",
      );
      return res.status(403).send("");
    }
    if (error instanceof webhooks.PolarWebhookUnknownTypeError) {
      console.warn("Polar webhook: unknown event type, ignored");
      return res.status(202).send(""); // event type this SDK doesn't know, don't retry
    }
    console.error("Polar webhook error:", error);
    return res.status(400).send("");
  }

  console.log(
    "Polar webhook:",
    event.type,
    "| id:",
    event.data?.id,
    "| status:",
    event.data?.status,
    "| metadata:",
    JSON.stringify(event.data?.metadata ?? {}),
  );

  try {
    switch (event.type) {
      case "subscription.created":
      case "subscription.active":
      case "subscription.updated":
      case "subscription.canceled":
      case "subscription.uncanceled":
        await syncSubscription(event.data);
        break;
      case "subscription.revoked":
        await revokeSubscription(event.data);
        break;
      default:
        console.log("Polar webhook: ignoring", event.type);
        break; // ignore everything else
    }
  } catch (error) {
    console.error("Polar webhook handler failed:", error);
    return res.status(500).send(""); // Polar will retry
  }

  res.status(202).send("");
};
