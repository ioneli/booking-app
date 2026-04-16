const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const role = require("../middleware/role");

const { addVacation } = require("../services/vacationService");

/**
 * Admin adaugă zi de vacanță
 */
router.post("/", auth, role("admin"), async (req, res) => {
  try {
    const vacation = await addVacation(req.body.date);
    res.json(vacation);
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
});

module.exports = router;
