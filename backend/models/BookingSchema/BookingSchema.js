const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  from: String,
  to: String,
  bus: Object,
  seats: [Number],
  passenger: {
    name: String,
    phone: String,
    email: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Booking", bookingSchema);