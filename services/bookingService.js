const Booking = require("../models/Booking");

const { getVacationsBetween } = require("./vacationService");

const DEFAULT_SLOTS = [
  "10:00",
  "13:00",
  "15:00",
  "17:00"
];

// ---------- HELPERS ----------
function isSunday(date) {
  return new Date(date).getDay() === 0;
}

function sameDay(d1, d2) {
  return new Date(d1).toDateString() === new Date(d2).toDateString();
}

// ---------- CORE ----------

// verifică slot ocupat
async function isSlotTaken(date, slot) {
  const existing = await Booking.findOne({ date, slot });
  return !!existing;
}

// count pe zi
async function countBookings(date) {
  const bookingDate = new Date(date);
  const now = new Date();
  now.setHours(0,0,0,0);
  if(bookingDate < now){
  throw new Error("tu de unde pula mea ai masina timpului?");
  }
  return await Booking.countDocuments({ date });

}

// VALIDARE USER
async function validateUser(date) {
  if (isSunday(date)) {
    throw new Error("No bookings on Sunday");
  }

  const count = await countBookings(date);
  if (count >= 4) {
    throw new Error("Max 4 slots reached");
  }
}

// CREATE BOOKING
async function createBooking({ user, role, date, slot, userId }) {
  const bookingDate = new Date(date);

  if (await isSlotTaken(bookingDate, slot)) {
    throw new Error("Slot already booked");
  }

  if (role === "user") {
  await validateUser(bookingDate);
  if(user.banned){throw new Error("acces restrictionat");}
        //max 1 per day
const startOfDay = new Date(date);
startOfDay.setHours(0,0,0,0);

const endOfDay = new Date(date);
endOfDay.setHours(23,59,59,999);

const existingDayBooking = await Booking.findOne({
user, date: {$gte: startOfDay, $lte: endOfDay}
});

if(existingDayBooking){
throw new Error("Ai deja programare pe azi!");
}
// max 3 per month
const startOfMonth = new Date(
bookingDate.getFullYear(),
bookingDate.getMonth(),
1
);

const endOfMonth = new Date(
bookingDate.getFullYear(),
bookingDate.getMonth() +1,
0.23,59,59,999
);

const monthlyBookings = await Booking.countDocuments({
user, date:{$gte: startOfMonth, $lte: endOfMonth}
});

 if(monthlyBookings >=3){
  throw new Error("revino luna urmatoare");
  }

  }

  const finalUser =
    role === "admin" && userId ? userId : user;

  const booking = new Booking({
    user: finalUser,
    date: bookingDate,
    slot
  });

  await booking.save();
  return booking;
}

// DELETE BOOKING
async function deleteBooking({ bookingId, userId, role }) {
  const booking = await Booking.findById(bookingId);

  if (!booking) throw new Error("Booking not found");

  if (role === "user" && booking.user.toString() !== userId) {
    throw new Error("Not allowed");
  }

  await booking.deleteOne();
}

// GET BOOKINGS
async function getBookings({ userId, role }) {
  if (role === "admin") {
    return await Booking.find().populate("user") 
   .sort({ date: 1, slot: 1 });
  }

  return await Booking.find({ user: userId })
 
  .sort({ date: 1, slot: 1 });
}

// CALENDAR LOGIC 
async function getCalendar({ month, role }) {
  const start = new Date(month + "-01");
  const end = new Date(start);
  end.setMonth(end.getMonth() + 1);

  const bookings = await Booking.find({
    date: { $gte: start, $lt: end }
  });
  const vacations = await getVacationsBetween(start, end);
  const result = [];

  for (let d = new Date(start); d < end; d.setDate(d.getDate() + 1)) {
    const day = new Date(d);
    const dayOfWeek = day.getDay();

    const dayBookings = bookings.filter(b =>
      sameDay(b.date, day)
    );

    const count = dayBookings.length;
    const isVacation = vacations.some(v => sameDay(v.date, day));

    if (isVacation) {
     result.push({
     date: day,
     status: "disabled"
    });
    continue;
    }
    if (role === "user") {
      if (dayOfWeek === 0) {
        result.push({ date: day, status: "disabled" });
        continue;
      }

      const remaining = DEFAULT_SLOTS.length - count;

      let status = "full";
      if (remaining === 4) status = "green";
      else if (remaining === 3) status = "green-orange";
      else if (remaining === 2) status = "orange";
      else if (remaining === 1) status = "red";

      result.push({
        date: day,
        slots: remaining,
        status
      });
    } else {
      result.push({
        date: day,
        slots: 10 - count,
        status: "admin"
      });
    }
  }

  return result;
}

//----get available slots
async function getAvailableSlots({ date, role }) {
  const bookingDate = new Date(date);

  const bookings = await Booking.find({ date: bookingDate });

  const taken = bookings.map(b => b.slot);

  let allSlots = DEFAULT_SLOTS;

  if (role === "admin") {
    allSlots = [
      "08:00","10:00", "13:00","15:00","17:00","19:00","21:00"
    ];
  }

  const available = allSlots.map(slot => ({
    time: slot,
    taken: taken.includes(slot)
  }));

  return available;
}

module.exports = {
  createBooking,
  deleteBooking,
  getBookings,
  getCalendar,
  getAvailableSlots
};
