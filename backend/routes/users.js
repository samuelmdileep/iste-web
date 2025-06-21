const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth'); // Make sure this exists

// GET all users (admin only)
router.get('/', auth, async (req, res) => {
    if (req.user.user_level !== "admin") {
        return res.status(403).json({ message: "Access denied. Admins only." });
    }

    try {
        const users = await User.find().select("-password"); // Exclude passwords
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST create new user (admin only)
router.post('/', auth, async (req, res) => {
    if (req.user.user_level !== "admin") {
        return res.status(403).json({ message: "Access denied. Admins only." });
    }

    const { name, username, email, password, user_level } = req.body;

    try {
        const newUser = new User({ name, username, email, password, user_level });
        await newUser.save();
        res.status(201).json(newUser);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// PUT update user info (admin only)
router.put('/:id', auth, async (req, res) => {
    if (req.user.user_level !== "admin") {
        return res.status(403).json({ message: "Access denied. Admins only." });
    }

    try {
        const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(user);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// DELETE remove user (admin only)
router.delete('/:id', auth, async (req, res) => {
    if (req.user.user_level !== "admin") {
        return res.status(403).json({ message: "Access denied. Admins only." });
    }

    try {
        await User.findByIdAndDelete(req.params.id);
        res.json({ message: "User deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;