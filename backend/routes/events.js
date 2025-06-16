const express = require('express');
const router = express.Router();

// Sample route for getting all events
router.get('/', (req, res) => {
    res.send('Get all events');
});

// Sample route for creating a new event
router.post('/', (req, res) => {
    const event = req.body; // Assuming event details are sent in the request body
    res.status(201).send(`Event created: ${JSON.stringify(event)}`);
});

// Export the router
module.exports = router;