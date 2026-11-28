
const express = require("express");
const router = express.Router();

const {
  registerForEvent,
  getEventRegistrations,
  getAllRegistrations,
  getMyRegistrations,
  cancelRegistration,
} = require("../controllers/registrationController");

router.post("/", registerForEvent);
router.get("/", getAllRegistrations);
router.get("/my", getMyRegistrations);
router.get("/event/:eventId", getEventRegistrations);
router.patch("/:id/cancel", cancelRegistration);

module.exports = router;
