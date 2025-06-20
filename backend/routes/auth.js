const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();
const bcrypt = require('bcryptjs');
const verifyToken = require("../middleware/auth");

// Register route
router.post('/register', async (req, res) => {
    const { username, password } = req.body;
    const newUser = new User({ username, password });
    try {
        await newUser.save();
        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error registering user', error });
    }
});

// Login route
router.post('/login', async (req, res) => {
    const { email, password } = req.body; // Use email for login
    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        const token = jwt.sign(
            { id: user._id, user_level: user.user_level },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );
        res.json({ token, user_level: user.user_level });
    } catch (error) {
        res.status(500).json({ message: 'Error logging in', error });
    }
});

router.get("/test-protected", verifyToken, (req, res) => {
  res.json({ message: "Protected route accessed", user: req.user });
});

module.exports = router;