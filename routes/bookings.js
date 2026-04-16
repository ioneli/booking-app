const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const User = require("../models/User");
const {
  createBooking,
  deleteBooking,
  getBookings,
  getCalendar,
  getAvailableSlots
} = require("../services/bookingService");

// get available

router.get("/slots", auth, async (req, res) => {
  try {
    const data = await getAvailableSlots({
      date: req.query.date,
      role: req.user.role
    });

    res.json(data);
  } catch (err) {
    res.status(500).json(err);
  }
});
// CREATE
router.post("/", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if(user.banned){
    return res.status(403).json({msg:"acces restrictionat!"});
    }
    const booking = await createBooking({
      user: req.user.Id || req.user.id,
      role: req.user.role,
      ...req.body
    });

    res.json(booking);
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
});

// DELETE
router.delete("/:id", auth, async (req, res) => {
  try {
    await deleteBooking({
      bookingId: req.params.id,
      userId: req.user.id,
      role: req.user.role
    });

    res.json({ msg: "Deleted" });
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
});

// GET
router.get("/", auth, async (req, res) => {
  try {
    const bookings = await getBookings({
      userId: req.user.id,
      role: req.user.role
    });

    res.json(bookings);
  } catch (err) {
    res.status(500).json(err);
  }
});

// CALENDAR
router.get("/calendar", auth, async (req, res) => {
  try {
    const data = await getCalendar({
      month: req.query.month,
      role: req.user.role
    });

    res.json(data);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;
