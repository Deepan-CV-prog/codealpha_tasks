
const express = require("express");

const {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
} = require("../controllers/eventController");

const router = express.Router();

// Create an event
router.post("/", createEvent);

// Get all events
router.get("/", getAllEvents);

// Get a single event
router.get("/:id", getEventById);

// Update an event
router.put("/:id", updateEvent);

// Delete an event
router.delete("/:id", deleteEvent);

module.exports = router;
