const mongoose = require("mongoose");

const cashierSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    employer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Business",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const Cashier = mongoose.model("Cashier", cashierSchema);

module.exports = Cashier;
