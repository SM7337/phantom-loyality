const mongoose = require("mongoose");

const businessSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    businessName: {
      type: String,
      required: true,
      trim: true,
    },

    description: String,
  },
  { timestamps: true },
);

const Business = mongoose.model("Business", businessSchema);

module.exports = Business;
