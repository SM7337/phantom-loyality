const mongoose = require("mongoose");

const rewardSchema = new mongoose.Schema(
  {
    business: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Business",
      required: true,
    },

    name: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true },
);

const Reward = mongoose.model("Reward", rewardSchema);

module.exports = Reward;
