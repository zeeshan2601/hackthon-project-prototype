// models/Donation.js
// import mongoose from "mongoose";
const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema({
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
    type: String,
  }, // only if type = blood
  organType: {
    type: String,
  }, // only if type = organ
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
    enum: ["available", "accepted", "rejected"],
    default: "available",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Donation", donationSchema);
