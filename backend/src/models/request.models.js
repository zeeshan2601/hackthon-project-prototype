// models/Request.js
// import mongoose from "mongoose";
const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  type: {
    type: String,
    enum: ["blood", "organ"],
    required: true,
  },
  bloodGroup: {
    // if type = blood
    type: String,
  },
  organType: {
    type: String, // if type = organ
  },
  urgency: {
    type: String,
    enum: ["Critical", "High", "Medium", "Low"],
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  contact: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ["pending", "accepted", "rejected"],
    default: "pending",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Request", requestSchema);
