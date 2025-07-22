const express = require("express");
const router = express.Router();
const Event = require("../models/Event");
const auth = require("../middleware/auth");

// GET all/paginated events (public)
router.get("/", async (req, res) => {
    try {
        const { limit, skip, sortBy } = req.query; // Extract query parameters

        let query = Event.find();
        let sortOptions = {};

        // Default sort by date descending for recent events
        if (sortBy === 'dateDesc') {
            sortOptions.date = -1;
        } else {
            sortOptions.createdAt = -1; // Default to most recently created
        }
        query = query.sort(sortOptions);

        if (limit) {
            query = query.limit(parseInt(limit));
        }
        if (skip) {
            query = query.skip(parseInt(skip));
        }

        const events = await query.exec();
        const totalEvents = await Event.countDocuments(); // Get total count for pagination info

        res.json({
            events,
            totalEvents,
            hasMore: (parseInt(skip || 0) + events.length) < totalEvents // Indicate if more events are available
        });
    } catch (err) {
        console.error(err.message); // Log the error for debugging
        res.status(500).json({ error: err.message });
    }
});

// GET a single event by ID (public - for "Learn More" pop-up)
router.get("/:id", async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) {
            return res.status(404).json({ message: "Event not found" });
        }
        res.json(event);
    } catch (err) {
        // Handle invalid object ID format gracefully
        if (err.kind === 'ObjectId') {
            return res.status(400).json({ message: "Invalid Event ID format" });
        }
        console.error(err.message); // Log the error for debugging
        res.status(500).json({ error: err.message });
    }
});

// POST a new event (admin only)
router.post("/", auth, async (req, res) => {
    if (req.user.user_level !== "admin")
        return res.status(403).json({ message: "Access denied" });

    const { title, description, date, imageURL } = req.body;

    try {
        const newEvent = new Event({ title, description, date, imageURL });
        await newEvent.save();
        res.status(201).json(newEvent);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// PUT update an event by ID (admin only)
router.put("/:id", auth, async (req, res) => {
    if (req.user.user_level !== "admin")
        return res.status(403).json({ message: "Access denied" });

    const { title, description, date, imageURL } = req.body;

    try {
        const updatedEvent = await Event.findByIdAndUpdate(
            req.params.id,
            { title, description, date, imageURL },
            { new: true, runValidators: true }
        );

        if (!updatedEvent)
            return res.status(404).json({ message: "Event not found" });

        res.json(updatedEvent);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// DELETE an event by ID (admin only)
router.delete("/:id", auth, async (req, res) => {
    if (req.user.user_level !== "admin")
        return res.status(403).json({ message: "Access denied" });

    try {
        const deletedEvent = await Event.findByIdAndDelete(req.params.id);
        if (!deletedEvent)
            return res.status(404).json({ message: "Event not found" });

        res.json({ message: "Event deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;