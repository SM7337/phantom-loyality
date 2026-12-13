const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    passwordHash: {
      type: String,
      required: true,
      select: false,
    },

    phone: {
      type: String,
      trim: true,
    },

    plan: {
      type: String,
      enum: ["free", "premium", "enterprise"],
      default: "free",
    },

    polarCheckoutId: String,
    polarSubscriptionId: String,
    cancelAtPeriodEnd: { type: Boolean, default: false },
    currentPeriodEnd: Date,
    polarCustomerId: String,
  },
  {
    timestamps: true,
  },
);

const User = mongoose.model("User", userSchema);

module.exports = User;
