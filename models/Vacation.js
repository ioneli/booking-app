const mongoose = require("mongoose");

/**
 * Reprezintă o zi blocată (vacanță / indisponibil)
 */
const vacationSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
    unique: true // o singură intrare per zi
  }
});

module.exports = mongoose.model("Vacation", vacationSchema);
