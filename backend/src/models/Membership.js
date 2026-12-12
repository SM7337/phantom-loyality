const mongoose = require("mongoose");

const membershipSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    business: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Business",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const Membership = mongoose.model("Membership", membershipSchema);

module.exports = Membership;
