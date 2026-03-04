const express = require("express");
const Notification = require("../models/notification");
const sendEmail = require("../utils/sendEmail");
const authMiddleware = require("../middleware/auth");
const router = express.Router();

// Admin sends notification
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { exam, date, invigilatorEmail } = req.body;

    const notification = await Notification.create({
      exam,
      date,
      invigilatorEmail
    });

    // 🔥 SEND EMAIL
    await sendEmail(
      invigilatorEmail,
      "New Invigilation Assignment",
      `You have been assigned for ${exam} on ${date}.
Please login to the system to accept or reject.`
    );

    res.status(201).json(notification);
  } catch (err) {
    res.status(500).json({ error: "Failed to send notification" });
  }
});


// Invigilator responds
router.put("/:id", authMiddleware, async (req, res) => {
  const updated = await Notification.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  res.json(updated);
});

// Get notifications
router.get("/", authMiddleware, async (req, res) => {
  const notifications = await Notification.find();
  res.json(notifications);
});

module.exports = router;
