const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();
const bcrypt = require('bcryptjs'); // Already imported, good!
const verifyToken = require("../middleware/auth");

// Register User (example route structure, ensure your file matches)
router.post('/register', async (req, res) => {
    // Assuming name, username, email, password, and user_level from your User model
    // The previous analysis mentioned these fields for User.js
    const { name, username, email, password, user_level } = req.body;

    try {
        // Check if user already exists by email
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: 'User with this email already exists' });
        }

        // Check if username already exists (optional, but good practice if username is unique)
        let existingUsername = await User.findOne({ username });
        if (existingUsername) {
            return res.status(400).json({ message: 'Username already taken' });
        }

        // Hash Password before saving
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        user = new User({
            name,
            username,
            email,
            password: hashedPassword, // Store the hashed password
            user_level: user_level || 'member' // Default to 'member' if not specified
        });

        await user.save();

        // Generate token upon registration if desired
        const payload = {
            user: {
                id: user.id,
                user_level: user.user_level
            }
        };

        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: '1h' }, // Token expires in 1 hour
            (err, token) => {
                if (err) throw err;
                res.status(201).json({ token, message: 'User registered successfully', user_level: user.user_level });
            }
        );

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error during registration');
    }
});

// Login route (remains mostly the same, ensuring it compares with hashed password)
router.post('/login', async (req, res) => {
    const { email, password } = req.body; // Use email for login
    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        const isMatch = await bcrypt.compare(password, user.password); // Compares plain password with hashed password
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
        console.error(error.message); // Log full error message
        res.status(500).json({ message: 'Error logging in', error: error.message }); // Send error message to client
    }
});

router.get("/test-protected", verifyToken, (req, res) => {
  res.json({ message: "Protected route accessed", user: req.user });
});

module.exports = router;