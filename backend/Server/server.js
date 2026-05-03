const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// ✅ CORS (simple version)
app.use(cors());

// ✅ JSON
app.use(express.json());

// 🔥 MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/manabus")
  .then(() => console.log("MongoDB connected ✅"))
  .catch(err => console.log(err));

// ✅ Test route
app.get("/", (req, res) => {
  res.send("Backend Running 🚀");
});

// ✅ Routes
const bookingRoutes = require("../routes/Booking/booking");
const cityRoutes = require("../routes/City/City")
app.use("/api/bookings", bookingRoutes);
app.use("/api/city", cityRoutes);

// ✅ Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});