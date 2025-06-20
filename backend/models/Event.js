const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  date: Date,
  imageURL: String
}, { timestamps: true });

module.exports = mongoose.model("Event", eventSchema);
