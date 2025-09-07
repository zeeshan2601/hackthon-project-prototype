// controllers/requestController.js
const Request = require("../models/request.models.js");
const Notification = require("../models/notification.models.js");

const acceptRequest = async (req, res) => {
  try {
    const { requestId } = req.body;
    const request = await Request.findByIdAndUpdate(
      requestId,
      { status: "accepted" },
      { new: true }
    );

    // create notification for requester
    const newNotification = new Notification({
      userId: request.userId,
      message: `Your request (${requestId}) has been accepted ✅`,
      type: "success",
    });
    await newNotification.save();

    res.json({
      success: true,
      request,
      notification: newNotification,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

const rejectRequest = async (req, res) => {
  try {
    const { requestId } = req.body;
    const request = await Request.findByIdAndUpdate(
      requestId,
      { status: "rejected" },
      { new: true }
    );

    // create notification for requester
    const newNotification = new Notification({
      userId: request.userId,
      message: `Your request (${requestId}) has been rejected ❌`,
      type: "error",
    });
    await newNotification.save();

    res.json({
      success: true,
      request,
      notification: newNotification,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

module.exports = { acceptRequest, rejectRequest };
