const mongoose = require("mongoose");

const cashierSchema = new mongoose.Schema(
  {
    employer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    user: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true },
);

const Cashier = mongoose.model("Cashier", cashierSchema);

module.exports = Cashier;
