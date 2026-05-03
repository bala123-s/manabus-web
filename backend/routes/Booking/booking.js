const express = require("express");
const router = express.Router();
const Booking = require("../../models/BookingSchema/BookingSchema");

// CREATE booking
router.post("/", async (req, res) => {
  const booking = new Booking(req.body);
  const saved = await booking.save();
  res.json(saved);
});

// GET booking
router.get("/:id", async (req, res) => {
  const booking = await Booking.findById(req.params.id);
  res.json(booking);
});

module.exports = router;