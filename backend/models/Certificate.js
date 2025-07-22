const mongoose = require('mongoose');

const certificateSchema = new mongoose.Schema({
    userEmail: {
        type: String,
        required: true,
        // Set to true if only one certificate per email, false if multiple for different events.
        // Given your frontend sends just an email to get *a* certificate,
        // it might be better to allow multiple certificates per email but tie them to eventName.
        // For simplicity now, we'll keep it false (or remove 'unique' if you expect multiple certs per email for different events).
        unique: false, // Changed to false based on common use cases for multiple certificates per user.
        match: [/.+\@.+\..+/, 'Please fill a valid email address'] // Basic email validation
    },
    eventName: { // Useful for identifying the event for which the certificate was issued
        type: String,
        required: true
    },
    certificateURL: { // The URL to the hosted certificate file (e.g., S3 link, your server's static URL)
        type: String,
        required: true
    },
    issuedDate: {
        type: Date,
        default: Date.now
    },
    // Optional: Add a unique identifier for verification if needed
    verificationCode: {
        type: String,
        unique: true,
        sparse: true // Allows null values, useful if not all certs have a code
    }
}, { timestamps: true }); // timestamps adds createdAt and updatedAt fields automatically

module.exports = mongoose.model('Certificate', certificateSchema);