const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const Booking = require("../models/Booking");
const User = require("../models/User");

// middleware admin
function isAdmin(req, res, next) {
  if (req.user.role !== "admin") {
    return res.status(403).json({ msg: "Not allowed" });
  }
  next();
}

router.use(auth, isAdmin);

//get all bookings with pagination
router.get("/bookings", auth, role("admin"), async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 5;

  const { userId } = req.query;

  const filter = userId ? { user: userId } : {};

  const bookings = await Booking.find(filter)
    .populate("user", "email")
    .skip((page - 1) * limit)
    .limit(limit)
    .sort({ date: 1, slot: 1 });

  res.json(bookings);
});
//filter by user
router.get("/bookings/user/:userId", async (req, res) => {
  const bookings = await Booking.find({ user: req.params.userId })
    .populate("user", "email");

  res.json(bookings);
});

//delete any booking
router.delete("/bookings/:id", async (req, res) => {
  await Booking.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

//get users
router.get("/users", async (req, res) => {
  const users = await User.find().select("email role banned");
  res.json(users);
});

//ban

router.post("/users/:id/ban",auth, role("admin"), async (req, res) => {
 
 try{
  const user = await User.findByIdAndUpdate(
  req.params.id,
  {banned:true},{new:true}); 
  res.json(user);
  }catch(err){
  res.status(500).json({msg: err.message});
  }
});

// unban

router.post("/users/:id/unban",auth, role("admin"), async (req, res) => {
 
 try{
  const user = await User.findByIdAndUpdate(
  req.params.id,
  {banned:false},{new:true}); 
  res.json(user);
  }catch(err){
  res.status(500).json({msg: err.message});
  }
});

//create booking for any user
router.post("/bookings", async (req, res) => {
  const { userId, date, slot } = req.body;

  const exists = await Booking.findOne({ date, slot });

  if (exists) {
    return res.status(400).json({ msg: "Slot taken" });
  }

  const booking = new Booking({
    user: userId,
    date,
    slot
  });

  await booking.save();

  res.json({ msg: "Booking created" });
});

module.exports = router;
