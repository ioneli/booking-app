const Vacation = require("../models/Vacation");

/**
 * Creează o zi de vacanță (admin)
 */
async function addVacation(date) {
  const d = new Date(date);

  const exists = await Vacation.findOne({ date: d });
  if (exists) throw new Error("Vacation already exists");

  const vacation = new Vacation({ date: d });
  await vacation.save();

  return vacation;
}

/**
 * Returnează toate zilele de vacanță dintr-o lună
 */
async function getVacationsBetween(start, end) {
  return await Vacation.find({
    date: { $gte: start, $lt: end }
  });
}

module.exports = {
  addVacation,
  getVacationsBetween
};
