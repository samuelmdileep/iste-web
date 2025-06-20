const express = require("express");
const router = express.Router();
const Event = require("../models/Event");
const auth = require("../middleware/auth");

// GET all events (public)
router.get("/", async (req, res) => {
    try {
        const events = await Event.find();
        res.json(events);
    } catch (err) {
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