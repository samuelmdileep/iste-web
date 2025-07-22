const mongoose = require('mongoose');

const teamMemberSchema = new mongoose.Schema({
    name: { type: String, required: true },
    role: { type: String, required: true },
    bio: String,
    imageUrl: String,
    email: String,
    linkedin: String,
    // Add memberType field for categorization
    memberType: {
        type: String,
        enum: ['core-team', 'subcommittee', 'faculty', 'advisor'], // Define possible categories [cite: 1]
        default: 'core-team', // Set a default type [cite: 1]
        required: true // Ensure a type is always provided
    },
    order: { // Optional: for custom sorting on frontend [cite: 1]
        type: Number,
        default: 0 // Default order value [cite: 1]
    }
}, { timestamps: true });

module.exports = mongoose.model('TeamMember', teamMemberSchema);