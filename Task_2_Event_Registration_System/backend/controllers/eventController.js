
const Event = require("../models/Event");
const Registration = require("../models/Registration");

// @desc    Create a new event
// @route   POST /api/events
const createEvent = async (req, res) => {
  try {
    const {
      title,
      description,
      date,
      venue,
      capacity,
      imageUrl,
    } = req.body;

    if (!title || !description || !date || !venue || capacity === undefined) {
      return res.status(400).json({
        message: "Please provide all required event details",
      });
    }

    if (Number.isNaN(Date.parse(date))) {
      return res.status(400).json({
        message: "Please provide a valid event date",
      });
    }

    const event = await Event.create({
      title,
      description,
      date,
      venue,
      capacity,
      imageUrl,
    });

    res.status(201).json({
      message: "Event created successfully",
      event,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// @desc    Get all events
// @route   GET /api/events
const getAllEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 });

    const eventData = await Promise.all(
      events.map(async (event) => {
        const registeredCount = await Registration.countDocuments({
          event: event._id,
          status: "Registered",
        });

        return {
          ...event.toObject(),
          registeredCount,
          availableSeats: Math.max(0, event.capacity - registeredCount),
        };
      })
    );

    res.status(200).json(eventData);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// @desc    Get event by ID
// @route   GET /api/events/:id
const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    const registeredCount = await Registration.countDocuments({
      event: event._id,
      status: "Registered",
    });

    res.status(200).json({
      ...event.toObject(),
      registeredCount,
      availableSeats: Math.max(0, event.capacity - registeredCount),
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// @desc    Update an event
// @route   PUT /api/events/:id
const updateEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!event) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    res.status(200).json({
      message: "Event updated successfully",
      event,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// @desc    Delete an event
// @route   DELETE /api/events/:id
const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    await Registration.deleteMany({ event: event._id });
    await event.deleteOne();

    res.status(200).json({
      message: "Event and associated registrations deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
};
