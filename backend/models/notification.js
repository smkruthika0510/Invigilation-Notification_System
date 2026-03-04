const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({
  exam: String,
  date: String,
  invigilatorEmail: String,
  status: {
    type: String,
    enum: ["pending", "accepted", "rejected"],
    default: "pending"
  }
});

module.exports = mongoose.model("Notification", notificationSchema);
