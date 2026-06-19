const mongoose = require("mongoose");

const settlementSchema = new mongoose.Schema(
  {
    fromUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    toUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    amount: {
      type: Number,
      required: true,
      min: 0
    },
    groupId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Group",
      required: true
    },
    status: {
      type: String,
      enum: ["pending", "settled"],
      default: "pending"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Settlement", settlementSchema);
