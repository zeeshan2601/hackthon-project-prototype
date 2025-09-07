// controllers/recipientController.js
const Request = require("../models/request.models.js");

// Get recipients with filtering
const getRecipients = async (req, res) => {
  try {
    const { type, bloodGroup, organType, urgency } = req.query;

    let filter = { status: "pending" };

    if (type) filter.type = type; // "blood" or "organ"
    if (bloodGroup) filter.bloodGroup = bloodGroup;
    if (organType) filter.organType = organType;
    if (urgency) filter.urgency = urgency;

    const recipients = await Request.find(filter).populate(
      "userId",
      "name email phone location"
    );

    res.json({ success: true, recipients });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create a new recipient request
const createRecipient = async (req, res) => {
  try {
    const { type, bloodGroup, organType, urgency, location, contact } = req.body;

    // Basic validation
    if (!type || !urgency || !location || !contact) {
      return res
        .status(400)
        .json({ success: false, message: "Missing required fields" });
    }

    const newRequest = new Request({
      userId: req.user.id, // injected by JWT middleware
      type,
      bloodGroup: type === "blood" ? bloodGroup : undefined,
      organType: type === "organ" ? organType : undefined,
      urgency,
      location,
      contact,
      status: "pending", // default status
    });

    await newRequest.save();

    res
      .status(201)
      .json({ success: true, message: "Request created successfully", request: newRequest });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

module.exports = { getRecipients, createRecipient };
