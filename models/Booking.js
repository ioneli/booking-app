const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  date: {
    type: Date,
    required: true
  },
  slot: {
    type: String, // ex: "10:00"
    required: true
  }
});

module.exports = mongoose.model("Booking", bookingSchema);

