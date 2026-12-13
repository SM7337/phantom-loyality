const mongoose = require("mongoose");

const redeemSchema = new mongoose.Schema(
  {
    business: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Business",
      required: true,
    },

    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    referenceNumber: {
      type: String,
      required: true,
    },

    rewardName: {
      type: String,
      required: true,
    },

    rewardPrice: {
      type: Number,
      required: true,
    },

    status: {
      type: String,
      required: true,
      default: "pending",
    },
  },
  { timestamps: true },
);

const Redeem = mongoose.model("Redeem", redeemSchema);

module.exports = Redeem;
