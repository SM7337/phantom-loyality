const express = require("express");
const router = express.Router();
const polar = require("../config/polar");
const User = require("../models/User");
const { requireAuth } = require("../middleware/auth.js");

router.use(requireAuth); // checkout and cancel are for logged-in users only

// Polar rejects emails whose domain doesn't accept mail (example.com and friends),
// so only prefill the checkout email when it looks real. Otherwise the customer types it on Polar's page.
const FAKE_EMAIL_DOMAIN =
  /(^|\.)(example\.(com|org|net)|test|invalid|localhost|local)$/i;
const canPrefillEmail = (email) => {
  const domain = String(email || "").split("@")[1];
  return Boolean(domain) && !FAKE_EMAIL_DOMAIN.test(domain);
};

// Lightweight read of the user's plan. The Billing page polls this after checkout.
router.get("/status", async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({
      plan: user.plan ?? "free",
      cancelAtPeriodEnd: Boolean(user.cancelAtPeriodEnd),
      currentPeriodEnd: user.currentPeriodEnd ?? null,
    });
  } catch (error) {
    console.error("Status error:", error);
    res.status(500).json({ message: "Failed to load the subscription" });
  }
});

// Payment history: the Polar orders of this user (the first charge and every renewal)
router.get("/history", async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    // customer id covers everything, including old subscriptions; the subscription id is the fallback
    const filter = user.polarCustomerId
      ? { customer_id: user.polarCustomerId }
      : user.polarSubscriptionId
        ? { subscription_id: user.polarSubscriptionId }
        : null;

    if (!filter) return res.json({ payments: [] });

    const payments = [];
    // NOTE: check iterList and the field names against your installed SDK types
    for await (const order of polar.orders.iterList({
      ...filter,
      limit: 50,
      sorting: ["-created_at"],
    })) {
      payments.push({
        id: order.id,
        createdAt: order.created_at,
        description: order.description || order.product?.name || "Payment",
        amount: (order.total_amount ?? 0) / 100, // Polar amounts are in cents
        currency: order.currency || "usd",
        status: order.status,
      });
      if (payments.length >= 50) break;
    }

    res.json({ payments });
  } catch (error) {
    console.error("Payment history error:", error);
    res.status(500).json({ message: "Failed to load payment history" });
  }
});

router.post("/checkout", async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    if ((user.plan ?? "free") !== "free") {
      return res
        .status(409)
        .json({ message: "You are already on a paid plan" });
    }

    // Prevent external redirect URLs.
    const returnUrl = new URL(
      req.body.returnPath || "/",
      process.env.FRONTEND_URL,
    );

    if (returnUrl.origin !== new URL(process.env.FRONTEND_URL).origin) {
      return res.status(400).json({ message: "Invalid return URL" });
    }

    const separator = returnUrl.search ? "&" : "?";

    const successUrl =
      `${returnUrl.origin}${returnUrl.pathname}${returnUrl.search}` +
      `${separator}polar=success&checkout_id={CHECKOUT_ID}`;

    const checkout = await polar.checkouts.create({
      products: [process.env.POLAR_PRODUCT_ID],
      success_url: successUrl,
      return_url: returnUrl.toString(),
      ...(canPrefillEmail(user.email) && { customer_email: user.email }),
      // The webhook uses this to know which user paid
      metadata: { userId: String(user._id) },
    });

    // Fallback link in case the metadata is ever missing from a webhook
    user.polarCheckoutId = checkout.id;
    await user.save();

    res.json({ checkoutUrl: checkout.url });
  } catch (error) {
    console.error("Polar checkout error:", error);
    res.status(500).json({ message: "Failed to create checkout" });
  }
});

// Cancels at the end of the billing period. The plan flips to free when Polar sends subscription.revoked.
router.post("/cancel", async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user?.polarSubscriptionId) {
      return res
        .status(409)
        .json({ message: "No active subscription to cancel" });
    }

    // NOTE: the new SDK takes the id first, then a snake_case body. Check it against your installed types.
    await polar.subscriptions.update(user.polarSubscriptionId, {
      cancel_at_period_end: true,
    });

    user.cancelAtPeriodEnd = true;
    await user.save();

    res.json({
      message:
        "Cancellation scheduled. Your plan stays active until the end of the billing period.",
    });
  } catch (error) {
    console.error("Polar cancel error:", error);
    res.status(500).json({ message: "Failed to cancel the subscription" });
  }
});

module.exports = router;
