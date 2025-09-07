// models/Notification.js
// import mongoose from "mongoose";
const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User", required: true 
},
  message: { 
    type: String, 
    required: true 
},
  type: { // info, success, warning, etc.
    type: String, 
    default: "info" 
}, 
  isRead: { 
    type: Boolean, 
    default: false 
},
  createdAt: { 
    type: Date, 
    default: Date.now,
  },
});

module.exports = mongoose.model("Notification", notificationSchema);
