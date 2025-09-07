// routes/recipientRoutes.js
const express = require("express");
const { getRecipients, createRecipient } = require("../controllers/recipient.controllers.js");
const { authMiddleware } = require("../middlewares/auth.middlewares.js");
const router = express.Router();

router.get("/", authMiddleware, getRecipients);
router.post("/", authMiddleware, createRecipient);

module.exports = router;
