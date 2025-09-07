// controllers/donorController.js
const Donation = require("../models/donation.models.js");

// Get donors with filtering
const getDonors = async (req, res) => {
  try {
    const { type, bloodGroup, organType } = req.query;

    let filter = { status: "available" };

    if (type) filter.type = type; // "blood" or "organ"
    if (bloodGroup) filter.bloodGroup = bloodGroup;
    if (organType) filter.organType = organType;

    const donors = await Donation.find(filter).populate("userId", "name email phone location");
    res.json({ success: true, donors });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getDonors };
