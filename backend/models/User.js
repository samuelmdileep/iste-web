const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { // Added name field
        type: String,
        required: true
    },
    username: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    user_level: {
        type: String,
        required: true,
        default: 'member' // Added a default value as per auth.js logic
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('User', userSchema);