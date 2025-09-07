// models/User.js
// import mongoose from "mongoose";
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  username: {
    type: String,
    required: true,
    unique: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  }, // hashed
  phone: {
    type: String,
  },
  location: {
    type: String,
  },
  bloodGroup: {
    type: String,
  }, // optional, if user is a blood donor
  organType: {
    type: String,
  }, // optional, if user donates organ
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("User", userSchema);
