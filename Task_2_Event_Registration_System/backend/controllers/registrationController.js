
const Registration = require("../models/Registration");
const Event = require("../models/Event");

// Register for an event
const registerForEvent = async (req, res) => {
  try {
    const { eventId, participantName, email, phone } = req.body;

    if (!eventId || !participantName || !email || !phone) {
      return res.status(400).json({
        message: "All registration fields are required",
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        message: "Please provide a valid email address",
      });
    }

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    if (new Date(event.date) <= new Date()) {
      return res.status(400).json({
        message: "Registration is closed for this event",
      });
    }

    const existing = await Registration.findOne({
      event: eventId,
      email: email.toLowerCase().trim(),
      status: "Registered",
    });

    if (existing) {
      return res.status(409).json({
        message: "You are already registered for this event",
      });
    }

    const count = await Registration.countDocuments({
      event: eventId,
      status: "Registered",
    });

    if (count >= event.capacity) {
      return res.status(400).json({
        message: "Sorry, this event is fully booked",
      });
    }

    const registration = await Registration.create({
      event: eventId,
      participantName,
      email,
      phone,
    });

    res.status(201).json({
      message: "Registration successful",
      registration,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get registrations for an event
const getEventRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({
      event: req.params.eventId,
      status: "Registered",
    })
      .populate("event", "title date venue")
      .sort({ createdAt: -1 });

    res.status(200).json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all registrations
const getAllRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find()
      .populate("event", "title date venue")
      .sort({ createdAt: -1 });

    res.status(200).json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get registrations by participant email
const getMyRegistrations = async (req, res) => {
  try {
    const email = req.query.email;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const registrations = await Registration.find({
      email: email.toLowerCase().trim(),
    })
      .populate("event", "title date venue")
      .sort({ createdAt: -1 });

    res.status(200).json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Cancel a registration
const cancelRegistration = async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id);

    if (!registration) {
      return res.status(404).json({
        message: "Registration not found",
      });
    }

    if (registration.status === "Cancelled") {
      return res.status(400).json({
        message: "Registration is already cancelled",
      });
    }

    registration.status = "Cancelled";
    await registration.save();

    res.status(200).json({
      message: "Registration cancelled successfully",
      registration,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  registerForEvent,
  getEventRegistrations,
  getAllRegistrations,
  getMyRegistrations,
  cancelRegistration,
};
