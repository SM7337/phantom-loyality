const mongoose = require("mongoose");

const purchaseSchema = new mongoose.Schema(
  {
    cashier: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    employer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Business",
      required: true,
    },

    amount: {
      type: Number,
      required: true,
      default: 0,
    },

    pointsGiven: {
      type: Number,
      required: true,
      default: 0,
    },

    details: {
      type: String,
      required: true,
      default: "No description",
    },
  },
  { timestamps: true },
);

const Purchase = mongoose.model("Purchase", purchaseSchema);

module.exports = Purchase;
